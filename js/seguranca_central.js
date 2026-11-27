const locaisSensoresCentral = {
    "Térreo": [
        ["recepcao", "Recepção"], ["back", "Back Office"], ["oficio_0", "Ofício Housekeeping"],
        ["servidores", "Servidores"], ["waiting_room", "Waiting Room"], ["escritorio", "Escritório gerência"],
        ["casas_banho", "C/B clientes"], ["bastidor_malagata", "Bastidor da Malagata"], ["malagata", "Malagata"]
    ],
    "1º Andar": [
        ["101", "101"], ["102", "102"], ["103", "103"], ["104", "104"], ["105", "105"],
        ["113", "113 - Gat 2"], ["114", "114 - Gat 2"], ["115", "115 - Gat 2"], ["116", "116 - Gat 2"], ["117", "117 - Gat 2"],
        ["pequeno_almoco", "Área de Pequeno Almoço"], ["oficio_1", "Ofício Housekeeping"], ["room_room", "Room Room"],
        ["terracogat1", "Terraço"], ["terracogat2", "Terraço - Gat 2"]
    ],
    "2º Andar": [
        ["201", "201"], ["202", "202"], ["203", "203"], ["204", "204"], ["205", "205"], ["206", "206"], ["207", "207"], ["208", "208"],
        ["ce2", "Corredor Esq. 2º andar"], ["cc2", "Elevador 2º andar"], ["cd2", "Corredor Dir. 2º andar"],
        ["209", "209"], ["210", "210"], ["211", "211"], ["212", "212"], ["213", "213 - Gat 2"], ["214", "214 - Gat 2"],
        ["215", "215 - Gat 2"], ["216", "216 - Gat 2"], ["217", "217 - Gat 2"], ["vestiario_feminino", "Vestiário feminino"],
        ["vestiario_masculino", "Vestiário masculino"], ["refeitorio", "Refeitório - Gat 2"]
    ],
    "3º Andar": [
        ["301", "301"], ["302", "302"], ["303", "303"], ["304", "304"], ["305", "305"], ["306", "306"], ["307", "307"], ["308", "308"],
        ["ce3", "Corredor Esq. 3º andar"], ["cc3", "Elevador 3º andar"], ["cd3", "Corredor Dir. 3º andar"],
        ["309", "309"], ["310", "310"], ["311", "311"], ["312", "312"], ["oficio_3", "Ofício Housekeeping"], ["area_tecnica_gat2", "Área Técnica - Gat 2"]
    ],
    "4º Andar": [
        ["401", "401"], ["402", "402"], ["403", "403"], ["404", "404"], ["405", "405"], ["406", "406"], ["407", "407"], ["408", "408"],
        ["ce4", "Corredor Esq. 4º andar"], ["cc4", "Elevador 4º andar"], ["cd4", "Corredor Dir. 4º andar"],
        ["409", "409"], ["410", "410"], ["411", "411"], ["412", "412"], ["oficio_manutencao", "Ofício Manutenção"], ["oficio_4", "Ofício Housekeeping"]
    ],
    "5º Andar": [
        ["501", "501"], ["502", "502"], ["503", "503"], ["504", "504"], ["505", "505"], ["506", "506"], ["507", "507"], ["508", "508"],
        ["ce5", "Corredor Esq. 5º andar"], ["cc5", "Elevador 5º andar"], ["cd5", "Corredor Dir. 5º andar"],
        ["509", "509"], ["510", "510"], ["511", "511"], ["512", "512"], ["lavanderia", "Lavanderia"], ["oficio_chefia", "Ofício Housekeeping chefia"]
    ],
    "6º Andar": [
        ["601", "601"], ["602", "602"], ["603", "603"], ["604", "604"], ["ce6", "Corredor Esq. 6º andar"],
        ["cc6", "Elevador 6º andar"], ["cd6", "Corredor Dir. 6º andar"], ["605", "605"], ["606", "606"], ["607", "607"], ["608", "608"],
        ["area_tecnica", "Área Técnica"], ["oficio_6", "Ofício Housekeeping"]
    ]
};

let tabelaHistoricoSensoresCentral = null;
let tabelaHistoricoBotoeirasCentral = null;
let tabelaManutencoesSegurancaCentral = null;
let tabelaAlarmesCentral = null;
let imagensManutencoesSegurancaCentral = [];

function escaparHTMLSensoresCentral(valor) {
    return String(valor ?? "").replace(/[&<>"']/g, caractere => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
    })[caractere]);
}


// =====================================================
// 1ª ABA — SENSORES
// =====================================================

function abrirModalInspecaoSensoresCentral() {
    if (document.getElementById("modalInspecaoSensoresCentral")) return;

    const hoje = new Date();
    const dataHoje = [hoje.getFullYear(), String(hoje.getMonth() + 1).padStart(2, "0"), String(hoje.getDate()).padStart(2, "0")].join("-");
    const modal = document.createElement("div");
    modal.id = "modalInspecaoSensoresCentral";
    modal.className = "modal-gatman hvac-modal-gatman";
    modal.innerHTML = `
        <section class="modal-gatman-conteudo hvac-modal-conteudo" role="dialog" aria-modal="true" aria-labelledby="tituloModalSensoresCentral">
            <header class="modal-gatman-header">
                <h3 id="tituloModalSensoresCentral">Nova inspeção de sensores</h3>
                <button type="button" class="modal-gatman-fechar" aria-label="Fechar modal" title="Fechar">×</button>
            </header>
            <div class="modal-gatman-body">
                <p class="hvac-modal-instrucao">Selecione o resultado da inspeção de cada local.</p>
                <div class="hvac-modal-campos">
                    <label>Data da inspeção<input id="dataSensoresCentral" type="date" value="${dataHoje}"></label>
                    <label>Observações<textarea id="obsSensoresCentral" rows="2" placeholder="Observações da inspeção"></textarea></label>
                </div>
                <p class="hvac-modal-legenda"><span class="hvac-legenda-feito">Feito</span><span class="hvac-legenda-dnd">DND</span><span>Toque/clique para alternar: sem seleção → Feito → DND → sem seleção.</span></p>
                <div class="hvac-locais-lista">
                    ${Object.entries(locaisSensoresCentral).map(([andar, itens]) => `
                        <section class="hvac-andar"><h4>${escaparHTMLSensoresCentral(andar)}</h4><div class="hvac-locais-grid">
                            ${itens.map(([, nome]) => `<button type="button" class="hvac-local-btn" data-nome="${escaparHTMLSensoresCentral(nome)}" data-status="" aria-pressed="false">${escaparHTMLSensoresCentral(nome)}</button>`).join("")}
                        </div></section>
                    `).join("")}
                </div>
                <div class="botoes-form hvac-modal-footer">
                    <button type="button" class="salvar-btn" data-acao="cancelar">❌ Cancelar</button>
                    <button type="button" class="salvar-btn" id="btnSalvarSensoresCentral" data-acao="salvar">💾 Salvar inspeção</button>
                </div>
            </div>
        </section>`;

    document.body.appendChild(modal);
    const fechar = () => modal.remove();
    const fecharComEsc = evento => { if (evento.key === "Escape") fechar(); };
    const removerModal = modal.remove.bind(modal);
    modal.remove = () => {
        document.removeEventListener("keydown", fecharComEsc);
        removerModal();
    };
    document.addEventListener("keydown", fecharComEsc);
    modal.querySelector(".modal-gatman-fechar").addEventListener("click", fechar);
    modal.querySelector('[data-acao="cancelar"]').addEventListener("click", fechar);
    modal.addEventListener("click", evento => { if (evento.target === modal) fechar(); });
    modal.querySelectorAll(".hvac-local-btn").forEach(botao => {
        botao.addEventListener("click", () => {
            const proximo = { "": "feito", feito: "dnd", dnd: "" }[botao.dataset.status];
            botao.dataset.status = proximo;
            botao.classList.toggle("feito", proximo === "feito");
            botao.classList.toggle("dnd", proximo === "dnd");
            botao.setAttribute("aria-pressed", String(Boolean(proximo)));
        });
    });
    modal.querySelector("#btnSalvarSensoresCentral").addEventListener("click", salvarInspecaoSensoresCentral);
    modal.querySelector("#dataSensoresCentral").focus();
}

