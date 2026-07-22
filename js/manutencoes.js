function mostrarSecao(secao) {
    // Controla qual seção principal é visível
    ['cadastro', 'pendentes', 'finalizadas'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.style.display = id === secao ? 'block' : 'none';
    });

    // Ativa o botão correto
    document.querySelectorAll('.top-bar button').forEach(btn => btn.classList.remove('active'));
    const idx = ['cadastro', 'pendentes', 'finalizadas'].indexOf(secao);
    if (idx >= 0) document.querySelectorAll('.top-bar button')[idx].classList.add('active');

    // Ações específicas por seção
    if (secao === 'pendentes') {
        document.getElementById('formManutencao').style.display = 'none';
        document.getElementById('tabelaManutencao').style.display = 'block';
        exibirManutencoes();

    }

    if (secao === 'cadastro') {
        document.getElementById('formManutencao').style.display = 'block';
        document.getElementById('tabelaManutencao').style.display = 'none';
    }

    if (secao === 'finalizadas') {
        carregarFinalizadas();
    }
}

//Cadastro de manutenções**************************************************************************************
    //Campo Outro
        document.addEventListener('DOMContentLoaded', function () {
            const selectProblema = document.getElementById('problemaManutencao');
            const outroContainer = document.getElementById('outroContainer');
            const outroTexto = document.getElementById('outroTexto');
            

            selectProblema.addEventListener('change', function () {
                if (selectProblema.value === 'outro') {
                    outroContainer.style.display = 'block';
                } else {
                    outroContainer.style.display = 'none';
                    outroTexto.value = '';
                }
            });
        });
        //Manutenção Feita/outro
        document.addEventListener('DOMContentLoaded', function () {
            const selectTipo = document.getElementById('tipoManutencao');
            const outroTipoContainer = document.getElementById('outroTipoContainer');
            const outroTipoTexto = document.getElementById('outroTipoTexto');
            

            selectTipo.addEventListener('change', function () {
                if (selectTipo.value === 'outro') {
                    outroTipoContainer.style.display = 'block';
                } else {
                    outroTipoContainer.style.display = 'none';
                    outroTipoTexto.value = '';
                }
            });
        });
        //Edit
        document.addEventListener('DOMContentLoaded', function () {
            const selectEditProblema = document.getElementById('editProblemaManutencao');
            const editOutroContainer = document.getElementById('editOutroContainer');
            const editOutroTexto = document.getElementById('editOutroTexto');

            selectEditProblema.addEventListener('change', function () {
                if (selectEditProblema.value === 'outro') {
                    editOutroContainer.style.display = 'block';
                } else {
                    editOutroContainer.style.display = 'none';
                    editOutroTexto.value = '';
                }
            });
        });
        //Edit Finalizada
        document.addEventListener('DOMContentLoaded', function () {
            const selectEditTipoManutencao = document.getElementById('editTipoManutencao');
            const editOutroTipoContainer = document.getElementById('editOutroTipoContainer');
            const editOutroTipoTexto = document.getElementById('editOutroTipoTexto');

            selectEditTipoManutencao.addEventListener('change', function () {
                if (selectEditTipoManutencao.value === 'outro') {
                    editOutroTipoContainer.style.display = 'block';
                } else {
                    editOutroTipoContainer.style.display = 'none';
                    editOutroTipoTexto.value = '';
                }
            });
        });
    //Botão +
    function toggleExtras() {
        const container = document.getElementById('extras-container');
        if (container.style.display === 'none' || container.style.display === '') {
            container.style.display = 'flex'; // agora aparece centralizado
        } else {
            container.style.display = 'none'; // esconde
        }
    }

    function toggleDate(inputId, show) {
        const input = document.getElementById(inputId);
        if (input) {
            input.style.display = show ? 'inline-block' : 'none';
        }

        // Se for o lembrete, também controla o campo de hora
        if (inputId === 'lembreteDate') {
            const inputHora = document.getElementById("lembreteHora");
            if (inputHora) {
                inputHora.style.display = show ? 'inline-block' : 'none';
            }
        }
    }

    // Função para salvar uma nova manutenção
    function salvarManutencao(status) {
        // Coletar elementos
        const dataManutencao = document.getElementById("dataManutencao").value;
        const localManutencao = document.getElementById("localManutencao");
        const problemaSelect = document.getElementById("problemaManutencao");
        const selectTipo = document.getElementById("tipoManutencao");
        const fotoInput = document.getElementById("fotoManutencao");
        

        const localTexto = localManutencao.options[localManutencao.selectedIndex]?.text || "";

        // --- helpers locais ---
        const limparPrefixos = (label) =>
            (label || "").replace(/^[^A-Za-zÀ-ÖØ-öø-ÿ0-9]+/, "").trim();

        const montarProblemaTexto = () => {
            if (problemaSelect.value === "outro") {
                const txt = (document.getElementById("outroTexto")?.value || "").trim();
                if (!txt) {
                    mostrarMensagem("Descreva o problema.", "error");
                    return null;
                }
                return `Outro > ${txt}`;
            }

            const opt = problemaSelect.options[problemaSelect.selectedIndex];
            if (!opt) return null;

            const optgroup = opt.parentElement?.tagName === "OPTGROUP" ? opt.parentElement : null;
            const categoria = limparPrefixos(optgroup?.label || "");
            const subitem = (opt.dataset.subitem || "").trim();
            const descricao = (opt.text || "").trim();

            // 🔹 volta a linha que você sentiu falta
            const partes = [categoria, subitem, descricao].filter(Boolean);
            return partes.join(" > ");
        };


        const problemaTexto = montarProblemaTexto();
        if (!problemaTexto) return;

        let tipoTexto;
        if (selectTipo.value === "outro") {
            tipoTexto = (document.getElementById("outroTipoTexto")?.value || "").trim();
            if (!tipoTexto) {
                mostrarMensagem("Descreva o tipo de manutenção.", "error");
                return;
            }
        } else {
            tipoTexto = selectTipo.options[selectTipo.selectedIndex]?.text || "";
        }

        if (!dataManutencao || !localTexto || !problemaTexto) {
            mostrarMensagem("Preencha os campos Data, Local e Problema.", "error");
            return;
        }

        // --- CAMPOS EXTRAS --- //
        const checkoutAtivo = document.getElementById("checkoutToggle")?.checked || false;
        const checkoutDate = checkoutAtivo ? document.getElementById("checkoutDate").value : null;
        const lembreteAtivo = document.getElementById("lembreteToggle")?.checked || false;
        const replay = document.getElementById("replayToggle")?.checked ? 1 : 0;
        let lembrete = null;
        if (lembreteAtivo) {
            const ld = document.getElementById("lembreteDate")?.value || "";
            const lh = document.getElementById("lembreteHora")?.value || "";
            if (ld && lh) {
                lembrete = `${ld} ${lh}:00`; // junta data e hora
            }
        }

        const prioridade = document.getElementById("prioridadeToggle")?.checked ? 1 : 0;

        // Criar objeto com os dados
        const dados = {
            dataManutencao: dataManutencao,
            localManutencao: localTexto,
            problema: problemaTexto,
            tipoManutencao: tipoTexto,
            obsManutencao: document.getElementById("obsManutencao").value,
            statusManutencao: status,
            checkout: checkoutDate,
            lembrete: lembrete,
            prioridade: prioridade,
            replay: replay
        };

        // FormData
        const formData = new FormData();
        formData.append("dados", JSON.stringify(dados));
        if (fotoInput.files && fotoInput.files[0]) {
            formData.append("fotoManutencao", fotoInput.files[0]);
        }

        // Enviar
        const botao = document.querySelector(status === "pendente" ? ".botao-pendente" : ".botao-finalizada");
        const textoOriginal = botao ? botao.innerHTML : null;
        if (botao) {
            botao.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Salvando...';
            botao.disabled = true;
        }

        fetch("php/salvar_manutencao.php", { method: "POST", body: formData })
            .then((response) => response.json())
            .then((data) => {
                if (!data.sucesso) throw new Error(data.erro || "Erro ao salvar");

                // Resetar
                const fotoEl = document.getElementById("fotoManutencao");
                if (fotoEl) fotoEl.value = "";
                const imgPrev = document.getElementById("img-fotoManutencao");
                if (imgPrev) imgPrev.src = "default.jpg";
                const form = document.getElementById("formCadastro");
                if (form) form.reset();

                mostrarMensagem("Salvo!", "success");
                if (typeof exibirManutencoes === "function") exibirManutencoes();
            })
            .catch((error) => {
                mostrarMensagem(error.message, "error");
                console.error("Erro:", error);
            })
            .finally(() => {
                if (botao && textoOriginal !== null) {
                    botao.disabled = false;
                    botao.innerHTML = textoOriginal;
                }
            });
    }

