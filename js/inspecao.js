function mostrarSecao(secao) {
    document.getElementById('cadastro').style.display = secao === 'cadastro' ? 'block' : 'none';
    document.getElementById('historico').style.display = secao === 'historico' ? 'block' : 'none';

    const botoes = document.querySelectorAll('.top-bar button');
    botoes.forEach(btn => btn.classList.remove('active'));

    const ativo = secao === 'cadastro' ? botoes[0] : botoes[1];
    ativo.classList.add('active');

    if (secao === 'historico') {
        carregarInspecoes();
    }
}

/*
document.getElementById('salvarInspecaoBtn').addEventListener('click', async function () {
    const quartoId = document.getElementById('quartoSelect').value;
    if (!quartoId) {
        mostrarMensagem("Por favor selecione um quarto!", "error");
        return;
    }

    // 1) monta itens (como você já faz)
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
                quantidade_funcionando: 0
            };
            const obsInput = document.querySelector(`input[name="obs-${radio.name}"]`);
            if (obsInput) item.observacoes = obsInput.value;

            const qtdSelect = document.querySelector(`select[name="qtd-${radio.name}"]`);
            if (qtdSelect) item.quantidade_funcionando = parseInt(qtdSelect.value || 0, 10);

            itens.push(item);
        }
    });

    // 2) Usa FormData (necessário para arquivos)
    const fd = new FormData();
    fd.append('quarto_id', quartoId);
    fd.append('itens', JSON.stringify(itens));

    // 3) Anexa fotos por item (até 3 por item)
    // Os inputs devem estar no HTML como:
    //   <input type="file" name="foto1[quarto-porta-guarnicoes]">
    //   <input type="file" name="foto2[quarto-porta-guarnicoes]">
    //   <input type="file" name="foto3[quarto-porta-guarnicoes]">
    allRadios.forEach(radio => {
        for (let i = 1; i <= 3; i++) {
            const inp = document.querySelector(`input[name="foto${i}[${radio.name}]"]`);
            if (inp && inp.files && inp.files[0]) {
                fd.append(`foto${i}[${radio.name}]`, inp.files[0]);
            }
        }
    });

    try {
        const resp = await fetch('/php/salvar_inspecao.php', { method: 'POST', body: fd });
        const data = await resp.json();

        if (data.success) {
            mostrarMensagem('Inspeção salva com sucesso!', 'success');
        } else {
            mostrarMensagem('Erro: ' + (data.message || 'Erro desconhecido'), 'error');
        }
    } catch (e) {
        console.error(e);
        mostrarMensagem('Erro: ' + e.message, 'error');
    }
});


document.addEventListener('DOMContentLoaded', function () {
    // Função para formatar data
    function formatarDataBR(dataISO) {
        if (!dataISO) return '';
        const data = new Date(dataISO);
        return data.toLocaleDateString('pt-BR') + ' ' + data.toLocaleTimeString('pt-BR');
    }

    // Função que carrega as inspeções na tabela
    function carregarInspecoes() {
        fetch('/php/exibir_inspecoes.php')
            .then(response => {
                if (!response.ok) {
                    throw new Error("Erro ao buscar inspeções: " + response.status);
                }
                return response.json();
            })
            .then(data => {
                if (!data.success) {
                    throw new Error(data.erro || "Erro desconhecido");
                }

                const tabelaRealizadas = document.querySelector("#inspecoesRealizadas tbody");
                if (!tabelaRealizadas) {
                    throw new Error("Tabela de inspeções não encontrada");
                }

                tabelaRealizadas.innerHTML = "";

                data.realizadas.forEach((inspecao) => {
                    const botaoExcluir = (nivelAcesso === 'admin')
                        ? `<button class="btn-excluir" onclick="excluirInspecao(${inspecao.id})">🗑️ Excluir</button>`
                        : "";

                    const linha = `
                        <tr>
                            <td>${formatarDataBR(inspecao.data_inspecao)}</td>
                            <td>${inspecao.quarto_id}</td>
                            <td>${inspecao.usuario_nome || 'N/A'}</td>
                            <td>${botaoExcluir}</td>
                        </tr>
                    `;

                    tabelaRealizadas.innerHTML += linha;
                });
            })
            .catch(error => {
                console.error('Erro:', error);
                alert("Erro ao carregar inspeções: " + error.message);
            });
    }

    // Inicializa a carga das inspeções
    carregarInspecoes();

    // Declarar aqui dentro se quiser usar `carregarInspecoes()` após excluir
    window.excluirInspecao = function (id) {
        if (confirm('Tem certeza que deseja excluir esta inspeção?')) {
            fetch(`/php/excluir_inspecao.php?id=${id}`)
                .then(response => response.json())
                .then(data => {
                    if (data.success) {
                        mostrarMensagem("Inspeção excluída com sucesso!", "success");
                        carregarInspecoes(); // Recarrega após exclusão
                    } else {
                        alert('Erro ao excluir: ' + (data.message || 'Erro desconhecido'));
                    }
                })
                .catch(error => {
                    console.error('Erro:', error);
                    mostrarMensagem('Erro ao excluir inspeção, por favor tente mais tarde!', "error");
                });
        }
    }

    // === INJETAR ÍCONE DE CÂMERA E PREVIEW ===
    document.querySelectorAll('input[type="file"][id^="foto1"]').forEach(input => {
        // Pega ou cria o label
        let label = document.querySelector(`label[for="${input.id}"]`);
        if (!label) {
            label = document.createElement("label");
            label.setAttribute("for", input.id);
            label.classList.add("file-btn");

            const img = document.createElement("img");
            img.src = "../imagens/upload/camera.png"; // ícone padrão
            img.alt = "Upload";
            img.classList.add("preview-img");

            label.appendChild(img);
            input.insertAdjacentElement("afterend", label);
        }

        const preview = label.querySelector("img");
        const iconeCamera = "../imagens/upload/camera.png"; // caminho fixo do ícone

        // Preview quando selecionar arquivo
        input.addEventListener("change", function () {
            if (this.files && this.files[0]) {
                const reader = new FileReader();
                reader.onload = function (e) {
                    preview.src = e.target.result;   // troca o ícone pela foto
                    preview.style.objectFit = "cover";
                    preview.style.width = "80%";
                    preview.style.height = "80%";
                    preview.style.borderRadius = "4px";
                };
                reader.readAsDataURL(this.files[0]);
            } else {
                // Se limpar o campo, volta o ícone
                preview.src = iconeCamera;
                preview.style.objectFit = "contain";
                preview.style.width = "28px";
                preview.style.height = "24px";
                preview.style.borderRadius = "0";
            }
        });
    });

});
*/

