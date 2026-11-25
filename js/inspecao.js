let tabelaHistoricoInspecao = null;

function escaparHtmlInspecao(valor) {
    return String(valor ?? "").replace(/[&<>"']/g, caractere => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
    })[caractere]);
}

function normalizarStatusInspecao(status) {
    const chave = String(status ?? "")
        .trim()
        .toLocaleLowerCase("pt-BR")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");
    return ({
        "atencao": "manutencao",
        "atencao necessaria": "manutencao"
    })[chave] || chave;
}

function rotuloAmigavelItemInspecao(item) {
    const localBruto = String(item.local ?? '').trim();
    const local = ({
        quarto: 'Quarto',
        casa_banho: 'Casa de banho'
    })[localBruto.toLocaleLowerCase('pt-BR')] || localBruto.replace(/[_-]+/g, ' ');
    const tipo = String(item.item_type ?? '').trim();
    const subitem = String(item.subitem ?? '').trim();
    const nomeRadio = [localBruto, tipo, subitem].filter(Boolean).join('-');
    const radio = [...document.querySelectorAll('#cadastro input[type="radio"]')]
        .find(campo => campo.name === nomeRadio);
    const nomeLinha = radio?.closest('tr')?.cells?.[0]?.textContent?.trim();
    const titulo = texto => texto
        .split(/\s+/)
        .map(palavra => palavra ? palavra[0].toLocaleUpperCase('pt-BR') + palavra.slice(1) : '')
        .join(' ');
    const partesLegiveis = [local, tipo, nomeLinha || subitem].filter(Boolean);
    return [...new Set(partesLegiveis.map(titulo))].join(' · ');
}


// ===== SALVAR COM COMPARAÇÃO DE STATUS (modal) =====
document.getElementById('salvarInspecaoBtn').addEventListener('click', async function () {
    const quartoId = document.getElementById('quartoSelect').value;
    const observacoesGerais = document.getElementById('observacoesInspecao')?.value.trim() || '';
    if (!quartoId) {
        mostrarMensagem("Por favor selecione um quarto!", "error");
        return;
    }

    // 1) Monta itens selecionados
    const itens = [];
    const allRadios = document.querySelectorAll('input[type="radio"]:checked:not([name="geral"])');
    allRadios.forEach(radio => {
        const parts = radio.name.split('-');
        if (parts.length >= 2) {
            const item = {
                local: parts[0],
                item_type: parts[1],
                subitem: parts.slice(2).join('-') || null,
                status: radio.value,
                observacoes: '',
                quantidade_funcionando: null
            };

            const qtdSelect = [...document.querySelectorAll('select[name]')]
                .find(select => select.name === `qtd-${radio.name}` || select.name === `qtd_${radio.name}`);
            if (qtdSelect && ['quarto-moveis-cama', 'quarto-moveis-cabides'].includes(radio.name)) item.unidades = parseInt(qtdSelect.value || 0, 10);
            else if (qtdSelect) item.quantidade_funcionando = parseInt(qtdSelect.value || 0, 10);

            itens.push(item);
        }
    });

    // Campos internos do AC e da TV são gravados como itens próprios para
    // conservar os dados, embora a grelha não entre no cálculo do ambiente.
    const seletoresStatus = [...document.querySelectorAll('#cadastro select[data-inspecao-item]')];
    const seletorIncompleto = seletoresStatus.find(seletor => !seletor.value);
    if (seletorIncompleto) {
        mostrarMensagem('Selecione uma opção para ' + seletorIncompleto.getAttribute('aria-label') + '.', 'error');
        seletorIncompleto.focus();
        return;
    }
    seletoresStatus.forEach(seletor => {
        itens.push({
            local: seletor.dataset.local,
            item_type: seletor.dataset.itemType,
            subitem: seletor.dataset.subitem,
            status: seletor.value,
            observacoes: '',
            quantidade_funcionando: null
        });
    });

    // 2) Busca status atuais (para comparar)
    let atuais = [];
    try {
        const resp = await fetch(`php/get_status_itens.php?quarto_id=${encodeURIComponent(quartoId)}`, { cache: 'no-store' });
        if (!resp.ok) throw new Error(`Falha HTTP ${resp.status}`);
        const data = await resp.json();
        if (!data.success || !Array.isArray(data.itens)) {
            throw new Error(data.message || "Resposta inválida ao conferir os status atuais.");
        }
        atuais = data.itens;
    } catch (e) {
        console.error('Falha ao buscar os status atuais:', e);
        mostrarMensagem("Não foi possível conferir os status atuais. A inspeção não foi salva; tente novamente.", "error");
        return;
    }

    // 3) Monta diffs para todos os subitens cujo status realmente mudou.
const alteracoes = [];
itens.forEach(novo => {
    if (novo.subitem === 'grelha') return;
    const existente = atuais.find(it =>
        String(it.local ?? '').trim() === String(novo.local ?? '').trim() &&
        String(it.item_type ?? '').trim() === String(novo.item_type ?? '').trim() &&
        String(it.subitem ?? '').trim() === String(novo.subitem ?? '').trim()
    );

    // Só cria entrada se realmente houve mudança de status
    const statusAtual = normalizarStatusInspecao(existente?.status);
    const statusNovo = normalizarStatusInspecao(novo.status);
    if (existente && statusAtual !== statusNovo) {
        alteracoes.push({
            key: `${novo.local}-${novo.item_type}${novo.subitem ? '-' + novo.subitem : ''}`,
            label: rotuloAmigavelItemInspecao(novo),
            atual: existente.status,
            novo: novo.status || existente.status // mantém o novo status real
        });
    }
});
    // 4) Se houver diferenças -> abre modal para decidir; senão salva direto
    if (alteracoes.length > 0) {
        mostrarModalAlteracoes(alteracoes, itens, quartoId, observacoesGerais);
    } else {
        salvarInspecao(quartoId, itens, observacoesGerais);
    }
});

