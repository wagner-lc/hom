function mostrarSecao(secao) {
    // Oculta todas as seções principais
    ['cadastro', 'pendentes', 'finalizadas'].forEach(id => {
        const sec = document.getElementById(id);
        if (sec) sec.style.display = (id === secao) ? 'block' : 'none';
    });

    // Alterna os botões de topo
    document.querySelectorAll('.top-bar button').forEach(btn => btn.classList.remove('active'));
    const idx = ['cadastro', 'pendentes', 'finalizadas'].indexOf(secao);
    if (idx >= 0) {
        const botoes = document.querySelectorAll('.top-bar button');
        if (botoes[idx]) botoes[idx].classList.add('active');
    }

    // Controle individual das sub-seções
    const formTarefa = document.getElementById('formTarefa');
    const tabelaTarefa = document.getElementById('tabelaTarefa');
    const tabelaWrapped = document.getElementById('tabela-wrapped');

    if (formTarefa) formTarefa.style.display = (secao === 'cadastro') ? 'block' : 'none';
    if (tabelaTarefa) tabelaTarefa.style.display = (secao === 'pendentes') ? 'block' : 'none';
    if (tabelaWrapped) tabelaWrapped.style.display = (secao === 'finalizadas') ? 'block' : 'none';

    // Ações específicas
    if (secao === 'pendentes') {
        exibirTarefas(); // ou outro nome da função, se for o caso
    }

    if (secao === 'finalizadas') {
        carregarTarefasFinalizadas(); // já está certo
    }
}

function salvarTarefa(event, status) {
    event.preventDefault();

    const formTarefa = document.getElementById("formTarefa");
    const botao = event.target;
    const formDataTarefa = new FormData();

    const dataTarefa = document.getElementById("dataTarefa").value;
    const localTarefa = document.getElementById("localTarefa");
    const tipoTarefa = document.getElementById("tipoTarefa").value;
    const obsTarefa = document.getElementById("obsTarefa").value;
    const repeticaoTarefa = document.getElementById("repeticaoTarefa");
    const fotoTarefa = document.getElementById("fotoTarefa");
    const localTexto = localTarefa.options[localTarefa.selectedIndex].text;
    const repeticaoTexto = repeticaoTarefa.options[repeticaoTarefa.selectedIndex].text;

    if (!dataTarefa || !localTexto || !tipoTarefa || !repeticaoTexto) {
        mostrarMensagem("Preencha os campos Data e Tarefa.", "error");
        return;
    }

    const dataAtual = new Date().toISOString().split("T")[0];
    if (new Date(dataTarefa) < new Date(dataAtual)) {
        mostrarMensagem("A data deve ser hoje ou futura.", "error");
        return;
    }

    formDataTarefa.append("dataTarefa", dataTarefa); 
    formDataTarefa.append("localTarefa", localTexto);
    formDataTarefa.append("tipoTarefa", tipoTarefa);
    formDataTarefa.append("obsTarefa", obsTarefa);
    formDataTarefa.append("repeticaoTarefa", repeticaoTexto);
    if (fotoTarefa.files.length > 0) {
        formDataTarefa.append("fotoTarefa", fotoTarefa.files[0]);
    }
    formDataTarefa.append("statusTarefa", status);

    botao.disabled = true;
    const textoOriginal = botao.innerHTML;
    botao.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Cadastrando...';

    fetch('/php/salvar_tarefa.php', {
        method: 'POST',
        body: formDataTarefa
    })
    .then(response => response.json())
    .then(data => {
        botao.disabled = false;
        botao.innerHTML = textoOriginal;

        if (data.sucesso) {
            formTarefa.reset();
            document.getElementById("img-fotoTarefa").src = "default.jpg"; // limpa preview
            exibirTarefas();
            atualizarTEFs();
            mostrarMensagem("Tarefa cadastrada com sucesso!", "success");

            fetch("/php/registrar_historico.php", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    tarefa_id: data.id,
                    nome_tarefa: tipoTarefa,
                    resposta: "Cadastro"
                })
            });
        } else {
            mostrarMensagem("Erro: " + (data.erro || "desconhecido"), "error");
        }
    })
    .catch(error => {
        console.error("Erro ao salvar tarefa:", error);
        botao.disabled = false;
        botao.innerHTML = textoOriginal;
        mostrarMensagem("Erro ao cadastrar tarefa.", "error");
    });
}