//Exibir manutenções

    function exibirManutencoes() {
        fetch('/php/exibir_manutencoes.php', {
            headers: {
                'Accept': 'application/json; charset=utf-8'
            }
        })
        .then(response => {
            if (!response.ok) throw new Error('Erro na resposta do servidor');
            return response.text(); // Primeiro recebemos como texto
        })
        .then(text => {
            try {
                // Decodificar o texto antes de parsear como JSON
                const decodedText = decodeUTF8(text);
                const data = JSON.parse(decodedText);
                
                // Separar pendentes e finalizadas diretamente
                const pendentes = data.pendentes || [];
                const finalizadas = data.concluidas || [];

                // Atualizar as tabelas
                atualizarTabela("pendentes", pendentes);
                atualizarTabela("finalizadas", finalizadas);

                // inicializa toggles (chamada idempotente)
                setupCardToggles();
                
                // Agendar/mostrar lembretes
                scheduleReminders(pendentes);
                
            } catch (error) {
                console.error('Erro ao processar dados:', error);
                mostrarMensagem("Erro ao processar dados das manutenções", "error");
            }
        })
        .catch(error => {
            console.error('Erro ao carregar manutenções:', error);
            mostrarMensagem("Erro ao carregar dados das manutenções", "error");
        });

    }