// ===== SALVAR INSPEÇÃO =====
async function salvarInspecao(quartoId, itens, observacoesGerais = '') {
    const fd = new FormData();
    fd.append('quarto_id', quartoId);
    fd.append('itens', JSON.stringify(itens));
    fd.append('observacoes', observacoesGerais);

    try {
        const resp = await fetch('php/salvar_inspecao.php', { method: 'POST', body: fd });
        const data = await resp.json();

        if (data.success) {
            mostrarMensagem('💾 Inspeção salva com sucesso!', 'success');
            fecharModalCadastroInspecao(true);
            window.carregarHistoricoInspecao?.();
        } else {
            mostrarMensagem('Erro: ' + (data.message || 'Erro desconhecido'), 'error');
        }
    } catch (e) {
        console.error(e);
        mostrarMensagem('Erro: ' + e.message, 'error');
    }
}

// ===== MODAL DINÂMICO DE ALTERAÇÕES =====
function ensureModal() {
    let modal = document.getElementById('modalAlteracoes');
    let conteudo = document.getElementById('modalAlteracoesConteudo');

    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'modalAlteracoes';
        modal.className = 'modal-conflitos-inspecao';

        const box = document.createElement('div');
        box.className = 'modal-conflitos-inspecao-conteudo';

        const header = document.createElement('div');
        header.className = 'modal-conflitos-inspecao-cabecalho';
        header.innerHTML = `<div><span class="modal-conflitos-inspecao-selo"><i class="fa-solid fa-arrows-rotate" aria-hidden="true"></i> Revisão necessária</span><h3>Confirme as alterações de status</h3></div>`;
        const btnClose = document.createElement('button');
        btnClose.type = 'button';
        btnClose.className = 'modal-conflitos-inspecao-fechar';
        btnClose.setAttribute('aria-label', 'Fechar confirmação');
        btnClose.textContent = '✕';
        btnClose.addEventListener('click', () => modal.style.display = 'none');
        header.appendChild(btnClose);

        conteudo = document.createElement('div');
        conteudo.id = 'modalAlteracoesConteudo';
        conteudo.className = 'modal-conflitos-inspecao-corpo';

        box.appendChild(header);
        box.appendChild(conteudo);
        modal.appendChild(box);
        document.body.appendChild(modal);

        // Fecha ao clicar fora
        modal.addEventListener('click', (e) => {
            if (e.target === modal) modal.style.display = 'none';
        });
        // Fecha com ESC
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') modal.style.display = 'none';
        });
    }
    return { modal, conteudo };
}