async function salvarInspecaoSensoresCentral() {
    const modal = document.getElementById("modalInspecaoSensoresCentral");
    if (!modal) return;

    const locais = [...modal.querySelectorAll(".hvac-local-btn[data-status]")]
        .filter(botao => botao.dataset.status)
        .map(botao => ({ nome: botao.dataset.nome, status: botao.dataset.status === "dnd" ? "DND" : "Feito" }));

    if (!locais.length) {
        mostrarMensagem("Nenhum local selecionado.", "error");
        return;
    }

    const botao = modal.querySelector("#btnSalvarSensoresCentral");
    botao.disabled = true;
    botao.textContent = "Salvando...";
    try {
        const resposta = await fetch("php/salvar_inspecao_sensores.php", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                data: modal.querySelector("#dataSensoresCentral").value || null,
                observacoes: modal.querySelector("#obsSensoresCentral").value,
                locais
            })
        });
        const resultado = await resposta.json();
        if (!resposta.ok || !resultado.success) {
            throw new Error(resultado.message || "Erro ao salvar a inspeção de sensores.");
        }
        modal.remove();
        mostrarMensagem("Inspeção de sensores salva!", "success");
        await carregarHistoricoSensores();
    } catch (erro) {
        console.error("Erro ao salvar inspeção dos sensores:", erro);
        mostrarMensagem(erro.message || "Erro ao salvar inspeção.", "error");
        botao.disabled = false;
        botao.textContent = "💾 Salvar inspeção";
    }
}