// ===== SALVAR COM COMPARAÇÃO DE STATUS (modal) =====
document.getElementById('salvarInspecaoBtn').addEventListener('click', async function () {
    const quartoId = document.getElementById('quartoSelect').value;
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
                quantidade_funcionando: 0
            };
            const obsInput = document.querySelector(`input[name="obs-${radio.name}"]`);
            if (obsInput) item.observacoes = obsInput.value;

            const qtdSelect = document.querySelector(`select[name="qtd-${radio.name}"]`);
            if (qtdSelect) item.quantidade_funcionando = parseInt(qtdSelect.value || 0, 10);

            itens.push(item);
        }
    });

    // 2) Busca status atuais (para comparar)
    let atuais = [];
    try {
        const resp = await fetch(`/php/get_status_itens.php?quarto_id=${quartoId}`, { cache: 'no-store' });
        if (resp.ok) {
            const data = await resp.json();
            if (data.success && Array.isArray(data.itens)) {
                atuais = data.itens;
            }
        }
    } catch (e) {
        console.warn('Falha ao buscar status atuais, seguindo sem modal.', e);
    }

    // 3) Monta diffs (ignora itens cujo atual é "Novo")
const alteracoes = [];
itens.forEach(novo => {
    const existente = atuais.find(it =>
        it.local === novo.local &&
        it.item_type === novo.item_type &&
        (it.subitem || '') === (novo.subitem || '')
    );

    // Só cria entrada se realmente houve mudança de status
    if (existente && existente.status !== 'Novo' && existente.status !== novo.status) {
        alteracoes.push({
            key: `${novo.local}-${novo.item_type}${novo.subitem ? '-' + novo.subitem : ''}`,
            label: `${novo.local} — ${novo.item_type}${novo.subitem ? ' — ' + novo.subitem : ''}`,
            atual: existente.status,
            novo: novo.status || existente.status // mantém o novo status real
        });
    }
});
    // 4) Se houver diferenças -> abre modal para decidir; senão salva direto
    if (alteracoes.length > 0) {
        mostrarModalAlteracoes(alteracoes, itens, quartoId);
    } else {
        salvarInspecao(quartoId, itens);
    }
});