// ===== MODAL DINÂMICO DE ALTERAÇÕES =====
function mostrarModalAlteracoes(alteracoes, itens, quartoId, observacoesGerais = '') {
    const { modal, conteudo } = ensureModal();

    let html = `
        <p class="modal-conflitos-inspecao-intro">
            Foram detectadas mudanças de status. Escolha ação por item:
        </p>
        <div class="modal-conflitos-inspecao-lote">
            <button type="button" id="btnManterTodos"><i class="fa-solid fa-hand" aria-hidden="true"></i> Manter todos</button>
            <button type="button" id="btnModificarTodos"><i class="fa-solid fa-pen-to-square" aria-hidden="true"></i> Modificar todos</button>
        </div>
        <div class="modal-conflitos-inspecao-tabela-wrap"><table class="modal-conflitos-inspecao-tabela">
            <thead>
                <tr>
                    <th>Componente</th>
                    <th>Status atual</th>
                    <th>Novo status</th>
                    <th>Ação</th>
                </tr>
            </thead>
            <tbody>
                ${alteracoes.map((alt, idx) => `
                    <tr>
                        <td class="modal-conflitos-inspecao-item">${escaparHtmlInspecao(alt.label)}</td>
                        <td><span class="status-inspecao-atual">${escaparHtmlInspecao(alt.atual)}</span></td>
                        <td><span class="status-inspecao-novo">${escaparHtmlInspecao(alt.novo)}</span></td>
                        <td class="modal-conflitos-inspecao-escolha">
                            <label>
                                <input type="radio" name="acao-${idx}" value="manter" checked>
                                Manter
                            </label>
                            <label>
                                <input type="radio" name="acao-${idx}" value="modificar">
                                Modificar
                            </label>
                        </td>
                    </tr>
                `).join('')}
            </tbody>
        </table></div>
        <div class="modal-conflitos-inspecao-acoes">
            <button type="button" id="btnCancelarModal" class="modal-conflitos-inspecao-cancelar">Cancelar</button>
            <button type="button" id="btnConfirmarModal" class="modal-conflitos-inspecao-salvar"><i class="fa-solid fa-check" aria-hidden="true"></i> Confirmar inspeção</button>
        </div>
    `;

    conteudo.innerHTML = html;
    modal.style.display = 'flex';

    // Ações em lote
    document.getElementById('btnManterTodos').onclick = () => {
        alteracoes.forEach((_, idx) => {
            const manter = document.querySelector(`input[name="acao-${idx}"][value="manter"]`);
            if (manter) manter.checked = true;
        });
    };
    document.getElementById('btnModificarTodos').onclick = () => {
        alteracoes.forEach((_, idx) => {
            const modificar = document.querySelector(`input[name="acao-${idx}"][value="modificar"]`);
            if (modificar) modificar.checked = true;
        });
    };

    // Cancelar
    document.getElementById('btnCancelarModal').onclick = () => {
        modal.style.display = 'none';
    };

// Confirmar: aplica escolhas corretamente
document.getElementById('btnConfirmarModal').onclick = () => {
    const itensFinal = [];

    alteracoes.forEach((alt, idx) => {
        const escolha = document.querySelector(`input[name="acao-${idx}"]:checked`)?.value || 'modificar';

        const alvo = itens.find(i =>
            `${i.local}-${i.item_type}${i.subitem ? '-' + i.subitem : ''}` === alt.key
        );

        if (alvo) {
            if (escolha === 'modificar') {
                // salva com novo status
                alvo.status = alt.novo;
            } else if (escolha === 'manter') {
                // mantém o status atual, mas registra a inspeção
                alvo.status = alt.atual;
            }
            itensFinal.push(alvo);
        }
    });

    modal.style.display = 'none';

    if (itensFinal.length > 0) {
        salvarInspecao(quartoId, itensFinal, observacoesGerais);
    } else {
        console.log("Nenhuma modificação detectada — nada a salvar.");
    }
};


}