async function carregarHistoricoSensores() {
    const container = document.getElementById("conteudoHistoricoSensores");
    if (!container) return;

    if (tabelaHistoricoSensoresCentral) {
        tabelaHistoricoSensoresCentral.destroy();
        tabelaHistoricoSensoresCentral = null;
    }
    container.innerHTML = "Carregando histórico...";

    try {
        const resposta = await fetch("php/historico_sensores.php?formato=json");
        if (!resposta.ok) throw new Error("Não foi possível carregar o histórico de sensores.");
        const resultado = await resposta.json();
        if (!resultado.success) throw new Error(resultado.message || "Erro ao carregar histórico.");

        const registros = resultado.dados || [];
        const meses = [...new Set(registros
            .map(registro => String(registro.data || "").slice(0, 7))
            .filter(mes => /^\d{4}-\d{2}$/.test(mes)))].sort().reverse();
        const mapa = new Map();

        registros.forEach(registro => {
            const mes = String(registro.data || "").slice(0, 7);
            if (!mes) return;
            if (!mapa.has(registro.local)) mapa.set(registro.local, new Map());
            mapa.get(registro.local).set(mes, registro);
        });

        const locais = [...new Set([
            ...Object.values(locaisSensoresCentral).flatMap(grupo => grupo.map(([, nome]) => nome)),
            ...mapa.keys()
        ])].sort((a, b) => a.localeCompare(b, "pt-BR", { numeric: true }));

        const mesesNome = ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun", "Jul", "Ago", "Set", "Out", "Nov", "Dez"];
        const cabecalhoMes = mes => {
            const [ano, numero] = mes.split("-");
            return `${mesesNome[Number(numero) - 1]}/${ano}`;
        };
        const formatarDataCurta = data => {
            const [ano, mes, dia] = String(data || "").slice(0, 10).split("-");
            return ano && mes && dia ? `${dia}/${mes}/${ano.slice(-2)}` : "—";
        };

        const colunas = meses.map(mes => `
            <th data-mes="${mes}" data-filtro-data="${mes}-01">${cabecalhoMes(mes)}</th>
        `).join("");
        const linhas = locais.map(local => {
            const celulas = meses.map(mes => {
                const registro = mapa.get(local)?.get(mes);
                if (!registro) return "<td>—</td>";

                const titulo = escaparHTMLSensoresCentral(
                    `${registro.usuario_nome || ""} - ${registro.obs || ""}`
                );
                if (String(registro.status || "").toLowerCase() === "dnd") {
                    return `<td><span class="hvac-status-dnd" title="${titulo}">DND</span></td>`;
                }
                return `<td><span title="${titulo}">${formatarDataCurta(registro.data)}</span></td>`;
            }).join("");
            return `<tr><td>${escaparHTMLSensoresCentral(local)}</td>${celulas}</tr>`;
        }).join("");

        container.innerHTML = `
            <div class="card-conteudo">
                <div class="barra-tabela">
                    <div class="busca-tabela">
                        <i class="fa-solid fa-magnifying-glass"></i>
                        <input type="search" id="buscaHistoricoSensores" placeholder="Pesquisar..." aria-label="Pesquisar inspeções de sensores">
                    </div>
                    <div class="acoes-tabela" id="acoesHistoricoSensores"></div>
                </div>
                <div id="filtrosSensoresGatman" class="filtros-gatman"></div>
                <div id="barraColunaSensores" class="barra-contextual barra-contextual-coluna" aria-live="polite">
                    <div class="barra-contextual-info"><span id="contadorColunaSensores">Nenhuma coluna selecionada</span></div>
                    <div class="barra-contextual-acoes">
                        ${nivelAcesso === "admin" ? '<button type="button" id="btnExcluirColunaSensores" class="btn-contextual btn-contextual-excluir">🗑 Excluir mês</button>' : ""}
                        <button type="button" id="btnFecharColunaSensores" class="btn-contextual-fechar" aria-label="Cancelar seleção">×</button>
                    </div>
                </div>
                <div class="tabela-container">
                    <table id="tabelaHistoricoSensoresCentral" class="tabela-gatman" data-titulo="Inspeções de sensores">
                        <thead><tr><th>Local</th>${colunas}</tr></thead>
                        <tbody>${linhas}</tbody>
                    </table>
                </div>
            </div>`;

        inicializarSelecaoColunaSensores(meses);

        tabelaHistoricoSensoresCentral = new DataTable("#tabelaHistoricoSensoresCentral", {
            layout: { topStart: null, topEnd: null, bottomStart: "info", bottomEnd: "paging" },
            buttons: [
                {
                    text: `<span class="icone-botao"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M7 12h10m-7 5h4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></span>`,
                    className: "btn-filtros-datatables",
                    attr: { title: "Filtrar por ano ou mês" },
                    action: () => filtrosGatman.alternar()
                },
                {
                    extend: "print",
                    title: "Inspeções de sensores",
                    text: `<span class="icone-botao"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9V3h12v6M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5h-2M6 14h12v7H6z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg></span>`,
                    attr: { title: "Imprimir registros" },
                    exportOptions: { columns: ":visible", modifier: { search: "applied" } },
                    customize: win => {
                        const doc = win.document;
                        const style = doc.createElement("style");
                        style.textContent = `
                            @page { size: A4 portrait; margin: 8mm 6mm; }
                            body { font-family: Arial, sans-serif; font-size: 7px; color: #222; margin: 0; }
                            .cabecalho-gatman { width: 100%; margin-bottom: 12px; }
                            .cabecalho-topo { display: flex; align-items: center; gap: 12px; padding-bottom: 8px; }
                            .logo-gatman img { width: 48px; height: 48px; object-fit: contain; background: #000; border-radius: 50%; }
                            .identificacao h1 { font-size: 18px; margin: 0 0 3px; text-align: left; }
                            .identificacao h2 { font-size: 12px; margin: 0 0 3px; }
                            .identificacao p { font-size: 9px; margin: 0; color: #555; }
                            .cabecalho-info { display: flex; justify-content: space-between; font-size: 8px; color: #555; padding: 5px 0; border-top: 1px solid #999; border-bottom: 2px solid #222; }
                            table { width: 100% !important; border-collapse: collapse !important; table-layout: fixed !important; }
                            thead { display: table-header-group; }
                            th, td { border: 1px solid #888 !important; padding: 3px !important; font-size: 6px !important; white-space: normal !important; overflow-wrap: anywhere !important; vertical-align: middle !important; -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
                            th { background: #e8f2ec !important; color: #111 !important; }
                        `;
                        doc.head.appendChild(style);
                        const tituloPadrao = doc.querySelector("h1");
                        if (tituloPadrao) tituloPadrao.remove();

                        const cabecalho = doc.createElement("div");
                        cabecalho.className = "cabecalho-gatman";
                        cabecalho.innerHTML = `
                            <div class="cabecalho-topo">
                                <div class="logo-gatman"><img src="${new URL("favicon.png", window.location.href).href}" alt="Logo do GatMan"></div>
                                <div class="identificacao">
                                    <h1>GatMan</h1>
                                    <h2>Inspeções de sensores</h2>
                                    <p>GAT Rossio · Manutenção</p>
                                </div>
                            </div>
                            <div class="cabecalho-info">
                                <span>Gerado em: ${new Date().toLocaleString("pt-PT")}</span>
                                <span>Documento interno</span>
                            </div>`;
                        const tabela = doc.querySelector("table");
                        if (tabela) tabela.parentNode.insertBefore(cabecalho, tabela);
                    }
                },
                {
                    extend: "excel",
                    title: tituloExcelGatman("Inspeções de sensores"),
                    text: `<span class="icone-botao"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M3 9h18M3 15h18M9 3v18" fill="none" stroke="currentColor" stroke-width="1.5"/></svg></span>`,
                    attr: { title: "Exportar registros para Excel" },
                    exportOptions: { columns: ":visible", modifier: { search: "applied" } },
                    customize: personalizarPlanilhaGatman
                }
            ]
        });

        tabelaHistoricoSensoresCentral.buttons().container().appendTo("#acoesHistoricoSensores");
        document.getElementById("buscaHistoricoSensores").oninput = evento => {
            tabelaHistoricoSensoresCentral.search(evento.target.value).draw();
        };

        filtrosGatman.iniciar({
            container: "#filtrosSensoresGatman",
            tabela: tabelaHistoricoSensoresCentral,
            modo: "colunas",
            filtros: [{ tipo: "ano" }, { tipo: "mes" }]
        });

        requestAnimationFrame(() => tabelaHistoricoSensoresCentral.columns.adjust().draw(false));
    } catch (erro) {
        console.error("Erro ao carregar histórico dos sensores:", erro);
        container.innerHTML = `<p class="mensagem-erro">${escaparHTMLSensoresCentral(erro.message || "Erro ao carregar histórico.")}</p>`;
    }
}

function inicializarSelecaoColunaSensores(meses) {
    const tabela = document.getElementById("tabelaHistoricoSensoresCentral");
    const barra = document.getElementById("barraColunaSensores");
    if (!tabela || !barra) return;
    let mesAtivo = null;
    const limpar = () => {
        tabela.querySelectorAll(".coluna-gatman-selecionada").forEach(el => el.classList.remove("coluna-gatman-selecionada"));
        barra.classList.remove("visivel");
        mesAtivo = null;
    };
    tabela.querySelector("thead").addEventListener("click", evento => {
        const th = evento.target.closest("th[data-mes]");
        if (!th) return;
        evento.preventDefault(); evento.stopPropagation();
        const indice = [...th.parentElement.children].indexOf(th);
        if (mesAtivo === th.dataset.mes) { limpar(); return; }
        limpar(); mesAtivo = th.dataset.mes;
        tabela.querySelectorAll("tr").forEach(linha => linha.children[indice]?.classList.add("coluna-gatman-selecionada"));
        document.getElementById("contadorColunaSensores").textContent = `Mês ${th.textContent.trim()} selecionado`;
        barra.classList.add("visivel");
    });
    document.getElementById("btnFecharColunaSensores")?.addEventListener("click", limpar);
    document.getElementById("btnExcluirColunaSensores")?.addEventListener("click", async () => {
        if (!mesAtivo || !confirm(`Excluir todos os registros de sensores de ${mesAtivo}? Esta ação não pode ser desfeita.`)) return;
        try {
            const resposta = await fetch("php/excluir_coluna_sensores.php", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ mes: mesAtivo }) });
            const resultado = await resposta.json();
            if (!resposta.ok || !resultado.success) throw new Error(resultado.message || "Não foi possível excluir o mês.");
            mostrarMensagem("Registros do mês excluídos.", "success");
            await carregarHistoricoSensores();
        } catch (erro) { mostrarMensagem(erro.message, "error"); }
    });
}