// Replay de manutenções

    function replayManutencao(id) {
        fetch('/php/atualizar_status.php', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ 
                id, 
                novoStatus: 'finalizada',
                replay: true
            })
        })
        .then(res => res.json())
        .then(data => {
            if (data.sucesso) {
                mostrarMensagem("Replay executado!", "success");
                exibirManutencoes();
            }
        });
    }

    // --- agendamento de lembretes ---
    function scheduleReminders(pendentes) {
        if (!Array.isArray(pendentes) || pendentes.length === 0) return;

        const now = new Date();

        pendentes.forEach(m => {
            if (!m.lembrete || m.lembrete_silenciado == 1) return;

            const target = new Date(m.lembrete);
            if (isNaN(target.getTime())) return;

            if (now <= target) {
                const diff = target - now;
                setTimeout(() => showLembreteModal(m), diff);
            } else {
                showLembreteModal(m);
            }
        });
    }

    function showLembreteModal(manutencao, lembreteKey) {
        if (document.getElementById(`lembrete-modal-${manutencao.id}`)) return;

        const containerId = "lembrete-container";
        let container = document.getElementById(containerId);
        if (!container) {
            container = document.createElement("div");
            container.id = containerId;
            document.body.appendChild(container);

            // CSS fixo no canto inferior direito
            const style = document.createElement("style");
            style.innerHTML = `
                #${containerId} {
                    position: fixed;
                    bottom: 10px;
                    right: 10px;
                    display: flex;
                    flex-direction: column-reverse; /* novos embaixo */
                    gap: 10px;
                    z-index: 9999;
                }
                .lembrete-box {
                    background: #fff;
                    padding: 14px;
                    border-radius: 8px;
                    width: 280px;
                    box-shadow: 0 4px 20px rgba(0,0,0,0.25);
                    font-family: sans-serif;
                    animation: slideIn 0.3s ease-out;
                }
                .lembrete-box h3 {
                    margin: 0 0 6px;
                    font-size: 16px;
                    color: #333;
                }
                .lembrete-box p { margin: 4px 0; font-size: 14px; }
                .lembrete-actions {
                    text-align: right;
                    margin-top: 8px;
                }
                .lembrete-actions button {
                    margin-left: 6px;
                    padding: 4px 10px;
                    border: none;
                    border-radius: 6px;
                    cursor: pointer;
                    font-size: 13px;
                }
                .btn-silenciar { background: #ddd; }
                .btn-repetir { background: #f0c040; }
                .btn-amanha { background: #40c0f0; }
                @keyframes slideIn {
                    from { opacity: 0; transform: translateY(20px); }
                    to { opacity: 1; transform: translateY(0); }
                }
            `;
            document.head.appendChild(style);
        }

        function formatarDataHoraBR(str) {
            if (!str) return '';
            // str no formato "2025-09-08 23:17:00"
            const [data, hora] = str.split(' ');
            const [ano, mes, dia] = data.split('-');
            return `${dia}/${mes}/${ano} ${hora.slice(0,5)}`; // 08/09/2025 23:17
        }

        const box = document.createElement("div");
        box.className = "lembrete-box";
        box.id = `lembrete-modal-${manutencao.id}`;
        box.innerHTML = `
            <h3>⏰ Lembrete de manutenção</h3>
            <p><strong>Local:</strong> ${manutencao.local}</p>
            <p><strong>Problema:</strong> <span class="emoji-suportado">${manutencao.problema}</span></p>
            <p><strong>Lembrete:</strong> ${formatarDataHoraBR(manutencao.lembrete)}</p>
            <div class="lembrete-actions">
                <button class="btn-silenciar" id="silenciar-${manutencao.id}">🔕 Silenciar</button>
                <button class="btn-adiar5" id="adiar5-${manutencao.id}">🔁 +5 min</button>
                <button class="btn-amanha" id="amanha-${manutencao.id}">📅 Amanhã</button>
            </div>
        `;

        container.appendChild(box);
        
        function atualizarLembrete(id, acao, fecharCallback) {
            fetch('/php/atualizar_lembrete.php', {
                method: 'POST',
                headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                body: new URLSearchParams({ id, acao })
            })
            .then(r => r.json())
            .then(res => {
                if (res.sucesso) {
                    fecharCallback(); // fecha modal
                    exibirManutencoes(); // recarrega lista com lembrete atualizado
                } else {
                    alert(res.erro || "Erro ao atualizar lembrete");
                }
            })
            .catch(err => {
                console.error("Erro no fetch:", err);
                alert("Falha na comunicação com servidor");
            });
        }
        // função para fechar o modal
        function fechar() {
            box.remove();
        }

        // eventos dos botões → tudo tratado no servidor
        document.getElementById(`silenciar-${manutencao.id}`).addEventListener('click', () => {
            atualizarLembrete(manutencao.id, "silenciar", fechar);
        });
        document.getElementById(`adiar5-${manutencao.id}`).addEventListener('click', () => {
            atualizarLembrete(manutencao.id, "adiar5", fechar);
        });
        document.getElementById(`amanha-${manutencao.id}`).addEventListener('click', () => {
            atualizarLembrete(manutencao.id, "amanha", fechar);
        });


            // salva novo lembrete no localStorage
            const novoKey = `lembrete-${manutencao.id}-${amanha.toISOString()}`;
            localStorage.removeItem(lembreteKey); // apaga o atual
            localStorage.setItem(novoKey, "pending");

            // atualiza o objeto para que scheduleReminders use amanhã
            manutencao.lembrete = amanha.toISOString();

            // agenda direto (sem mostrar agora)
            const diff = amanha - new Date();
            setTimeout(() => showLembreteModal(manutencao, novoKey), diff);
        };

    // Mantenha esta função auxiliar (ela é útil)
    function decodeUTF8(str) {
        try {
            return decodeURIComponent(escape(str));
        } catch (e) {
            try {
                return str.replace(/\\u([\dA-F]{4})/gi, 
                    (match, grp) => String.fromCharCode(parseInt(grp, 16)));
            } catch (e) {
                console.warn('Não foi possível decodificar completamente a string:', str);
                return str;
            }
        }
    }