//TEF----------------------------------------------------------------
    function atualizarTEFs() {
        const elementos = document.querySelectorAll('.tef');

        elementos.forEach(elem => {
            const repeticao = elem.dataset.repeticao;
            const ultimaExecucao = elem.dataset.ultimaExecucao;

            if (!repeticao || !ultimaExecucao) {
                elem.textContent = "Aguardando";
                return;
            }

            const ultima = new Date(ultimaExecucao.replace(" ", "T"));
            const proxima = calcularProximaExecucao(ultima, repeticao);
            const agora = new Date();

            const diff = proxima - agora;

            if (diff <= 0) {
                elem.textContent = "00:00:00";
            } else {
                elem.textContent = formatarTempo(diff);
            }
        });
    }

    function calcularProximaExecucao(data, repeticao) {
        const nova = new Date(data.getTime());
        if (!repeticao || typeof repeticao !== 'string') return nova;

        repeticao = repeticao.trim().toLowerCase();

        const especiais = {
            'diário': 1,
            'semanal': 7,
            'quinzenal': 15,
            'mensal': 30,
            'bimestral': 60,
            'trimestral': 90,
            'semestral': 180
        };

        if (especiais[repeticao]) {
            nova.setDate(nova.getDate() + especiais[repeticao]);
        } else if (/^\d+s$/.test(repeticao)) {
            nova.setSeconds(nova.getSeconds() + parseInt(repeticao));
        } else if (/^\d+m$/.test(repeticao)) {
            nova.setMinutes(nova.getMinutes() + parseInt(repeticao));
        } else if (/^\d+h$/.test(repeticao)) {
            nova.setHours(nova.getHours() + parseInt(repeticao));
        } else if (/^\d+d$/.test(repeticao)) {
            nova.setDate(nova.getDate() + parseInt(repeticao));
        }

        return nova;
    }

    function formatarTempo(ms) {
        const total = Math.floor(ms / 1000);
        const meses = Math.floor(total / (30 * 86400)); // Aproximadamente 30 dias por mês
        const dias = Math.floor((total % (30 * 86400)) / 86400);
        const horas = Math.floor((total % 86400) / 3600);
        const minutos = Math.floor((total % 3600) / 60);
        const segundos = total % 60;

        return `${meses.toString().padStart(2, '0')}m ${dias.toString().padStart(2, '0')}d ${horas.toString().padStart(2, '0')}h ${minutos.toString().padStart(2, '0')}m ${segundos.toString().padStart(2, '0')}s`;
    }

    let tarefasEmAlerta = {};

    function verificarTEFZerado() {
        const agora = new Date();

        document.querySelectorAll("#tarefasAndamento tbody tr").forEach(linha => {
            const tarefaId = linha.querySelector("button")?.getAttribute("onclick").match(/\d+/)?.[0];
            const tipo = linha.children[2]?.textContent;
            const data = linha.children[0]?.textContent;
            const tef = linha.querySelector(".tef"); // classe para a célula do TEF

            if (!tef || !tarefaId || tarefasEmAlerta[tarefaId]) return;

            if (tef.textContent.trim().toLowerCase() === '00:00:00') {
                exibirPopupAlerta(tarefaId, tipo, data);
                tarefasEmAlerta[tarefaId] = {
                    exibidoEm: agora,
                    timeout: setTimeout(() => {
                        registrarResposta(tarefaId, 'nao');
                        removerPopup(tarefaId);
                    }, 24 * 60 * 60 * 1000) // 24h
                };
            }
        });
    }