// =====================================================
// 2ª ABA — INSPEÇÕES DE BOTOEIRAS
// =====================================================

const locaisBotoeirasCentral = [
    { edificio: "GAT 1", andar: "Térreo", locais: ["Saída Back Office", "Entrada Hotel", "Waiting Room", "WCs", "Malagata"] },
    { edificio: "GAT 1", andar: "1º Andar", locais: ["103", "Elevador", "Escada Emergência"] },
    ...[2, 3, 4, 5, 6].map(andar => ({ edificio: "GAT 1", andar: `${andar}º Andar`, locais: ["Lado esquerdo", "Elevador", "Escada Emergência"] })),
    { edificio: "GAT 2", andar: "Térreo", locais: ["Saída Emergência"] },
    { edificio: "GAT 2", andar: "1º Andar", locais: ["Corredor Terraço", "Elevador"] },
    { edificio: "GAT 2", andar: "2º Andar", locais: ["Elevador"] }
];

function abrirModalInspecaoBotoeiras() {
    if (document.getElementById("modalInspecaoBotoeirasCentral")) return;
    const hoje = new Date();
    const dataHoje = [hoje.getFullYear(), String(hoje.getMonth() + 1).padStart(2, "0"), String(hoje.getDate()).padStart(2, "0")].join("-");
    const modal = document.createElement("div");
    modal.id = "modalInspecaoBotoeirasCentral";
    modal.className = "modal-gatman hvac-modal-gatman";
    modal.innerHTML = `
        <section class="modal-gatman-conteudo hvac-modal-conteudo" role="dialog" aria-modal="true" aria-labelledby="tituloModalBotoeirasCentral">
            <header class="modal-gatman-header"><h3 id="tituloModalBotoeirasCentral">Nova inspeção de botoeiras</h3><button type="button" class="modal-gatman-fechar" aria-label="Fechar modal" title="Fechar">×</button></header>
            <div class="modal-gatman-body">
                <p class="hvac-modal-instrucao">Selecione as botoeiras verificadas.</p>
                <div class="hvac-modal-campos">
                    <label>Data da inspeção<input id="dataBotoeirasCentral" type="date" value="${dataHoje}"></label>
                    <label>Observações<textarea id="obsBotoeirasCentral" rows="2" placeholder="Observações da inspeção"></textarea></label>
                </div>
                <p class="hvac-modal-legenda"><span class="hvac-legenda-feito">Feito</span><span>Toque/clique para marcar ou desmarcar cada botoeira.</span></p>
                <button type="button" id="btnSelecionarTodasBotoeiras" class="botoeiras-selecionar-todas">Selecionar todas</button>
                <div class="hvac-locais-lista">
                    ${locaisBotoeirasCentral.map(grupo => `
                        <section class="hvac-andar botoeiras-grupo"><h4>${escaparHTMLSensoresCentral(grupo.edificio)} · ${escaparHTMLSensoresCentral(grupo.andar)}</h4><div class="hvac-locais-grid">
                            ${grupo.locais.map(local => `<button type="button" class="hvac-local-btn" data-edificio="${escaparHTMLSensoresCentral(grupo.edificio)}" data-andar="${escaparHTMLSensoresCentral(grupo.andar)}" data-local="${escaparHTMLSensoresCentral(local)}" data-status="" aria-pressed="false">${escaparHTMLSensoresCentral(local)}</button>`).join("")}
                        </div></section>
                    `).join("")}
                </div>
                <div class="botoes-form hvac-modal-footer"><button type="button" class="salvar-btn" data-acao="cancelar">❌ Cancelar</button><button type="button" class="salvar-btn" id="btnSalvarBotoeirasCentral" data-acao="salvar">💾 Salvar inspeção</button></div>
            </div>
        </section>`;
    document.body.appendChild(modal);
    const fechar = () => modal.remove();
    const fecharComEsc = evento => { if (evento.key === "Escape") fechar(); };
    const removerModal = modal.remove.bind(modal);
    modal.remove = () => { document.removeEventListener("keydown", fecharComEsc); removerModal(); };
    document.addEventListener("keydown", fecharComEsc);
    modal.querySelector(".modal-gatman-fechar").addEventListener("click", fechar);
    modal.querySelector('[data-acao="cancelar"]').addEventListener("click", fechar);
    modal.addEventListener("click", evento => { if (evento.target === modal) fechar(); });
    const botoesLocais = [...modal.querySelectorAll(".hvac-local-btn[data-status]")];
    const atualizarBotaoSelecionarTodas = () => {
        const todasSelecionadas = botoesLocais.length > 0 && botoesLocais.every(item => item.dataset.status === "feito");
        const seletor = modal.querySelector("#btnSelecionarTodasBotoeiras");
        seletor.textContent = todasSelecionadas ? "Desmarcar todas" : "Selecionar todas";
        seletor.setAttribute("aria-pressed", String(todasSelecionadas));
    };
    botoesLocais.forEach(botao => botao.addEventListener("click", () => {
        const proximo = botao.dataset.status === "feito" ? "" : "feito";
        botao.dataset.status = proximo;
        botao.classList.toggle("feito", proximo === "feito");
        botao.setAttribute("aria-pressed", String(Boolean(proximo)));
        atualizarBotaoSelecionarTodas();
    }));
    modal.querySelector("#btnSelecionarTodasBotoeiras").addEventListener("click", evento => {
        const marcar = evento.currentTarget.getAttribute("aria-pressed") !== "true";
        botoesLocais.forEach(item => { item.dataset.status = marcar ? "feito" : ""; item.classList.toggle("feito", marcar); item.setAttribute("aria-pressed", String(marcar)); });
        atualizarBotaoSelecionarTodas();
    });
    modal.querySelector("#btnSalvarBotoeirasCentral").addEventListener("click", salvarInspecaoBotoeirasCentral);
    modal.querySelector("#dataBotoeirasCentral").focus();
}