// --- atualizarTabela (adiciona coluna Checkout e destaque de prioridade) ---
    function atualizarTabela(tipo, lista) {
        const div = document.getElementById(tipo);
        if (!div) return;

        // ordenar localmente: prioridade primeiro (caso necessário)
        if (tipo === 'pendentes') {
            lista = (lista || []).slice().sort((a, b) => {
                const pa = (a.prioridade == 1 || a.prioridade === true || a.prioridade === '1') ? 1 : 0;
                const pb = (b.prioridade == 1 || b.prioridade === true || b.prioridade === '1') ? 1 : 0;
                if (pb !== pa) return pb - pa;
                // fallback por data (mais recente primeiro)
                return new Date(b.data) - new Date(a.data);
            });
        }

        let html = `
            <div id="divisorH3">
                <h3>Manutenções ${tipo === 'pendentes' ? 'Pendentes' : 'Finalizadas'}</h3>
            </div>
            <div class="table-wrapper ${tipo === 'pendentes' ? 'wrapper-pendentes' : 'wrapper-finalizadas'}">
            <table id="manutencoes-${tipo}">
                <thead>
                    <tr>
                        <th>Data</th>
                        <th>Local</th>
                        <th>Problema</th>
                        <th>Manutenção</th>
                        <th>Observações</th>
                        <th>Anexo</th>
                        <th>Usuário</th>
                        <th>Ações</th>
                    </tr>
                </thead>
                <tbody>
        `;
			//<td data-label="Checkout">${checkoutHtml}</td>
        
        (lista || []).forEach(manutencao => {
            const isPrior = (manutencao.prioridade == 1 || manutencao.prioridade === true || manutencao.prioridade === '1');
            const rowClass = isPrior ? 'linha-prioridade' : '';
            const checkoutHtml = manutencao.checkout ? formatarDataBR(manutencao.checkout) : '—';
            function limparProblemaTexto(problema) {
                if (!problema) return "";
                const partes = problema.split(" > ").filter(Boolean);
                // Se houver pelo menos 3 partes, remove a segunda
                if (partes.length >= 3) partes.splice(1, 1);
                return partes.join(" > ");
            }


            html += `
                <tr id="manutencao-${manutencao.id}" class="${rowClass}">
                    <td data-label="Data">${formatarDataBR(manutencao.data)}</td>                   
                    <td data-label="Local">${manutencao.local}</td>
                    <td data-label="Problema" class="emoji-suportado">${limparProblemaTexto(manutencao.problema)}</td>
                    <td data-label="Manutenção">${manutencao.tipo}</td>
                    <td data-label="Observações">${manutencao.observacoes}</td>
                    <td data-label="Anexo">
                        ${manutencao.imagem ? `<img src="${manutencao.imagem}" class="thumb-img">` : 'Sem anexo'}
                    </td>
                    <td data-label="Usuário">${manutencao.usuario_nome}</td>
                    <td data-label="Ações">

                        <button class="btn-expandir" onclick="mudarManutencaoStatus(${manutencao.id}, '${manutencao.status}')" title="Mover manutenção" style="background:#2ecc71;">
                            ${manutencao.status === 'pendente' ? '✅<span> Finalizar</span>' : '↩️<span> Pendentes</span>'}
                        </button>
						<button class="btn-expandir" onclick="alterarManutencao(${manutencao.id}, 'pendente')" title="Alterar manutenção" style="background:#f1c40f;">✏️<span> Alterar</span></button>

                        <button class="btn-expandir" onclick="excluirManutencao(${manutencao.id})" title="Excluir manutenção" style="background:#e74c3c;">🗑️<span> Excluir</span></button>

                        ${manutencao.checkout ? `
                            <button class="btn-expandir" title="Checkout" style="background:#3498db;">
                                📅<span> ${formatarDataBR(manutencao.checkout)}</span>
                            </button>` : ''}

                        ${manutencao.lembrete ? `
                            <button class="btn-expandir" title="Lembrete" style="background:white;">
                                ⏰<span> ${formatarDataHoraBR(manutencao.lembrete)}</span>
                            </button>` : ''}
                       	${manutencao.replay == 1 ? `
                            <button class="btn-expandir"
                                onclick="replayManutencao(${manutencao.id})"
                                style="background:purple;">
                                🔁<span> Replay</span>
                            </button>
                            ` : ''}
                    </td>
                </tr>
            `;
        });
                           		
		function formatarDataHoraBR(dataHora) {
            const d = new Date(dataHora);
            if (isNaN(d)) return dataHora;
            const data = d.toLocaleDateString('pt-BR');
            const hora = d.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
            return `${data} ${hora}`;
        }

        html += `</tbody></table></div>`;
        div.innerHTML = html;
        ativarLightbox();

        // Inicializa os filtros APÓS criar a tabela (índices atualizados)
        setTimeout(() => {
            const tabelaId = `manutencoes-${tipo}`;
            if (document.getElementById(tabelaId)) {
                inicializarFiltrosTabela(tabelaId, {
                    data: 0,
                    local: 1,
                    usuario: 6,
                    anexo: 5
                });
            }
        }, 100);
    }

    function mudarManutencaoStatus(id, statusAtual) {
        const novoStatus = statusAtual === 'pendente' ? 'finalizada' : 'pendente';

        fetch('/php/atualizar_status.php', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ id, novoStatus })
        })
        .then(response => response.text()) // ← TROQUEI AQUI
        .then(text => {
            console.log("Resposta PHP:", text);

            let data;
            try {
                data = JSON.parse(text);
            } catch (e) {
                console.error("Erro ao converter JSON:", text);
                mostrarMensagem("Erro no servidor (resposta inválida)", "error");
                return;
            }

            if (data.sucesso) {
                mostrarMensagem("Status atualizado com sucesso!", "success");

                // 🔥 RECARREGA TUDO (sem tentar remover linha manualmente)
                exibirManutencoes();

            } else {
                mostrarMensagem("Erro: " + (data.erro || "Falha ao atualizar"), "error");
            }
        })
        .catch(error => {
            console.error("Erro na requisição:", error);
            mostrarMensagem("Erro de conexão", "error");
        });
    }

    function excluirManutencao(id) {
        if (!confirm("Deseja realmente excluir esta manutenção?")) 
            return;

        fetch('/php/excluir_manutencao.php', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ id })
        })
        .then(response => response.json())
        .then(data => {
            if (data.sucesso) {
                mostrarMensagem("Manutenção excluída!", "success");
                exibirManutencoes();
            } else {
                mostrarMensagem("Erro ao excluir manutenção", "error");
            }
        });
    }