// ===== SALVAR (mantém fluxo das FOTOS) =====
async function salvarInspecao(quartoId, itens) {
    // Usa FormData (necessário para arquivos)
    const fd = new FormData();
    fd.append('quarto_id', quartoId);
    fd.append('itens', JSON.stringify(itens));

    // Anexa fotos por item (até 3 por item), conforme seu HTML:
    // <input type="file" name="foto1[quarto-porta-guarnicoes]"> etc.
    const allRadios = document.querySelectorAll('input[type="radio"]:checked:not([name="geral"])');
    allRadios.forEach(radio => {
        for (let i = 1; i <= 3; i++) {
            const inp = document.querySelector(`input[name="foto${i}[${radio.name}]"]`);
            if (inp && inp.files && inp.files[0]) {
                fd.append(`foto${i}[${radio.name}]`, inp.files[0]);
            }
        }
    });

    try {
        const resp = await fetch('/php/salvar_inspecao.php', { method: 'POST', body: fd });
        const data = await resp.json();

        if (data.success) {
            mostrarMensagem('💾 Inspeção salva com sucesso!', 'success');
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
        modal.style.cssText = `
            position: fixed; inset: 0; background: rgba(0,0,0,.5);
            display: none; align-items: center; justify-content: center; z-index: 9999;
        `;

        const box = document.createElement('div');
        box.style.cssText = `
            background: #fff; max-width: 900px; width: 95%;
            border-radius: 8px; padding: 16px; box-shadow: 0 10px 30px rgba(0,0,0,.2);
        `;

        const header = document.createElement('div');
        header.style.cssText = 'display:flex; align-items:center; justify-content:space-between; margin-bottom:8px;';
        header.innerHTML = `<h3 style="margin:0; font-size:18px;">Confirme as alterações de status</h3>`;
        const btnClose = document.createElement('button');
        btnClose.textContent = '✕';
        btnClose.style.cssText = 'border:none;background:transparent;font-size:18px;cursor:pointer;';
        btnClose.addEventListener('click', () => modal.style.display = 'none');
        header.appendChild(btnClose);

        conteudo = document.createElement('div');
        conteudo.id = 'modalAlteracoesConteudo';
        conteudo.style.maxHeight = '65vh';
        conteudo.style.overflow = 'auto';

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
function mostrarModalAlteracoes(alteracoes, itens, quartoId) {
    const { modal, conteudo } = ensureModal();

    let html = `
        <div style="margin-bottom:10px; font-size:14px;">
            Foram detectadas mudanças de status. Escolha ação por item:
        </div>
        <div style="margin-bottom:10px; display:flex; gap:8px; flex-wrap:wrap;">
            <button id="btnManterTodos" style="padding:6px 10px; cursor:pointer;">Manter todos</button>
            <button id="btnModificarTodos" style="padding:6px 10px; cursor:pointer;">Modificar todos</button>
        </div>
        <table style="width:100%; border-collapse: collapse;">
            <thead>
                <tr style="background:#f4f4f4;">
                    <th style="padding:8px; border:1px solid #ddd; text-align:left;">Item</th>
                    <th style="padding:8px; border:1px solid #ddd;">Status atual</th>
                    <th style="padding:8px; border:1px solid #ddd;">Novo status</th>
                    <th style="padding:8px; border:1px solid #ddd;">Ação</th>
                </tr>
            </thead>
            <tbody>
                ${alteracoes.map((alt, idx) => `
                    <tr>
                        <td style="padding:8px; border:1px solid #ddd;">${alt.label}</td>
                        <td style="padding:8px; border:1px solid #ddd; text-transform:uppercase;">${alt.atual}</td>
                        <td style="padding:8px; border:1px solid #ddd; text-transform:uppercase;">${alt.novo}</td>
                        <td style="padding:8px; border:1px solid #ddd;">
                            <label style="margin-right:10px;">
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
        </table>
        <div style="margin-top:12px; text-align:right;">
            <button id="btnCancelarModal" style="padding:8px 12px; margin-right:8px; background: red; cursor:pointer;">Cancelar</button>
            <button id="btnConfirmarModal" style="padding:8px 12px; background: green; cursor:pointer;">Salvar</button>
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
        salvarInspecao(quartoId, itensFinal);
    } else {
        console.log("Nenhuma modificação detectada — nada a salvar.");
    }
};


}


// ===== HISTÓRICO (seu bloco original) =====
document.addEventListener('DOMContentLoaded', function () {
    function formatarDataBR(dataISO) {
        if (!dataISO) return '';
        const data = new Date(dataISO);
        return data.toLocaleDateString('pt-BR') + ' ' + data.toLocaleTimeString('pt-BR');
    }

    function carregarInspecoes() {
        fetch('/php/exibir_inspecoes.php')
            .then(response => {
                if (!response.ok) throw new Error("Erro ao buscar inspeções: " + response.status);
                return response.json();
            })
            .then(data => {
                if (!data.success) throw new Error(data.erro || "Erro desconhecido");

                const tabelaRealizadas = document.querySelector("#inspecoesRealizadas tbody");
                if (!tabelaRealizadas) throw new Error("Tabela de inspeções não encontrada");

                tabelaRealizadas.innerHTML = "";
                data.realizadas.forEach((inspecao) => {
                    const botaoExcluir = (typeof nivelAcesso !== 'undefined' && nivelAcesso === 'admin')
                        ? `<button class="btn-expandir" title="Excluir inspeção" style="background:#e74c3c;" onclick="excluirInspecao(${inspecao.id})">🗑️ <span>Excluir</span></button>`
                        : "";

                    const linha = `
                        <tr>
                            <td>${formatarDataBR(inspecao.data_inspecao)}</td>
                            <td>${inspecao.quarto_id}</td>
                            <td>${inspecao.usuario_nome || 'N/A'}</td>
                            <td>${botaoExcluir}</td>
                        </tr>
                    `;
                    tabelaRealizadas.innerHTML += linha;
                });
            })
            .catch(error => {
                console.error('Erro:', error);
                alert("Erro ao carregar inspeções: " + error.message);
            });
    }

    carregarInspecoes();

    window.excluirInspecao = function (id) {
        if (confirm('Tem certeza que deseja excluir esta inspeção?')) {
            fetch(`/php/excluir_inspecao.php?id=${id}`)
                .then(response => response.json())
                .then(data => {
                    if (data.success) {
                        mostrarMensagem("Inspeção excluída com sucesso!", "success");
                        carregarInspecoes();
                    } else {
                        alert('Erro ao excluir: ' + (data.message || 'Erro desconhecido'));
                    }
                })
                .catch(error => {
                    console.error('Erro:', error);
                    mostrarMensagem('Erro ao excluir inspeção, por favor tente mais tarde!', "error");
                });
        }
    };

    // === INJETAR ÍCONE DE CÂMERA E PREVIEW (mantido) ===
    document.querySelectorAll('input[type="file"][id^="foto1"]').forEach(input => {
        let label = document.querySelector(`label[for="${input.id}"]`);
        if (!label) {
            label = document.createElement("label");
            label.setAttribute("for", input.id);
            label.classList.add("file-btn");

            const img = document.createElement("img");
            img.src = "../imagens/upload/camera.png";
            img.alt = "Upload";
            img.classList.add("preview-img");

            label.appendChild(img);
            input.insertAdjacentElement("afterend", label);
        }

        const preview = label.querySelector("img");
        const iconeCamera = "../imagens/upload/camera.png";

        input.addEventListener("change", function () {
            if (this.files && this.files[0]) {
                const reader = new FileReader();
                reader.onload = function (e) {
                    preview.src = e.target.result;
                    preview.style.objectFit = "cover";
                    preview.style.width = "80%";
                    preview.style.height = "80%";
                    preview.style.borderRadius = "4px";
                };
                reader.readAsDataURL(this.files[0]);
            } else {
                preview.src = iconeCamera;
                preview.style.objectFit = "contain";
                preview.style.width = "28px";
                preview.style.height = "24px";
                preview.style.borderRadius = "0";
            }
        });
    });

});