//Modal Tarefa concluída--------------------------------------------------

    function exibirPopupAlerta(id, tipo, data) {
        const container = document.getElementById("containerAlertas");

        const popup = document.createElement("div");
        popup.id = `popup-${id}`;
        popup.style = `
            background: white;
            padding: 15px;
            border-radius: 10px;
            box-shadow: 0 0 10px rgba(0,0,0,0.2);
            width: 300px;
            font-family: sans-serif;
        `;
        popup.innerHTML = `
            <strong>${data}</strong><br>
            <p>A tarefa <strong>${tipo}</strong> foi concluída?</p><br>
            <div style="text-align: right;">
                <button onclick="responder('${id}', 'sim')" class="botao-verde"; style="margin-right:10px;">✅ Sim</button>
                <button onclick="responder('${id}', 'nao')" class="botao-vermelho";>❌ Não</button>
            </div>
        `;

        container.appendChild(popup);
    }

    function responder(id, resposta) {
        registrarResposta(id, resposta);
        removerPopup(id);
    }

    function registrarResposta(id, resposta) {
        fetch("/php/registrar_historico.php", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                tarefa_id: id,
                resposta: resposta
            })
        }).then(res => res.json())
        .then(res => {
            if (res.sucesso) {
                exibirTarefas(); // atualizar tarefas
            }
        });

        clearTimeout(tarefasEmAlerta[id]?.timeout);
        delete tarefasEmAlerta[id];
    }

    function removerPopup(id) {
        const popup = document.getElementById(`popup-${id}`);
        if (popup) popup.remove();
    }

// Rodar o verificador de alerta a cada segundo
    setInterval(verificarTEFZerado, 1000);
    setInterval(atualizarTEFs, 1000);
//Histórico-----------------------------------------------------

// Editar tarefa-------------------------------------------------
// Helper: tenta múltiplos IDs e retorna o primeiro elemento encontrado
function getEl(...ids) {
    for (const id of ids) {
        const el = document.getElementById(id);
        if (el) return el;
    }
    return null;
}