// Editar MANUTENÇÃO-------------------------------------------------
    // === resetarModalManutencao ===
    // Botão + no modal
    function toggleEditExtras() {
        const container = document.getElementById('editExtrasContainer');
        if (container.style.display === 'none' || container.style.display === '') {
            container.style.display = 'flex';
        } else {
            container.style.display = 'none';
        }
    }

    // Toggle das datas no modal
    function toggleEditDate(inputId, show) {
        const input = document.getElementById(inputId);
        if (input) {
            input.style.display = show ? 'inline-block' : 'none';
        }

        // Se for o lembrete, também controla o campo de hora
        if (inputId === 'editLembreteDate') {
            const inputHora = document.getElementById("editLembreteHora");
            if (inputHora) {
                inputHora.style.display = show ? 'inline-block' : 'none';
            }
        }
    }

    function resetarModalManutencao() {
        // reset do form (limpa selects/inputs normais)
        const form = document.getElementById("formEdicaoManutencao");
        if (form) form.reset();
        console.log(form);
        // Esconde/limpa campos "outro"
        const outro = document.getElementById("editOutroContainer");
        if (outro) outro.style.display = "none";
        const outroTipo = document.getElementById("editOutroTipoContainer");
        if (outroTipo) outroTipo.style.display = "none";
        const outroTexto = document.getElementById("editOutroTexto");
        if (outroTexto) outroTexto.value = "";
        const outroTipoTexto = document.getElementById("editOutroTipoTexto");
        if (outroTipoTexto) outroTipoTexto.value = "";

        // Limpa preview da imagem atual no modal
        const img = document.getElementById("imagemAtualManutencao");
        if (img) {
            img.src = "";
            img.style.display = "none";
        }
        // Limpar extras
        const extrasIds = [
            'editCheckoutToggle', 'editLembreteToggle', 'editPrioridadeToggle',
            'editCheckoutDate', 'editLembreteDate', 'editLembreteHora'
        ];

        extrasIds.forEach(id => {
            const el = document.getElementById(id);
            if (el) {
                if (el.type === 'checkbox') {
                    el.checked = false;
                } else if (el.type === 'date' || el.type === 'time') {
                    el.value = '';
                    el.style.display = 'none';
                }
            }
        });
        
        const extrasContainer = document.getElementById('editExtrasContainer');
        if (extrasContainer) extrasContainer.style.display = 'none';
        // Esconde botão remover imagem e limpa handler
        const btnRemover = document.getElementById("btnRemoverImagemManutencao");
        if (btnRemover) {
            btnRemover.style.display = "none";
            btnRemover.onclick = null;
        }

        // Campo oculto de "remover imagem"
        const removerInput = document.getElementById("editRemoverImagemManutencao");
        if (removerInput) removerInput.value = "0";

        // Reseta input file e remove listener antigo
        const inputFile = document.getElementById("editImagemManutencao");
        if (inputFile) {
            try { inputFile.value = ""; } catch (e) {}
            inputFile.onchange = null;
        }

        // Esvazia campos text/hidden por segurança
        const ids = [
            "editIdManutencao",
            "editDataManutencao",
            "editProblemaManutencao",
            "editTipoManutencao",
            "editObsManutencao"
        ];
        ids.forEach(id => { const el = document.getElementById(id); if (el) el.value = ""; });
    }

    // === fecharModalManutencao ===
    function fecharModalManutencao() {
        const modal = document.getElementById("modalEdicaoManutencao");
        if (modal) modal.style.display = "none";
        // também limpa tudo para garantir estado fresh
        resetarModalManutencao();
    }

    // === alterarManutencao (completa e robusta) ===
    function alterarManutencao(id, status) {
        // limpa modal (previne imagens "presas")
        resetarModalManutencao();
        // garante que o hidden de remoção esteja zerado
        const removerHidden = document.getElementById("editRemoverImagemManutencao");
        if (removerHidden) removerHidden.value = "0";

        // busca a linha certa (procura em todas as tbodys)
        const linha = [...document.querySelectorAll("tbody tr")]
            .find(tr => tr.querySelector(`button[onclick*="alterarManutencao(${id}"]`));

        if (!linha) {
            mostrarMensagem("Manutenção não encontrada.", "error");
            return;
        }

        const celulas = linha.querySelectorAll("td");
        const imagemCelula = celulas[6] ? celulas[6].querySelector("img") : null;
        const imagemAtualSrc = imagemCelula ? imagemCelula.src : "";

        const imagemAtual = document.getElementById("imagemAtualManutencao");
        const btnRemover = document.getElementById("btnRemoverImagemManutencao");
        const inputImagem = document.getElementById("editImagemManutencao");
        const inputRemover = document.getElementById("editRemoverImagemManutencao");
        // Preencher dados EXTRAS da linha da tabela
        const checkoutData = linha.dataset.checkout || '';
        const lembreteData = linha.dataset.lembrete || '';
        const prioridade = parseInt(linha.dataset.prioridade) || 0;
        
        // Preencher checkout
        const checkoutToggle = document.getElementById('editCheckoutToggle');
        const checkoutDate = document.getElementById('editCheckoutDate');
        if (checkoutToggle && checkoutDate) {
            checkoutToggle.checked = !!checkoutData;
            checkoutDate.value = checkoutData;
            checkoutDate.style.display = checkoutData ? 'inline-block' : 'none';
        }
        
        // Preencher lembrete
        const lembreteToggle = document.getElementById('editLembreteToggle');
        const lembreteDate = document.getElementById('editLembreteDate');
        const lembreteHora = document.getElementById('editLembreteHora');
        if (lembreteToggle && lembreteDate && lembreteHora) {
            if (lembreteData) {
                const [data, hora] = lembreteData.split(' ');
                lembreteToggle.checked = true;
                lembreteDate.value = data;
                lembreteHora.value = hora ? hora.substring(0, 5) : '';
                lembreteDate.style.display = 'inline-block';
                lembreteHora.style.display = 'inline-block';
            } else {
                lembreteToggle.checked = false;
                lembreteDate.style.display = 'none';
                lembreteHora.style.display = 'none';
            }
        }
        
        // Preencher prioridade
        const prioridadeToggle = document.getElementById('editPrioridadeToggle');
        if (prioridadeToggle) {
            prioridadeToggle.checked = prioridade === 1;
        }
        // mostra a imagem atual no modal (se tiver)
        if (imagemAtual) {
            imagemAtual.src = imagemAtualSrc;
            imagemAtual.style.display = imagemAtualSrc ? "block" : "none";
        }
        if (btnRemover) btnRemover.style.display = imagemAtualSrc ? "inline-block" : "none";

        // configurar remover
        if (btnRemover) {
            btnRemover.onclick = () => {
                if (imagemAtual) { imagemAtual.src = ""; imagemAtual.style.display = "none"; }
                btnRemover.style.display = "none";
                if (inputRemover) inputRemover.value = "1";
                if (inputImagem) try { inputImagem.value = ""; } catch(e) {}
            };
        }

        // configurar preview ao trocar o arquivo (SE o input existir)
        if (inputImagem) {
            try { inputImagem.value = ""; } catch (e) {}
            inputImagem.onchange = function() {
                if (this.files && this.files.length > 0) {
                    const file = this.files[0];
                    const reader = new FileReader();
                    reader.onload = function(e) {
                        if (imagemAtual) {
                            imagemAtual.src = e.target.result;  // Mostra no modal
                            imagemAtual.style.display = "block";
                        }
                        if (btnRemover) btnRemover.style.display = "inline-block";
                        if (inputRemover) inputRemover.value = "0"; // garante que não será removida
                    };
                    reader.readAsDataURL(file);
                }
            };
        }

        // Preenche data convertendo dd-mm-aaaa -> aaaa-mm-dd
        const dataBR = celulas[0] ? celulas[0].textContent.trim() : "";
        const parts = dataBR.split("-");
        if (document.getElementById("editDataManutencao")) {
            document.getElementById("editDataManutencao").value = (parts.length === 3) ? `${parts[2]}-${parts[1]}-${parts[0]}` : "";
        }
        if (document.getElementById("editIdManutencao")) document.getElementById("editIdManutencao").value = id;

        // Preencher problema (considerando optgroup)
        const problemaTexto = celulas[2] ? celulas[2].textContent.trim() : "";
        const selectProblema = document.getElementById("editProblemaManutencao");
        if (selectProblema) {
            let encontrouProblema = false;
            for (let i = 0; i < selectProblema.options.length; i++) {
                const option = selectProblema.options[i];
                const optgroup = option.parentElement;
                const grupo = optgroup && optgroup.tagName === "OPTGROUP" ? optgroup.label : "";
                const textoCompleto = grupo ? `${grupo} - ${option.text.trim()}` : option.text.trim();
                if (textoCompleto === problemaTexto) {
                    selectProblema.selectedIndex = i;
                    encontrouProblema = true;
                    break;
                }
            }
            if (!encontrouProblema) {
                selectProblema.value = "outro";
                const c = document.getElementById("editOutroContainer"); if (c) c.style.display = "block";
                const t = document.getElementById("editOutroTexto"); if (t) t.value = problemaTexto;
            } else {
                const c = document.getElementById("editOutroContainer"); if (c) c.style.display = "none";
                const t = document.getElementById("editOutroTexto"); if (t) t.value = "";
            }
        }

        // Preencher tipo (manutenção feita)
        const tipoTexto = celulas[3] ? celulas[3].textContent.trim() : "";
        const selectTipo = document.getElementById("editTipoManutencao");
        if (selectTipo) {
            let encontrouTipo = false;
            for (let i = 0; i < selectTipo.options.length; i++) {
                if (selectTipo.options[i].text.trim() === tipoTexto) {
                    selectTipo.selectedIndex = i;
                    encontrouTipo = true;
                    break;
                }
            }
            if (!encontrouTipo && document.getElementById("editOutroTipoTexto")) {
                selectTipo.value = "outro";
                const c = document.getElementById("editOutroTipoContainer"); if (c) c.style.display = "block";
                const t = document.getElementById("editOutroTipoTexto"); if (t) t.value = tipoTexto;
            }
        }

        if (document.getElementById("editObsManutencao")) {
            document.getElementById("editObsManutencao").value = celulas[4] ? celulas[4].textContent.trim() : "";
        }

        // Exibe modal
        const modal = document.getElementById("modalEdicaoManutencao");
        if (modal) modal.style.display = "block";

        // Submissão do form (aplica listener único)
        const form = document.getElementById("formEdicaoManutencao");
        if (form) {
            form.onsubmit = null; // remove handler antigo
            form.onsubmit = function(e) {
                e.preventDefault();

                // Coleta de valores finais
                const selectTipoNow = document.getElementById("editTipoManutencao");
                const selectProblemaNow = document.getElementById("editProblemaManutencao");

                let tipoTextoFinal = "";
                if (selectTipoNow && selectTipoNow.value === "outro") {
                    const v = document.getElementById("editOutroTipoTexto");
                    tipoTextoFinal = v ? v.value.trim() : "";
                    if (!tipoTextoFinal) { mostrarMensagem("Descreva o tipo de manutenção.", "error"); return; }
                } else if (selectTipoNow) {
                    tipoTextoFinal = selectTipoNow.options[selectTipoNow.selectedIndex].text.trim();
                }

                let problemaTextoFinal = "";
                if (selectProblemaNow && selectProblemaNow.value === "outro") {
                    const v = document.getElementById("editOutroTexto");
                    problemaTextoFinal = v ? v.value.trim() : "";
                    if (!problemaTextoFinal) { mostrarMensagem("Descreva o problema.", "error"); return; }
                } else if (selectProblemaNow) {
                    const option = selectProblemaNow.options[selectProblemaNow.selectedIndex];
                    const grupo = option.parentElement.tagName === "OPTGROUP" ? option.parentElement.label : "";
                    const texto = option.text.trim();
                    problemaTextoFinal = grupo ? `${grupo} - ${texto}` : texto;
                }

                const formData = new FormData();
                formData.append("id", id);

                // Coletar valores dos EXTRAS
                const checkoutAtivo = document.getElementById("editCheckoutToggle")?.checked || false;
                const checkoutDate = checkoutAtivo ? document.getElementById("editCheckoutDate").value : '';

                const lembreteAtivo = document.getElementById("editLembreteToggle")?.checked || false;
                let lembrete = '';
                if (lembreteAtivo) {
                    const ld = document.getElementById("editLembreteDate")?.value || "";
                    const lh = document.getElementById("editLembreteHora")?.value || "";
                    if (ld && lh) {
                        lembrete = `${ld} ${lh}:00`;
                    }
                }

                const prioridade = document.getElementById("editPrioridadeToggle")?.checked ? 1 : 0;

                // Adicionar extras ao FormData
                formData.append("checkout", checkoutDate);
                formData.append("lembrete", lembrete);
                formData.append("prioridade", prioridade.toString());

                const dataField = document.getElementById("editDataManutencao");
                if (dataField) formData.append("data", dataField.value);
                formData.append("tipo", tipoTextoFinal);
                formData.append("problema", problemaTextoFinal);
                const obsFieldNow = document.getElementById("editObsManutencao");
                if (obsFieldNow) formData.append("observacoes", obsFieldNow.value);
                formData.append("status", status);
                const rem = document.getElementById("editRemoverImagemManutencao");
                if (rem) formData.append("removerImagemManutencao", rem.value);

                const inputImgNow = document.getElementById("editImagemManutencao");
                if (inputImgNow && inputImgNow.files && inputImgNow.files.length > 0) {
                    formData.append("imagem", inputImgNow.files[0]);
                }


                // enviar e tratar resposta (manter como estava)
                fetch("php/editar_manutencao.php", { method: "POST", body: formData })
                    .then(res => res.json())
                    .then(res => {
                        if (res.sucesso) {
                            mostrarMensagem("Manutenção atualizada com sucesso!", "success");
                            fecharModalManutencao();
                            exibirManutencoes();
                        } else {
                            mostrarMensagem(res.erro || "Erro ao editar a manutenção.", "error");
                            console.error(res.erro);
                        }
                    })
                    .catch(err => {
                        mostrarMensagem("Erro na requisição.", "error");
                        console.error(err);
                    });
            };
        }
    }