async function salvarInspecaoBotoeirasCentral() {
    const modal = document.getElementById("modalInspecaoBotoeirasCentral");
    if (!modal) return;
    const locais = [...modal.querySelectorAll(".hvac-local-btn[data-status]")].filter(botao => botao.dataset.status).map(botao => ({
        edificio: botao.dataset.edificio, andar: botao.dataset.andar, local: botao.dataset.local, status: "Feito"
    }));
    if (!locais.length) { mostrarMensagem("Nenhuma botoeira foi selecionada.", "error"); return; }
    const botao = modal.querySelector("#btnSalvarBotoeirasCentral");
    botao.disabled = true; botao.textContent = "Salvando...";
    try {
        const resposta = await fetch("php/botoeiras.php", {
            method: "POST", credentials: "same-origin", headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ data: modal.querySelector("#dataBotoeirasCentral").value || null, observacoes: modal.querySelector("#obsBotoeirasCentral").value, locais })
        });
        const resultado = await resposta.json();
        if (!resposta.ok || !resultado.success) throw new Error(resultado.message || "Não foi possível salvar a inspeção de botoeiras.");
        modal.remove(); mostrarMensagem("Inspeção de botoeiras salva!", "success"); await carregarHistoricoBotoeirasCentral();
    } catch (erro) {
        console.error("Erro ao salvar inspeção de botoeiras:", erro); mostrarMensagem(erro.message || "Erro ao salvar inspeção.", "error");
        botao.disabled = false; botao.textContent = "💾 Salvar inspeção";
    }
}

async function carregarHistoricoBotoeirasCentral() {
    const container = document.getElementById("conteudoHistoricoBotoeiras");
    if (!container) return;
    if (tabelaHistoricoBotoeirasCentral) { tabelaHistoricoBotoeirasCentral.destroy(); tabelaHistoricoBotoeirasCentral = null; }
    container.innerHTML = "Carregando histórico de botoeiras...";
    try {
        const resposta = await fetch("php/botoeiras.php", { credentials: "same-origin" });
        const resultado = await resposta.json();
        if (!resposta.ok || !resultado.success) throw new Error(resultado.message || "Não foi possível carregar o histórico de botoeiras.");
        const registos = resultado.dados || [];
        const meses = [...new Set(registos.map(r => String(r.data || "").slice(0, 7)).filter(m => /^\d{4}-\d{2}$/.test(m)))].sort();
        const mapa = new Map(registos.map(r => [`${r.edificio}|${r.andar}|${r.local}|${String(r.data || "").slice(0, 7)}`, r]));
        const mesesNome = ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun", "Jul", "Ago", "Set", "Out", "Nov", "Dez"];
        const cabecalhoMes = mes => { const [ano, numero] = mes.split("-"); return `${mesesNome[Number(numero) - 1]}/${ano}`; };
        const colunasMes = meses.map(mes => `<th data-mes="${mes}" data-filtro-data="${mes}-01">${cabecalhoMes(mes)}</th>`).join("");
        const linhas = locaisBotoeirasCentral.flatMap(grupo => grupo.locais.map(local => {
            const celulas = meses.map(mes => {
                const r = mapa.get(`${grupo.edificio}|${grupo.andar}|${local}|${mes}`);
                if (!r) return "<td>—</td>";
                const titulo = escaparHTMLSensoresCentral(`${r.usuario_nome || ""} · ${r.obs || ""}`);
                const data = String(r.data || "").slice(0, 10).split("-").reverse().join("/");
                return `<td><span title="${titulo}">${escaparHTMLSensoresCentral(data)}</span></td>`;
            }).join("");
            return `<tr><td>${escaparHTMLSensoresCentral(grupo.edificio)}</td><td>${escaparHTMLSensoresCentral(grupo.andar)}</td><td>${escaparHTMLSensoresCentral(local)}</td>${celulas}</tr>`;
        })).join("");
        const seletor = document.getElementById("seletorBotoeiras");
        if (seletor) seletor.innerHTML = `<div class="botoeiras-resumo"><strong>Mapa de inspeção</strong><span>GAT 1: Térreo e 1º ao 6º andar · GAT 2: Térreo ao 2º andar</span></div>`;
        container.innerHTML = `<div class="card-conteudo">
            <div class="historico-filtro-header"><h3>Histórico de inspeções de botoeiras</h3><p>Cada registo apresenta a data em que a botoeira foi verificada.</p></div>
            <div class="barra-tabela"><div class="busca-tabela"><i class="fa-solid fa-magnifying-glass"></i><input type="search" id="buscaHistoricoBotoeiras" placeholder="Pesquisar..." aria-label="Pesquisar inspeções de botoeiras"></div><div class="acoes-tabela" id="acoesHistoricoBotoeiras"></div></div>
            <div id="filtrosHistoricoBotoeiras" class="filtros-gatman"></div>
            <div id="barraColunaBotoeiras" class="barra-contextual barra-contextual-coluna" aria-live="polite"><div class="barra-contextual-info"><span id="contadorColunaBotoeiras">Nenhuma coluna selecionada</span></div><div class="barra-contextual-acoes">${nivelAcesso === "admin" ? '<button type="button" id="btnExcluirColunaBotoeiras" class="btn-contextual btn-contextual-excluir">🗑 Excluir mês</button>' : ""}<button type="button" id="btnFecharColunaBotoeiras" class="btn-contextual-fechar" aria-label="Cancelar seleção">×</button></div></div>
            <div class="tabela-container"><table id="tabelaHistoricoBotoeirasCentral" class="tabela-gatman" data-titulo="Inspeções de botoeiras"><thead><tr><th>Edifício</th><th>Andar</th><th>Local</th>${colunasMes}</tr></thead><tbody>${linhas}</tbody></table></div>
        </div>`;
        inicializarSelecaoColunaBotoeiras(meses);
        tabelaHistoricoBotoeirasCentral = tabelaGatman.iniciar({
            tabela: "#tabelaHistoricoBotoeirasCentral", barraBotoes: "#acoesHistoricoBotoeiras", busca: "#buscaHistoricoBotoeiras",
            titulo: "Inspeções de botoeiras", orientacao: "landscape",
            filtros: { container: "#filtrosHistoricoBotoeiras", colunas: { edificio: 0, andar: 1, local: 2, mes: 3, ano: 3 } }
        });
        requestAnimationFrame(() => tabelaHistoricoBotoeirasCentral?.columns.adjust().draw(false));
    } catch (erro) {
        console.error("Erro ao carregar o histórico de botoeiras:", erro);
        container.innerHTML = `<p class="mensagem-erro">${escaparHTMLSensoresCentral(erro.message || "Erro ao carregar o histórico de botoeiras.")}</p>`;
    }
}