// Função principal (robusta) para abrir/editar tarefa
function alterarTarefa(id, status) {
    // encontra a linha (mantive a sua lógica)
    const linha = [...document.querySelectorAll(`#tarefasAndamento tbody tr`)]
        .find(tr => tr.querySelector(`button[onclick*="alterarTarefa(${id}"]`));

    if (!linha) return alert("Tarefa não encontrada.");

    const celulas = linha.querySelectorAll("td");

    // ENCONTRAR elementos (tenta vários nomes para compatibilidade)
    const imagemInput = getEl('fotoTarefaEdit', 'editImagem', 'fotoTarefa'); // input file do modal
    const previewNova = getEl('previewNovaImagem', 'img-fotoTarefaEdit', 'img-fotoTarefa'); // preview que mostra nova seleção
    const imagemAtual = getEl('imagemAtual', 'imagemAtualEdit'); // preview da imagem já salva
    const btnRemover = getEl('btnRemoverImagem', 'btnRemoverImagemEdit');
    const inputRemover = getEl('editRemoverImagem', 'editRemoverImagemModal');
    const form = getEl('formEdicaoTarefa'); // formulário de edição

    // LIMPAR estados (importantíssimo — evita "acumular" previews)
    if (imagemInput) try { imagemInput.value = ""; } catch(e){ /* some browsers may restrict */ }
    if (previewNova) { previewNova.src = ""; previewNova.style.display = "none"; }
    if (imagemAtual) { imagemAtual.src = ""; imagemAtual.style.display = "none"; }
    if (btnRemover) btnRemover.style.display = "none";
    if (inputRemover) inputRemover.value = "0";

    // Captura da imagem atual na tabela (coluna 6 conforme seu código)
    let imagemAtualSrc = "";
    if (celulas[6]) {
        const imgCell = celulas[6].querySelector("img");
        imagemAtualSrc = imgCell ? imgCell.src : "";
    }

    // Se existe imagem salva, mostra em imagemAtual (se disponível)
    if (imagemAtual && imagemAtualSrc) {
        imagemAtual.src = imagemAtualSrc;
        imagemAtual.style.display = "block";
        if (btnRemover) btnRemover.style.display = "inline-block";
    }

    // configurar remover (usa a imagemInput que encontramos)
    if (btnRemover) {
        btnRemover.onclick = () => {
            // limpeza da preview/inputs
            if (imagemInput) try { imagemInput.value = ""; } catch(e){}
            if (previewNova) { previewNova.src = ""; previewNova.style.display = "none"; }
            if (imagemAtual) { imagemAtual.src = ""; imagemAtual.style.display = "none"; }
            btnRemover.style.display = "none";
            if (inputRemover) inputRemover.value = "1"; // sinaliza remoção para o PHP
        };
    }

    // configurar onchange do input (atualiza preview quando escolher novo arquivo)
    if (imagemInput) {
        // remove listeners antigos (se houver) para evitar dupes
        imagemInput.onchange = null;
        imagemInput.addEventListener('change', function() {
            if (this.files && this.files[0]) {
                const reader = new FileReader();
                reader.onload = function(e) {
                    // prioriza previewNova se houver, senão usa imagemAtual
                    if (previewNova) {
                        previewNova.src = e.target.result;
                        previewNova.style.display = "block";
                    } else if (imagemAtual) {
                        imagemAtual.src = e.target.result;
                        imagemAtual.style.display = "block";
                    }
                    if (btnRemover) btnRemover.style.display = "inline-block";
                    if (inputRemover) inputRemover.value = "0"; // desmarca remoção
                };
                reader.readAsDataURL(this.files[0]);
            }
        });
    }

    // Preenche os campos do formulário (mantive seus IDs)
    const getCellText = (idx) => (celulas[idx] ? celulas[idx].textContent.trim() : '');
    if (getEl('editId')) getEl('editId').value = id;
    if (getEl('editData')) getEl('editData').value = getCellText(0);
    if (getEl('editLocal')) getEl('editLocal').value = getCellText(1);
    if (getEl('editTipo')) getEl('editTipo').value = getCellText(2);
    if (getEl('editObs')) getEl('editObs').value = getCellText(3);
    if (getEl('editRepeticao')) getEl('editRepeticao').value = getCellText(4);

    // Exibe o modal
    const modal = getEl('modalEdicao');
    if (modal) modal.style.display = "block";

    // Submissão do formulário: substitui handler anterior (evita acumular handlers)
    if (form) {
        form.onsubmit = function(e) {
            e.preventDefault();

            const formData = new FormData();
            const idField = getEl('editId');
            if (idField) formData.append("id", idField.value);
            const dataField = getEl('editData');
            if (dataField) formData.append("data", dataField.value);
            const localField = getEl('editLocal');
            if (localField) formData.append("local", localField.value);
            const tipoField = getEl('editTipo');
            if (tipoField) formData.append("tipo", tipoField.value);
            const obsField = getEl('editObs');
            if (obsField) formData.append("observacoes", obsField.value);
            const repField = getEl('editRepeticao');
            if (repField) formData.append("repeticao", repField.value);
            if (inputRemover) formData.append("removerImagem", inputRemover.value);

            // anexa o arquivo se existir (usa imagemInput encontrado)
            if (imagemInput && imagemInput.files && imagemInput.files.length > 0) {
                formData.append("imagem", imagemInput.files[0]);
            }

            fetch("php/editar_tarefa.php", {
                method: "POST",
                body: formData
            })
            .then(res => res.json())
            .then(res => {
                if (res.sucesso) {
                    mostrarMensagem("Tarefa atualizada com sucesso!", "success");
                    fecharModal(); // limpa tudo
                    exibirTarefas(); // atualiza lista
                } else {
                    console.error("Erro ao editar:", res.erro);
                    mostrarMensagem("Erro ao editar tarefa, por favor tente mais tarde!", "error");
                }
            })
            .catch(err => {
                console.error("Erro na requisição:", err);
                mostrarMensagem("Erro na requisição.", "error");
            });
        };
    }
}