//Dropdown mobile
// garante que só instalamos uma vez
let __manut_toggle_installed = false;

function setupCardToggles() {
  if (__manut_toggle_installed) return;
  __manut_toggle_installed = true;

  // delegação no elemento tabela (criado dinamicamente em atualizarTabela)
  const tabela = document.getElementById('manutencoes-pendentes');
  if (!tabela) {
    // se a tabela ainda não existe no load, tentamos novamente depois
    // (ou você pode chamar setupCardToggles() manualmente após criar tabela)
    setTimeout(setupCardToggles, 200);
    return;
  }

  tabela.addEventListener('click', (event) => {
    // se clicou em botão/link/input dentro do tr, ignora toggle
    const ignore = event.target.closest('button, a, input, label, .no-toggle');
    if (ignore) {
      // permite que botões ainda funcionem normalmente
      return;
    }

    // procura o TR mais próximo (pode clicar em um TD)
    const tr = event.target.closest('tr');
    if (!tr || !tabela.contains(tr)) return;

    // toggle apenas em mobile (evita interferir no desktop)
    if (window.matchMedia && !window.matchMedia('(max-width: 768px)').matches) {
      return;
    }

    tr.classList.toggle('open');
  });
}

// Finalizadas
    function formatarDataBR(dataISO) {
        if (!dataISO) return "";
        const [ano, mes, dia] = dataISO.split("-");
        return `${dia}-${mes}-${ano}`;
    }