// ===== HISTÓRICO (seu bloco original) =====
document.addEventListener('DOMContentLoaded', function () {
    function formatarDataBR(dataISO) {
        if (!dataISO) return '';
        const partes = String(dataISO).match(/^(\d{4})-(\d{2})-(\d{2})/);
        const data = partes
            ? new Date(Number(partes[1]), Number(partes[2]) - 1, Number(partes[3]))
            : new Date(dataISO);
        return data.toLocaleDateString('pt-BR');
    }

    function carregarInspecoes() {
        fetch('php/exibir_inspecoes.php')
            .then(response => {
                if (!response.ok) throw new Error("Erro ao buscar inspeções: " + response.status);
                return response.json();
            })
            .then(data => {
                if (!data.success) throw new Error(data.erro || "Erro desconhecido");

                const tabelaRealizadas = document.querySelector("#inspecoesRealizadas tbody");
                if (!tabelaRealizadas) throw new Error("Tabela de inspeções não encontrada");

                if (tabelaHistoricoInspecao) {
                    tabelaHistoricoInspecao.destroy();
                    tabelaHistoricoInspecao = null;
                }

                document.getElementById("acoesHistoricoInspecao")?.replaceChildren();

                tabelaRealizadas.innerHTML = data.realizadas.map((inspecao) => {
                    const dataISO = String(inspecao.data_inspecao || '').slice(0, 10);
                    return `
                        <tr data-id="${Number(inspecao.id)}">
                            <td data-order="${escaparHtmlInspecao(inspecao.data_inspecao)}" data-search="${escaparHtmlInspecao(dataISO)}">${escaparHtmlInspecao(formatarDataBR(inspecao.data_inspecao))}</td>
                            <td>${escaparHtmlInspecao(inspecao.quarto_id)}</td>
                            <td>${escaparHtmlInspecao(inspecao.observacoes || '—')}</td>
                            <td>${escaparHtmlInspecao(inspecao.usuario_nome || 'N/A')}</td>
                        </tr>
                    `;
                }).join("");

                tabelaHistoricoInspecao = tabelaGatman.iniciar({
                    tabela: "#inspecoesRealizadas",
                    barraBotoes: "#acoesHistoricoInspecao",
                    busca: "#buscaHistoricoInspecao",
                    titulo: "Histórico de inspeções",
                    orientacao: "portrait",
                    filtros: {
                        container: "#filtrosHistoricoInspecao",
                        colunas: {
                            periodo: 0,
                            intervalo: 0,
                            mes: 0,
                            ano: 0,
                            usuario: 3
                        }
                    }
                });
                if (typeof nivelAcesso !== 'undefined' && nivelAcesso === 'admin') {
                    selecaoTabela.init({
                        tabela: "#inspecoesRealizadas",
                        barraContextual: "#barraContextual",
                        contador: "#contadorSelecionados",
                        botaoExcluir: "#btnExcluirSelecionados",
                        botaoFechar: "#btnFecharContextual",
                        excluir: ids => excluirRegistros({
                            ids,
                            url: "php/excluir_inspecao.php",
                            mensagem: ids.length === 1 ? "inspeção" : "inspeções",
                            recarregar: carregarInspecoes
                        })
                    });
                }
            })
            .catch(error => {
                console.error('Erro:', error);
                const tbody = document.querySelector("#inspecoesRealizadas tbody");
                if (tbody) tbody.innerHTML = '<tr><td colspan="4">Não foi possível carregar as inspeções.</td></tr>';
                mostrarMensagem("Erro ao carregar inspeções: " + error.message, "error");
            });
    }

    carregarInspecoes();
    window.carregarHistoricoInspecao = carregarInspecoes;

    const modalCadastro = document.getElementById('modalCadastroInspecao');
    const formularioCadastro = modalCadastro?.querySelector('#cadastro .main-form');
    const atualizarAlturaBarraInspecao = () => {
        if (!modalCadastro || !formularioCadastro) return;
        const altura = Math.ceil(formularioCadastro.getBoundingClientRect().height);
        modalCadastro.style.setProperty('--inspecao-toolbar-height', `${altura + 12}px`);
    };
    if (formularioCadastro && 'ResizeObserver' in window) {
        new ResizeObserver(atualizarAlturaBarraInspecao).observe(formularioCadastro);
    }
    window.addEventListener('resize', atualizarAlturaBarraInspecao, { passive: true });
    const abrirCadastro = () => {
        modalCadastro?.removeAttribute('hidden');
        document.body.classList.add('modal-aberto-gatman');
        requestAnimationFrame(() => {
            atualizarAlturaBarraInspecao();
            document.getElementById('quartoSelect')?.focus();
        });
    };
    document.getElementById('btnNovoInspecao')?.addEventListener('click', abrirCadastro);
    document.getElementById('fecharModalInspecao')?.addEventListener('click', () => fecharModalCadastroInspecao(false));
    modalCadastro?.addEventListener('click', evento => {
        if (evento.target === modalCadastro) fecharModalCadastroInspecao(false);
    });
    document.addEventListener('keydown', evento => {
        if (evento.key === 'Escape' && modalCadastro && !modalCadastro.hidden) fecharModalCadastroInspecao(false);
    });

    breadcrumbGatman.iniciar({
        container: ".breadcrumb-gatman",
        inicioUrl: "index.php",
        itens: [{ nome: "Inspeções" }]
    });

});

function fecharModalCadastroInspecao(limpar) {
    const modal = document.getElementById('modalCadastroInspecao');
    if (!modal) return;
    modal.setAttribute('hidden', '');
    document.body.classList.remove('modal-aberto-gatman');
    if (!limpar) return;
    const quartoSelect = document.getElementById('quartoSelect');
    if (quartoSelect) quartoSelect.value = '';
    document.querySelectorAll('#cadastro input[type="radio"], #cadastro input[type="file"], #cadastro input[type="text"]').forEach(campo => {
        if (campo.type === 'radio') campo.checked = false;
        else campo.value = '';
    });
    const observacoes = document.getElementById('observacoesInspecao');
    if (observacoes) observacoes.value = '';
}