function inicializarSelecaoColunaBotoeiras() {
    const tabela = document.getElementById("tabelaHistoricoBotoeirasCentral");
    const barra = document.getElementById("barraColunaBotoeiras");
    if (!tabela || !barra) return;
    let mesAtivo = null;
    const limpar = () => { tabela.querySelectorAll(".coluna-gatman-selecionada").forEach(el => el.classList.remove("coluna-gatman-selecionada")); barra.classList.remove("visivel"); mesAtivo = null; };
    tabela.querySelector("thead").addEventListener("click", evento => {
        const th = evento.target.closest("th[data-mes]"); if (!th) return;
        evento.preventDefault(); evento.stopPropagation();
        const indice = [...th.parentElement.children].indexOf(th);
        if (mesAtivo === th.dataset.mes) { limpar(); return; }
        limpar(); mesAtivo = th.dataset.mes;
        tabela.querySelectorAll("tr").forEach(linha => linha.children[indice]?.classList.add("coluna-gatman-selecionada"));
        document.getElementById("contadorColunaBotoeiras").textContent = `Mês ${th.textContent.trim()} selecionado`;
        barra.classList.add("visivel");
    });
    document.getElementById("btnFecharColunaBotoeiras")?.addEventListener("click", limpar);
    document.getElementById("btnExcluirColunaBotoeiras")?.addEventListener("click", async () => {
        if (!mesAtivo || !confirm(`Excluir todos os registos de botoeiras de ${mesAtivo}? Esta ação não pode ser desfeita.`)) return;
        try {
            const resposta = await fetch("php/botoeiras.php", { method: "POST", credentials: "same-origin", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ acao: "excluir_mes", mes: mesAtivo }) });
            const resultado = await resposta.json();
            if (!resposta.ok || !resultado.success) throw new Error(resultado.message || "Não foi possível excluir o mês.");
            mostrarMensagem("Registos do mês excluídos.", "success"); await carregarHistoricoBotoeirasCentral();
        } catch (erro) { mostrarMensagem(erro.message || "Erro ao excluir registos.", "error"); }
    });
}

// =====================================================
// 3ª ABA — MANUTENÇÕES
// =====================================================

const configEdicaoManutencoesSegurancaCentral = {
    tabela: "#tabelaManutencoesSegurancaCentral",
    salvar: "php/editar_manutencao_central.php",
    colunas: {
        data: { tipo: "date" },
        local: { tipo: "texto" },
        manutencao: { tipo: "texto" },
        tecnico: { tipo: "texto" },
        obs: { tipo: "texto" }
    }
};

const configModalManutencaoSegurancaCentral = {
    titulo: "Nova manutenção da Central de incêndio",
    campos: [
        { id: "data", tipo: "date", nome: "data", label: "", required: true, value: new Date().toISOString().slice(0, 10) },
        { id: "local", tipo: "select", nome: "local", label: "", required: true, placeholder: "Selecione o local", opcoes: [...new Set(Object.values(locaisSensoresCentral).flatMap(grupo => grupo.map(([, nome]) => nome)))].sort((a, b) => a.localeCompare(b, "pt-BR", { numeric: true })) },
        { id: "manutencao", tipo: "textarea", nome: "manutencao", label: "", required: true, placeholder: "Descreva a manutenção realizada" },
        { id: "tecnico", tipo: "text", nome: "tecnico", label: "", required: true, placeholder: "Nome do técnico responsável" },
        { id: "obs", tipo: "textarea", nome: "obs", label: "", placeholder: "Observações" },
        { id: "fotoHVAC", tipo: "file", nome: "fotoHVAC", label: "Fotografias da manutenção", accept: "image/*" }
    ],
    salvar: async dados => {
        const resposta = await fetch("php/salvar_manutencao_central.php", { method: "POST", body: dados, credentials: "same-origin" });
        const resultado = await resposta.json();
        if (!resposta.ok || !resultado.success) throw new Error(resultado.message || "Erro ao salvar manutenção.");
        modalGatman.fechar();
        mostrarMensagem("Manutenção da Central salva!", "success");
        await carregarHistoricoManutencoesCentral();
    }
};

function abrirModalManutencaoSegurancaCentral() {
    modalGatman.abrir(configModalManutencaoSegurancaCentral);
}

async function carregarHistoricoManutencoesCentral() {
    const container = document.getElementById("conteudoHistoricoManutencoes");
    if (!container) return;
    container.innerHTML = "Carregando manutenções...";
    try {
        const resposta = await fetch("php/historico_manutencoes_central.php", { credentials: "same-origin" });
        const resultado = await resposta.json();
        if (!resposta.ok || !resultado.success) throw new Error(resultado.message || "Erro ao carregar manutenções.");
        const dados = (resultado.dados || []).map(item => ({
            ...item,
            data: String(item.data || "").slice(0, 10),
            manutencao: item.manutencao || "",
            tecnico: item.tecnico || "",
            usuario: item.usuario || "",
            obs: item.obs || "",
            imagem: item.imagem || ""
        }));
        imagensManutencoesSegurancaCentral = dados.filter(item => item.imagem);
        const linhas = dados.map(item => {
            const indice = imagensManutencoesSegurancaCentral.findIndex(imagem => String(imagem.id) === String(item.id));
            return `<tr data-id="${Number(item.id)}">
                <td class="editavel" data-coluna="data">${item.data ? escaparHTMLSensoresCentral(item.data.split("-").reverse().join("/")) : "—"}</td>
                <td class="editavel" data-coluna="local">${escaparHTMLSensoresCentral(item.local || "—")}</td>
                <td class="editavel" data-coluna="manutencao">${escaparHTMLSensoresCentral(item.manutencao || "—")}</td>
                <td class="editavel" data-coluna="tecnico">${escaparHTMLSensoresCentral(item.tecnico || "—")}</td>
                <td>${escaparHTMLSensoresCentral(item.usuario || "—")}</td>
                <td class="editavel" data-coluna="obs">${escaparHTMLSensoresCentral(item.obs || "—")}</td>
                <td class="coluna-anexo">${item.imagem
                    ? `<img src="${escaparHTMLSensoresCentral(item.imagem)}" class="thumb-img" alt="Anexo da manutenção" onclick="abrirGaleriaManutencoesSegurancaCentral(${indice})">`
                    : nivelAcesso === "admin" ? `<button type="button" class="btn-adicionar-foto" title="Adicionar foto" onclick="substituirFotoManutencaoSegurancaCentral(${Number(item.id)})"><i class="fa-solid fa-camera"></i></button>` : `<span class="sem-anexo">Sem anexo</span>`}</td>
            </tr>`;
        }).join("");
        container.innerHTML = `<div class="card-conteudo">
            <div class="barra-tabela"><div class="busca-tabela"><i class="fa-solid fa-magnifying-glass"></i><input type="search" id="buscaManutencoesSegurancaCentral" placeholder="Pesquisar..." aria-label="Pesquisar manutenções"></div><div class="acoes-tabela" id="acoesManutencoesSegurancaCentral"></div></div>
            <div id="filtrosManutencoesSegurancaCentral" class="filtros-gatman"></div>
            <div class="tabela-container"><table id="tabelaManutencoesSegurancaCentral" class="tabela-gatman" data-titulo="Manutenções da Central de incêndio">
                <thead><tr><th>Data</th><th>Local</th><th>Manutenção</th><th>Técnico</th><th>Usuário</th><th>Observações</th><th>Anexos</th></tr></thead><tbody>${linhas}</tbody>
            </table></div></div>`;
        tabelaManutencoesSegurancaCentral = tabelaGatman.iniciar({
            tabela: "#tabelaManutencoesSegurancaCentral", barraBotoes: "#acoesManutencoesSegurancaCentral", busca: "#buscaManutencoesSegurancaCentral",
            titulo: "Manutenções da Central de incêndio", orientacao: "portrait",
            filtros: { container: "#filtrosManutencoesSegurancaCentral", colunas: { periodo: 0, intervalo: 0, mes: 0, ano: 0, local: 1, usuario: 4, anexo: 6 } }
        });
        dataGrid.init(configEdicaoManutencoesSegurancaCentral);
        selecaoTabela.init({
            tabela: "#tabelaManutencoesSegurancaCentral", barraContextual: "#barraContextualManutencoesCentral",
            contador: "#contadorSelecionadosManutencoesCentral", botaoExcluir: "#btnExcluirSelecionadosManutencoesCentral", botaoFechar: "#btnFecharContextualManutencoesCentral",
            excluir: ids => excluirRegistros({ ids, url: "php/excluir_manutencoes_central.php", mensagem: "manutenções da Central", recarregar: carregarHistoricoManutencoesCentral })
        });
    } catch (erro) {
        console.error("Erro ao carregar manutenções da Central:", erro);
        container.innerHTML = `<p class="mensagem-erro">${escaparHTMLSensoresCentral(erro.message || "Erro ao carregar manutenções.")}</p>`;
    }
}