// Fechar modal e limpar estados (robusto)
function fecharModal() {
    const modal = getEl('modalEdicao');
    if (modal) modal.style.display = 'none';

    // limpa possíveis inputs e previews (tenta vários IDs)
    const alunos = [
        ['fotoTarefaEdit','editImagem','fotoTarefa'],
        ['previewNovaImagem','img-fotoTarefaEdit','img-fotoTarefa'],
        ['imagemAtual','imagemAtualEdit'],
        ['btnRemoverImagem','btnRemoverImagemEdit'],
        ['editRemoverImagem','editRemoverImagemModal']
    ];

    for (const group of alunos) {
        const el = getEl(...group);
        if (!el) continue;
        // se for input file
        if (el.tagName === 'INPUT' && el.type === 'file') {
            try { el.value = ""; } catch(e){}
        }
        // se for imagem
        if (el.tagName === 'IMG') {
            el.src = "";
            el.style.display = 'none';
        }
        // se for botão
        if (el.tagName === 'BUTTON') {
            el.style.display = 'none';
        }
        // se for hidden input de remoção
        if (el.tagName === 'INPUT' && el.type === 'hidden') {
            el.value = '0';
        }
    }

    // limpa handler onsubmit para evitar acumulo (se existir)
    const form = getEl('formEdicaoTarefa');
    if (form) form.onsubmit = null;
}



//Função para exibir Tarefas
    function exibirTarefas() {
        fetch('/php/exibir_tarefas.php')
            .then(response => {
                if (!response.ok) {
                    throw new Error("Erro ao buscar tarefas: " + response.status);
                }
                return response.json();
            })
            .then(data => {
                const tabelaAndamento = document.querySelector("#tarefasAndamento tbody");
                const tabelaFinalizadas = document.querySelector("#tarefasFinalizadas tbody");

                // Limpar tabelas se existirem
                if (tabelaAndamento) tabelaAndamento.innerHTML = "";
                if (tabelaFinalizadas) tabelaFinalizadas.innerHTML = "";

                const criarCelulaImagem = (imagem) => {
                    return imagem
                        ? `<td><img src="imagens/${imagem}" alt="Imagem da tarefa" style="max-width: 120px;"></td>`
                        : `<td>Sem anexos</td>`;
                };

                // TAREFAS EM ANDAMENTO
                if (data.andamento && tabelaAndamento) {
                    data.andamento.forEach((tarefa) => {
                        const linha = `
                            <tr>
                                <td data-label="Data">${formatarDataBR(tarefa.data)}</td>
                                <td data-label="Local">${tarefa.local}</td>
                                <td data-label="Tarefa">${tarefa.tipo}</td>
                                <td data-label="Observações">${tarefa.observacoes || ''}</td>
                                <td data-label="Repetição">${tarefa.repeticao}</td>
                                <td data-label="TEF" class="tef" 
                                    data-id="${tarefa.id}" 
                                    data-repeticao="${tarefa.repeticao}" 
                                    data-ultima-execucao="${tarefa.ultima_execucao || ''}">
                                    Calculando...
                                </td>
                                <td data-label="Anexo">${tarefa.imagem ? `<a href="${tarefa.imagem}" target="_blank"><img class="thumb-img" src="${tarefa.imagem}" alt="Foto da tarefa" style="max-width:100px;"></a>` : ''}</td>
                                <td data-label="Usuário">${tarefa.usuario_nome}</td>
                                <td data-label="Histórico">${tarefa.repeticao !== "nenhuma" ? `<button onclick="mostrarHistorico(${tarefa.id}, '${tarefa.tipo || ''}')" class='btn-historico'>📜 Histórico</button>` : ''}</td>
                                <td>
                                    <button onclick="alterarTarefa(${tarefa.id}, 'andamento')" class='btn-alterar'>✏️ Alterar</button>
                                    <button onclick="mudarTarefaStatus(${tarefa.id}, 'andamento')" class='btn-finalizar'>✅ Finalizar</button>
                                    <button onclick="excluirTarefa(${tarefa.id}, 'andamento')" class='btn-excluir'>🗑️ Excluir</button>
                                </td>
                            </tr>
                        `;
                        tabelaAndamento.innerHTML += linha;
                    });
                }

                // TAREFAS FINALIZADAS
                if (data.finalizadas && tabelaFinalizadas) {
                    data.finalizadas.forEach((tarefa) => {
                        const linha = `
                            <tr>
                                <td data-label="Data">${formatarDataBR(tarefa.data)}</td>
                                <td data-label="Local">${tarefa.local}</td>
                                <td data-label="Tarefa">${tarefa.tipo}</td>
                                <td data-label="Observações">${tarefa.observacoes || ''}</td>
                                <td data-label="Repetição">${tarefa.repeticao}</td>
                                <td data-label="Anexo">${tarefa.imagem ? `<a href="${tarefa.imagem}" target="_blank"><img class="thumb-img" src="${tarefa.imagem}" width="100"></a>` : ''}</td>
                                <td data-label="Usuário">${tarefa.usuario_nome}</td>
                                <td data-label="Histórico">${tarefa.repeticao !== "nenhuma" ? `<button onclick="mostrarHistorico(${tarefa.id}, '${tarefa.tipo || ''}')" class='btn-historico'>📜 Histórico</button>` : ''}</td>
                                <td>
                                    <button onclick="mudarTarefaStatus(${tarefa.id}, 'finalizada')" class='btn-pendente'>🔄 Pendente</button>
                                    <button onclick="excluirTarefa(${tarefa.id}, 'finalizada')" class='btn-excluir'>🗑️ Excluir</button>
                                </td>
                            </tr>
                        `;
                        tabelaFinalizadas.innerHTML += linha;
                    });
                }

                // Ativa o contador de TEF
                atualizarTEFs();
            })
            .catch(error => {
                console.error('Erro:', error);
                alert("Erro ao tentar carregar tarefas.");
            });
    }


    document.addEventListener("DOMContentLoaded", () => {
        exibirManutencoes();
        exibirTarefas();
        atualizarTEFs();
        setInterval(verificarTEFZerado, 1000); // checar a cada segundo

    });




