const observer = new MutationObserver(function(mutations) {
    mutations.forEach(function(mutation) {
    });
});

// Configurar o observer
const config = { childList: true, subtree: true, characterData: true };

// Observar a tabela de manutenções
const tabela = document.querySelector('#manutencoesPendentes tbody');
if (tabela) {
    observer.observe(tabela, config);
}

document.addEventListener("DOMContentLoaded", () => {
    exibirManutencoes();
});
// Excel--------------------------------------------------------
    document.getElementById("btnExcel").addEventListener("click", function () {
    const tabelaPendentes = document.getElementById("manutencoes-pendentes");
    const tabelaFinalizadas = document.getElementById("manutencoes-finalizadas");

    if (!tabelaPendentes || !tabelaFinalizadas) {
        alert("Alguma das tabelas não foi encontrada!");
        return;
    }

    // Converte as tabelas HTML em sheets
    const ws1 = XLSX.utils.table_to_sheet(tabelaPendentes);
    const ws2 = XLSX.utils.table_to_sheet(tabelaFinalizadas);

    // Cria a pasta de trabalho
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws1, "Pendentes");
    XLSX.utils.book_append_sheet(wb, ws2, "Finalizadas");

    // Salva o arquivo
    XLSX.writeFile(wb, "manutencoes_completo.xlsx");
    });