function substituirFotoManutencaoSegurancaCentral(id) {
    criarAcoesGaleriaGatman({ admin: nivelAcesso === "admin", prefixo: "central-incendio", substituir: "php/substituir_foto_manutencao_central.php", excluir: "php/excluir_foto_manutencao_central.php", atualizar: carregarHistoricoManutencoesCentral })
        .onSubstituir({ id, imagem: null });
}

function abrirGaleriaManutencoesSegurancaCentral(indice) {
    abrirGaleriaGatman(imagensManutencoesSegurancaCentral, indice, {
        admin: nivelAcesso === "admin",
        ...criarAcoesGaleriaGatman({ admin: nivelAcesso === "admin", prefixo: "central-incendio", substituir: "php/substituir_foto_manutencao_central.php", excluir: "php/excluir_foto_manutencao_central.php", atualizar: carregarHistoricoManutencoesCentral })
    });
}


// =====================================================
// 4ª ABA — CENTRAL
// =====================================================

const opcoesLocaisAlarmeCentral = [...new Map([
    ["gat1", "Gat 1 - Geral"], ["gat2", "Gat 2 - Geral"],
    ["corredores", "Corredores"], ["elevador", "Elevador"], ["escada", "Escada principal"],
    ["escada_emergencia", "Escada emergência"], ["elevador_gat2", "Elevador - Gat 2"],
    ["garagem", "Garagem - Malagata/Gat 2"], ["1andar", "1º andar"],
    ["terraco", "Terraço"], ["corredor_gat2", "Corredor - Gat 2"],
    ["terraco_gat2", "Terraço - Gat 2"], ["escada_emergencia_gat2", "Escada emergência Gat 2"],
    ["2andar", "2º andar"], ["3andar", "3º andar"], ["armazem", "Armazém"],
    ["4andar", "4º andar"], ["5andar", "5º andar"], ["6andar", "6º andar"],
    ...Object.values(locaisSensoresCentral).flatMap(grupo => grupo.map(([id, nome]) => [id, nome]))
]).entries()].map(([value, label]) => ({ value, label }));

const configEdicaoAlarmesCentral = {
    tabela: "#tabelaAlarmesCentral",
    salvar: "php/editar_alarmes_inline.php",
    colunas: {
        central: { tipo: "select", opcoes: ["Gat 1", "Gat 2"] },
        tipo: { tipo: "select", opcoes: ["Fogo", "Avaria"] },
        data: { tipo: "date" },
        local: { tipo: "select", opcoes: [...new Set(opcoesLocaisAlarmeCentral.map(opcao => opcao.label))] },
        medida: { tipo: "texto" },
        observacoes: { tipo: "texto" },
        usuario: { tipo: "texto" }
    }
};

const camposModalAlarmeCentral = [
    { id: "central", nome: "central", label: "", tipo: "select", required: true, placeholder: "Central", opcoes: [{ value: "gat1", label: "Gat 1" }, { value: "gat2", label: "Gat 2" }] },
    { id: "tipo", nome: "tipo", label: "", tipo: "select", required: true, placeholder: "Tipo de alarme", opcoes: [{ value: "avaria", label: "Avaria" }, { value: "fogo", label: "Fogo" }] },
    { id: "local", nome: "local", label: "", tipo: "select", required: true, placeholder: "Local", opcoes: opcoesLocaisAlarmeCentral },
    { id: "data", nome: "data", label: "", tipo: "date", required: true, value: new Date().toISOString().slice(0, 10), placeholder: "Data" },
    { id: "medida", nome: "medida", label: "", tipo: "text", required: true, placeholder: "Medida tomada" },
    { id: "observacoes", nome: "observacoes", label: "", tipo: "textarea", placeholder: "Observações" },
    { id: "usuario", nome: "usuario", label: "", tipo: "text", required: true, value: nomeUsuario || "", placeholder: "Feito por" }
];

function abrirModalAlarmeCentral(registro = null) {
    const campos = camposModalAlarmeCentral.map(campo => ({
        ...campo,
        value: registro ? (registro[campo.nome] ?? "") : (campo.id === "data" ? new Date().toISOString().slice(0, 10) : campo.id === "usuario" ? (nomeUsuario || "") : "")
    }));
    modalGatman.abrir({
        titulo: registro ? "Editar registro da Central" : "Novo registro da Central",
        campos,
        salvar: async dados => {
            if (registro) dados.id = registro.id;
            const resposta = await fetch("php/salvar_alarme.php", {
                method: "POST", headers: { "Content-Type": "application/json" },
                body: JSON.stringify(dados), credentials: "same-origin"
            });
            const resultado = await resposta.json();
            if (!resposta.ok || !resultado.success) throw new Error(resultado.message || "Não foi possível salvar o registro.");
            modalGatman.fechar();
            mostrarMensagem("Registro da Central salvo.", "success");
            await carregarHistoricoCentral();
        }
    });
}