document.addEventListener("DOMContentLoaded", () => {
    exibirTarefas();
});



function formatarDataBR(dataISO) {
    if (!dataISO) return "";
    const [ano, mes, dia] = dataISO.split("-");
    return `${dia}-${mes}-${ano}`;
}

function mostrarHistorico(id, tipo) {
    fetch(`php/get_historico.php?tarefa_id=${id}`)

        .then(r => r.json())
        .then(historico => {
            const titulo = document.getElementById("tituloHistorico");
            const lista = document.getElementById("listaHistorico");
            titulo.innerHTML = `<i class="fas fa-history"></i> Histórico de: <strong>${tipo}</strong>`;

            if (!historico.length) {
                lista.innerHTML = "<p>Nenhum histórico encontrado.</p>";
            } else {
                lista.innerHTML = historico.map(h => `
                    <div class="timeline-item ${h.status.toLowerCase() === 'sim' ? 'sim' : 'nao'}">
                        <span><strong>${h.data_hora}</strong> - ${h.status}</span>
                    </div>
                `).join("");
            }
            document.getElementById("modalHistorico").style.display = "block";
        })
        .catch(err => {
            console.error("Erro ao carregar histórico:", err);
            mostrarMensagem("Erro ao buscar histórico", "error");
        });
}

function mudarTarefaStatus(id, statusAtual) {
    if (!confirm("Tem certeza que deseja mover esta tarefa?")) return;

    const novoStatus = statusAtual === "andamento" ? "finalizada" : "andamento";
    const linha = document.getElementById(`tarefa-${id}`);

    fetch('/php/atualizar_tarefa_status.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, novoStatus })
    })
    .then(r => r.json())
    .then(data => {
        if (data.sucesso) {
            exibirTarefas();
            mostrarMensagem("Tarefa movida com sucesso!", "success");
        } else {
            mostrarMensagem("Erro ao mudar tarefa", "error");
        }
    })
    .catch(err => console.error("Erro ao mudar status:", err));
}

function excluirTarefa(id, linha) {
    if (!confirm("Tem certeza que deseja excluir esta tarefa?")) return;

    fetch('/php/excluir_tarefa.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id })
    })
    .then(r => r.json())
    .then(data => {
        if (data.sucesso) {
            mostrarMensagem("Tarefa excluída com sucesso!", "success");
            exibirTarefas();
        } else {
            mostrarMensagem("Erro ao excluir tarefa", "error");
        }
    })
    .catch(err => {
        console.error("Erro ao excluir tarefa:", err);
        mostrarMensagem("Erro inesperado", "error");
    });
}

function fecharModalHistorico() {
    document.getElementById("modalHistorico").style.display = "none";
}