async function carregarHistoricoCentral() {
    const container = document.getElementById("conteudoHistoricoCentral");
    if (!container) return;
    if (tabelaAlarmesCentral) {
        tabelaAlarmesCentral.destroy();
        tabelaAlarmesCentral = null;
    }
    container.innerHTML = "Carregando registros...";
    try {
        const resposta = await fetch("php/listar_alarmes.php", { credentials: "same-origin" });
        if (!resposta.ok) throw new Error("Não foi possível carregar os registros.");
        const registros = await resposta.json();
        const traduzirLocal = valor => opcoesLocaisAlarmeCentral.find(opcao => opcao.value === valor)?.label || valor || "—";
        const linhas = registros.map(registro => `<tr data-id="${Number(registro.id)}">
            <td class="editavel" data-coluna="central">${escaparHTMLSensoresCentral(registro.central === "gat2" ? "Gat 2" : registro.central === "gat1" ? "Gat 1" : "")}</td>
            <td class="editavel" data-coluna="tipo">${escaparHTMLSensoresCentral(registro.tipo === "fogo" ? "Fogo" : registro.tipo === "avaria" ? "Avaria" : "")}</td>
            <td class="editavel" data-coluna="data">${escaparHTMLSensoresCentral(registro.data ? String(registro.data).split("-").reverse().join("/") : "")}</td>
            <td class="editavel" data-coluna="local">${escaparHTMLSensoresCentral(registro.local ? traduzirLocal(registro.local) : "")}</td>
            <td class="editavel" data-coluna="medida">${escaparHTMLSensoresCentral(registro.medida || "")}</td>
            <td class="editavel" data-coluna="observacoes">${escaparHTMLSensoresCentral(registro.observacoes || "")}</td>
            <td class="editavel" data-coluna="usuario">${escaparHTMLSensoresCentral(registro.usuario || "")}</td>
        </tr>`).join("");
        container.innerHTML = `<div class="card-conteudo">
            <div class="barra-tabela"><div class="busca-tabela"><i class="fa-solid fa-magnifying-glass"></i><input type="search" id="buscaAlarmesCentral" placeholder="Pesquisar..." aria-label="Pesquisar registros da Central"></div><div class="acoes-tabela" id="acoesAlarmesCentral"></div></div>
            <div id="filtrosAlarmesCentral" class="filtros-gatman"></div>
            <div class="tabela-container"><table id="tabelaAlarmesCentral" class="tabela-gatman" data-titulo="Registros da Central de incêndio">
                <thead><tr><th>Central</th><th>Tipo</th><th>Data</th><th>Local</th><th>Medida tomada</th><th>Observações</th><th>Feito por</th></tr></thead><tbody>${linhas}</tbody>
            </table></div></div>`;
        tabelaAlarmesCentral = tabelaGatman.iniciar({
            tabela: "#tabelaAlarmesCentral",
            barraBotoes: "#acoesAlarmesCentral",
            busca: "#buscaAlarmesCentral",
            titulo: "Registros da Central de incêndio",
            orientacao: "portrait",
            filtros: {
                container: "#filtrosAlarmesCentral",
                colunas: { central: 0, tipo: 1, local: 3, mes: 2, ano: 2, usuario: 6 }
            }
        });
        dataGrid.init(configEdicaoAlarmesCentral);
        selecaoTabela.init({
            tabela: "#tabelaAlarmesCentral",
            barraContextual: "#barraContextualAlarmesCentral",
            contador: "#contadorSelecionadosAlarmesCentral",
            botaoExcluir: "#btnExcluirSelecionadosAlarmesCentral",
            botaoFechar: "#btnFecharContextualAlarmesCentral",
            excluir: ids => excluirRegistros({ ids, url: "php/excluir_alarmes.php", mensagem: "registros da Central", recarregar: carregarHistoricoCentral })
        });
    } catch (erro) {
        console.error("Erro ao carregar registros da Central:", erro);
        container.innerHTML = `<p class="mensagem-erro">${escaparHTMLSensoresCentral(erro.message || "Erro ao carregar registros.")}</p>`;
    }
}
window.carregarHistoricoCentral = carregarHistoricoCentral;


const configBreadcrumbSegurancaCentral = {
    container: ".breadcrumb-gatman",
    inicioUrl: "index.php",
    itens: [
        { nome: "Apontamentos" },
        { nome: "Segurança", url: "seguranca.php" },
        { nome: "Central de incêndio" }
    ]
};

document.addEventListener("DOMContentLoaded", () => {
    breadcrumbGatman.iniciar(configBreadcrumbSegurancaCentral);

    seletorGatman.iniciar({
        container: "#seletorCentral",
        selecionado: "sensores",
        opcoes: [
            {
                id: "sensores",
                label: "Sensores",
                icone: "fa-solid fa-satellite-dish",
                alvo: "#paginaInspecoes"
            },
            {
                id: "botoeiras",
                label: "Botoeiras",
                icone: "fa-solid fa-hand-pointer",
                alvo: "#paginaBotoeiras"
            },
            {
                id: "manutencoes",
                label: "Manutenções",
                icone: "fa-solid fa-screwdriver-wrench",
                alvo: "#paginaManutencoes"
            },
            {
                id: "central",
                label: "Central",
                icone: "fa-solid fa-tower-broadcast",
                alvo: "#paginaCentral"
            }
        ],
        aoSelecionar(id) {
            const carregadores = {
                sensores: carregarHistoricoSensores,
                central: window.carregarHistoricoCentral,
                botoeiras: carregarHistoricoBotoeirasCentral,
                manutencoes: carregarHistoricoManutencoesCentral
            };
            if (typeof carregadores[id] === "function") carregadores[id]();
        },
        aoAtualizarAcoes(id) {
            const btnNovo = document.getElementById("btnNovo");
            if (!btnNovo) return;
            btnNovo.onclick = id === "sensores"
                ? abrirModalInspecaoSensoresCentral
                : id === "botoeiras"
                    ? abrirModalInspecaoBotoeiras
                    : id === "manutencoes"
                    ? abrirModalManutencaoSegurancaCentral
                    : id === "central" ? () => abrirModalAlarmeCentral() : null;
        }
    });

    // A primeira aba fica ativa desde o início, então carregamos seu histórico na entrada.
    carregarHistoricoSensores();
});
