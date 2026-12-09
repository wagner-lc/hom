const locais = {
  "Térreo": [
    ["recepcao", "Recepção"],
    ["back", "Back Office"],
    //    ["oficio_0", "Ofício Housekeeping"],
        ["servidores", "Servidores"],
        ["waiting_room", "Waiting Room"],
    //    ["escritorio", "Escritório gerência"],
    //    ["casas_banho", "C/B clientes"],
        ["bastidor_malagata", "Bastidor da Malagata"],
        ["malagata", "Malagata"]
    ],
    "1º Andar": [
        ["101", "101"], ["102", "102"], ["103", "103"], ["104", "104"], ["105", "105"],
        ["113", "113 - Gat 2"], ["114", "114 - Gat 2"], ["115", "115 - Gat 2"],
        ["116", "116 - Gat 2"], ["117", "117 - Gat 2"],
        ["pequeno_almoco", "Área de Pequeno Almoço"],
    //    ["oficio_1", "Ofício Housekeeping"],
        ["room_room", "Room Room"],
    //    ["terracogat1", "Terraço"],
    //    ["terracogat2", "Terraço - Gat 2"]
    ],
    "2º Andar": [
        ["201", "201"], ["202", "202"], ["203", "203"], ["204", "204"],
        ["205", "205"], ["206", "206"], ["207", "207"], ["208", "208"],
        ["209", "209"], ["210", "210"], ["211", "211"], ["212", "212"],
        ["213", "213 - Gat 2"], ["214", "214 - Gat 2"], ["215", "215 - Gat 2"],
        ["216", "216 - Gat 2"], ["217", "217 - Gat 2"],
    //    ["vestiario_feminino", "Vestiário feminino"],
    //    ["vestiario_masculino", "Vestiário masculino"],
    //    ["refeitorio", "Refeitório - Gat 2"]
    ],
    "3º Andar": [
        ["301", "301"], ["302", "302"], ["303", "303"], ["304", "304"],
        ["305", "305"], ["306", "306"], ["307", "307"], ["308", "308"],
        ["309", "309"], ["310", "310"], ["311", "311"], ["312", "312"],
    //    ["oficio_3", "Ofício Housekeeping"],
    //    ["area_tecnica_gat2", "Área Técnica - Gat 2"]
    ],
    "4º Andar": [
        ["401", "401"], ["402", "402"], ["403", "403"], ["404", "404"],
        ["405", "405"], ["406", "406"], ["407", "407"], ["408", "408"],
        ["409", "409"], ["410", "410"], ["411", "411"], ["412", "412"],
    //    ["oficio_manutencao", "Ofício Manutenção"],
    //    ["oficio_4", "Ofício Housekeeping"]
    ],
    "5º Andar": [
        ["501", "501"], ["502", "502"], ["503", "503"], ["504", "504"],
        ["505", "505"], ["506", "506"], ["507", "507"], ["508", "508"],
        ["509", "509"], ["510", "510"], ["511", "511"], ["512", "512"],
    //    ["lavanderia", "Lavanderia"],
    //    ["oficio_chefia", "Ofício Housekeeping chefia"]
    ],
    "6º Andar": [
        ["601", "601"], ["602", "602"], ["603", "603"], ["604", "604"],
        ["605", "605"], ["606", "606"], ["607", "607"], ["608", "608"],
        ["area_tecnica", "Área Técnica"],
    //    ["oficio_6", "Ofício Housekeeping"]
    ]
    };

function converterLocais(locais) {

    return Object.entries(locais).flatMap(([grupo, itens]) => [

        {
            value: "",
            label: `── ${grupo} ──`,
            disabled: true
        },

        ...itens.map(([value, label]) => ({
            value,
            label
        }))

    ]);

}
// =====================================================
// MODAL PRÓPRIO — INSPEÇÃO EM LOTE DOS LOCAIS HVAC / 1º ABA
// =====================================================

function abrirModalInspecaoFiltros() {
    if (document.getElementById("modalInspecaoFiltros")) return;

    const hoje = new Date();
    const dataHoje = [hoje.getFullYear(), String(hoje.getMonth() + 1).padStart(2, "0"), String(hoje.getDate()).padStart(2, "0")].join("-");
    const modal = document.createElement("div");
    modal.id = "modalInspecaoFiltros";
    modal.className = "modal-gatman hvac-modal-gatman";
    modal.innerHTML = `
        <section class="modal-gatman-conteudo hvac-modal-conteudo" role="dialog" aria-modal="true" aria-labelledby="tituloModalInspecaoFiltros">
            <header class="modal-gatman-header">
                <h3 id="tituloModalInspecaoFiltros">Nova inspeção de filtros</h3>
                <button type="button" class="modal-gatman-fechar" aria-label="Fechar modal" title="Fechar">×</button>
            </header>
            <div class="modal-gatman-body">
                <p class="hvac-modal-instrucao">Selecione o estado de cada local inspecionado.</p>
                <div class="hvac-modal-campos">
                    <label>Data da inspeção<input id="dataInspecaoFiltros" type="date" value="${dataHoje}"></label>
                    <label>Observações<textarea id="obsInspecaoFiltros" rows="2" placeholder="Observações da inspeção"></textarea></label>
                </div>
                <p class="hvac-modal-legenda"><span class="hvac-legenda-feito">Feito</span><span class="hvac-legenda-dnd">DND</span><span>Toque/clique para alternar: sem seleção → Feito → DND → sem seleção.</span></p>
                <div class="hvac-locais-lista">
                ${Object.entries(locais).map(([andar, itens]) => `
                    <section class="hvac-andar"><h4>${andar}</h4><div class="hvac-locais-grid">
                        ${itens.map(([, nome]) => `<button type="button" class="hvac-local-btn" data-nome="${nome.replace(/&/g, "&amp;").replace(/"/g, "&quot;")}" data-status="">${nome}</button>`).join("")}
                    </div></section>
                `).join("")}
                </div>
                <div class="botoes-form hvac-modal-footer">
                    <button type="button" class="salvar-btn" data-acao="cancelar">❌ Cancelar</button>
                    <button type="button" class="salvar-btn" id="btnSalvarInspecaoFiltros" data-acao="salvar">💾 Salvar inspeção</button>
                </div>
            </div>
        </section>`;

    document.body.appendChild(modal);
    const fechar = () => modal.remove();
    modal.querySelector(".modal-gatman-fechar").addEventListener("click", fechar);
    modal.querySelector('[data-acao="cancelar"]').addEventListener("click", fechar);
    modal.addEventListener("click", evento => { if (evento.target === modal) fechar(); });
    const fecharComEsc = evento => {
        if (evento.key === "Escape") {
            fechar();
            document.removeEventListener("keydown", fecharComEsc);
        }
    };
    document.addEventListener("keydown", fecharComEsc);
    const removerModal = modal.remove.bind(modal);
    modal.remove = () => {
        document.removeEventListener("keydown", fecharComEsc);
        removerModal();
    };
    modal.querySelectorAll(".hvac-local-btn").forEach(botao => {
        botao.addEventListener("click", () => {
            const proximo = { "": "feito", feito: "dnd", dnd: "" }[botao.dataset.status];
            botao.dataset.status = proximo;
            botao.classList.toggle("feito", proximo === "feito");
            botao.classList.toggle("dnd", proximo === "dnd");
            botao.setAttribute("aria-pressed", String(Boolean(proximo)));
        });
    });
    modal.querySelector("#btnSalvarInspecaoFiltros").addEventListener("click", salvarInspecaoFiltros);
    modal.querySelector("#dataInspecaoFiltros").focus();
}

async function salvarInspecaoFiltros() {
    const modal = document.getElementById("modalInspecaoFiltros");
    if (!modal) return;

    const locaisSelecionados = [...modal.querySelectorAll(".hvac-local-btn[data-status]")]
        .filter(botao => botao.dataset.status)
        .map(botao => ({
            nome: botao.dataset.nome,
            status: botao.dataset.status === "dnd" ? "DND" : "Feito"
        }));

    if (!locaisSelecionados.length) {
        mostrarMensagem("Nenhum local selecionado.", "error");
        return;
    }

    const botaoSalvar = modal.querySelector("#btnSalvarInspecaoFiltros");
    botaoSalvar.disabled = true;
    botaoSalvar.textContent = "Salvando...";

    try {
        const resposta = await fetch("php/salvar_inspecao_filtros.php", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                data: modal.querySelector("#dataInspecaoFiltros").value || null,
                observacoes: modal.querySelector("#obsInspecaoFiltros").value,
                locais: locaisSelecionados
            })
        });
        const resultado = await resposta.json();
        if (!resposta.ok || !resultado.success) {
            throw new Error(resultado.message || "Erro ao salvar a inspeção.");
        }

        modal.remove();
        mostrarMensagem("Inspeção salva!", "success");
        await carregarHistoricoFiltros();
    } catch (erro) {
        console.error("Erro ao salvar inspeção HVAC:", erro);
        mostrarMensagem(erro.message || "Erro ao salvar inspeção.", "error");
        botaoSalvar.disabled = false;
        botaoSalvar.textContent = "Salvar inspeção";
    }
}


// ==========================================
// CARREGAR HISTÓRICO DE FILTROS HVAC
// ==========================================


async function carregarHistoricoFiltros() {

    const container = document.getElementById("conteudoHistoricoFiltros");

    if (!container) return;

    container.innerHTML = "Carregando...";

    try {

        const res = await fetch("php/historico_filtros.php");
        const json = await res.json();

        if (!json.success) {
            container.innerHTML = "Erro ao carregar dados.";
            return;
        }

        // Normaliza os dados recebidos
        dadosHistoricoFiltros = (json.dados || []).map(item => ({
            ...item,
            data: item.data ? item.data.split(" ")[0] : null,
            obs: item.obs || "",
            usuario_nome: item.usuario_nome || ""
        }));

        // Mantém os dados organizados por ciclo
        ciclosHistoricoFiltros = json.ciclos || [];

        // Renderiza o histórico
        renderizarHistoricoFiltros();

    } catch (err) {

        console.error(err);
        container.innerHTML = "Erro ao carregar histórico.";

    }

}

// ==========================================
// RENDERIZAR HISTÓRICO DE FILTROS HVAC
// ==========================================

function renderizarHistoricoFiltros() {

    const container = document.getElementById("conteudoHistoricoFiltros");

    if (!container) return;

    // Destrói a tabela anterior, se existir
    if (
        typeof tabelaFiltros !== "undefined" &&
        tabelaFiltros &&
        DataTable.isDataTable("#tabelaInspecoesHVAC")
    ) {
        tabelaFiltros.destroy();
        tabelaFiltros = null;
    }

    const ciclos = ciclosHistoricoFiltros || [];
    const dados = dadosHistoricoFiltros || [];

    // Organiza os registros por local e ciclo
    const locais = {};

    dados.forEach(item => {

        if (!locais[item.local]) {
            locais[item.local] = {};
        }

        locais[item.local][item.ciclo_id] = item;

    });

    // Ciclos mais recentes primeiro
    const ciclosOrdenados = [...ciclos].reverse();
    const mesesAbreviados = ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun", "Jul", "Ago", "Set", "Out", "Nov", "Dez"];

    let html = `
        
        <div class="card-conteudo">

            <div class="barra-tabela">

                <div class="busca-tabela">

                    <i class="fa-solid fa-magnifying-glass"></i>

                    <input
                        type="search"
                        id="buscaFiltros"
                        placeholder="Pesquisar..."
                        aria-label="Pesquisar na tabela"
                    >

                </div>

                <div class="acoes-tabela" id="acoesFiltros"></div>

            </div>

            <div id="filtrosGatman" class="filtros-gatman"></div>
            <div id="barraColunaFiltros" class="barra-contextual barra-contextual-coluna" aria-live="polite">
                <div class="barra-contextual-info"><span id="contadorColunaFiltros">Nenhuma coluna selecionada</span></div>
                <div class="barra-contextual-acoes">
                    ${nivelAcesso === "admin" ? '<button type="button" id="btnExcluirColunaFiltros" class="btn-contextual btn-contextual-excluir">🗑 Excluir ciclo</button>' : ""}
                    <button type="button" id="btnFecharColunaFiltros" class="btn-contextual-fechar" aria-label="Cancelar seleção">×</button>
                </div>
            </div>

            <div class="tabela-container">

                <table id="tabelaInspecoesHVAC" class="tabela-gatman"
                    data-titulo="Troca de filtros HVAC">

                    <thead>
                        <tr>
                            <th>Local</th>
    `;

    // Cabeçalho dos ciclos
    ciclosOrdenados.forEach(ciclo => {

        const dataInicio = ciclo.data_inicio || "";
        const partesData = dataInicio.split("-");
        const rotuloMes = partesData.length === 3 && /^\d{4}$/.test(partesData[0])
            ? `${mesesAbreviados[Number(partesData[1]) - 1]}/${partesData[0]}`
            : ciclo.data_inicio_formatada;

        html += `
            <th data-ciclo-id="${Number(ciclo.id)}" data-filtro-data="${escaparHTMLFiltros(dataInicio)}"
                title="Início do ciclo: ${escaparHTMLFiltros(ciclo.data_inicio_formatada || dataInicio)}">
                ${escaparHTMLFiltros(rotuloMes)}
            </th>
        `;

    });

    html += `
                        </tr>
                    </thead>

                    <tbody>
    `;

    // Linhas dos locais
    Object.keys(locais)
        .sort((a, b) => a.localeCompare(b, undefined, {
            numeric: true
        }))
        .forEach(local => {

            html += `
                <tr>
                    <td>${escaparHTMLFiltros(local)}</td>
            `;

            ciclosOrdenados.forEach(ciclo => {

                const registro = locais[local][ciclo.id];

                if (!registro) {

                    html += `<td>—</td>`;

                } else if (registro.status === "dnd") {

                    html += `
                        <td>
                            <span
                                title="${escaparHTMLFiltros(registro.usuario_nome || "")} - ${escaparHTMLFiltros(registro.obs || "")}"
                                style="color:red;font-weight:bold;">
                                DND
                            </span>
                        </td>
                    `;

                } else {

                    html += `
                        <td>
                            <span
                                title="${escaparHTMLFiltros(registro.usuario_nome || "")} - ${escaparHTMLFiltros(registro.obs || "")}">
                                ${formatarDataFiltro(registro.data)}
                            </span>
                        </td>
                    `;

                }

            });

            html += `</tr>`;

        });

    html += `
                    </tbody>

                </table>

            </div>

        </div>
    `;

    container.innerHTML = html;
    inicializarSelecaoColunaFiltros();

    inicializarTabelaFiltros("Troca de filtros HVAC");

}

function inicializarSelecaoColunaFiltros() {
    const tabela = document.getElementById("tabelaInspecoesHVAC");
    const barra = document.getElementById("barraColunaFiltros");
    if (!tabela || !barra) return;
    let colunaAtiva = null;
    const limpar = () => {
        tabela.querySelectorAll(".coluna-gatman-selecionada").forEach(el => el.classList.remove("coluna-gatman-selecionada"));
        barra.classList.remove("visivel");
        colunaAtiva = null;
    };
    tabela.querySelector("thead").addEventListener("click", evento => {
        const th = evento.target.closest("th[data-ciclo-id]");
        if (!th) return;
        evento.preventDefault(); evento.stopPropagation();
        const indice = [...th.parentElement.children].indexOf(th);
        if (colunaAtiva === th.dataset.cicloId) { limpar(); return; }
        limpar(); colunaAtiva = th.dataset.cicloId;
        tabela.querySelectorAll("tr").forEach(linha => linha.children[indice]?.classList.add("coluna-gatman-selecionada"));
        document.getElementById("contadorColunaFiltros").textContent = `Ciclo ${th.textContent.trim()} selecionado`;
        barra.classList.add("visivel");
    });
    document.getElementById("btnFecharColunaFiltros")?.addEventListener("click", limpar);
    document.getElementById("btnExcluirColunaFiltros")?.addEventListener("click", async () => {
        if (!colunaAtiva || !confirm("Excluir todos os registros deste ciclo de troca de filtros? Esta ação não pode ser desfeita.")) return;
        const ids = dadosHistoricoFiltros.filter(registro => String(registro.ciclo_id) === colunaAtiva).map(registro => Number(registro.id)).filter(Number.isInteger);
        if (!ids.length) { mostrarMensagem("Este ciclo não possui registros para excluir.", "error"); return; }
        try {
            const resposta = await fetch("php/excluir_coluna_filtros.php", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ids }) });
            const resultado = await resposta.json();
            if (!resposta.ok || !resultado.success) throw new Error(resultado.message || "Não foi possível excluir o ciclo.");
            mostrarMensagem("Ciclo de filtros excluído.", "success");
            await carregarHistoricoFiltros();
        } catch (erro) { mostrarMensagem(erro.message, "error"); }
    });
}

// =====================================================
// DATAGRID - MANUTENÇÃO DE HVAC / 2º ABA
// =====================================================

function adicionarFotoFiltros(id) {

    const acoes = criarAcoesGaleriaGatman({

        admin: nivelAcesso === "admin",

        prefixo: "filtros",

        substituir: "php/substituir_foto_hvac.php",

        excluir: "php/excluir_foto_hvac.php",

        atualizar: carregarHistoricoManutencoes

    });

    acoes.onSubstituir({
        id: id,
        imagem: null
    });

}

// =====================================================
// CARREGAR DADOS DA TABELA
// =====================================================


const configManutencoesHVAC = {

    tabela: "#tabelaManutencoesHVAC",

    salvar: "php/editar_hvac.php",

    colunas: {

        data: {
            tipo: "date"
        },

        local: {
            tipo: "select",
            opcoes: converterLocais(locais)
        },

        manutencao: {
            tipo: "texto"
        },

        tecnico: {
            tipo: "texto"
        },

        obs: {
            tipo: "texto"
        }

    }

};

let tabelaManutencoesHVAC = null;

// =====================================================
// MODAL — CADASTRO DE MANUTENÇÕES HVAC
// =====================================================

const configModalManutencoesHVAC = {

    titulo: "Nova manutenção HVAC",

    campos: [

        {
            id: "data",
            tipo: "date",
            label: ""
        },

        {
            id: "local",
            tipo: "select",
            label: "",
            required: true,
            placeholder: "Selecione o local",
            opcoes: converterLocais(locais)
        },

        {
            id: "manutencao",
            tipo: "textarea",
            label: "",
            required: true,
            placeholder: "Descreva a manutenção realizada"
        },

        {
            id: "tecnico",
            tipo: "text",
            label: "",
            placeholder: "Nome do técnico responsável"
        },

        {
            id: "obs",
            tipo: "textarea",
            label: "",
            placeholder: "Observações"
        },

        {
            id: "fotoHVAC",
            tipo: "file",
            label: "Fotografias da manutenção",
            accept: "image/*"
        }

    ],


    salvar: async dados => {

        const resposta = await fetch("php/salvar_hvac.php", {
            method: "POST",
            body: dados
        });

        const textoResposta = await resposta.text();

        let resultado;

        try {
            resultado = JSON.parse(textoResposta);
        } catch (erro) {

            console.error(
                "Resposta inválida do PHP ao salvar HVAC:",
                textoResposta
            );

            throw new Error(
                "O PHP retornou uma resposta inválida. " +
                "Confira o Console para ver o erro recebido."
            );
        }

        if (!resposta.ok || !resultado.success) {
            throw new Error(
                resultado.message ||
                resultado.error ||
                "Erro ao salvar a manutenção HVAC."
            );
        }

        modalGatman.fechar();

        mostrarMensagem("Manutenção HVAC salva!");

        await carregarHistoricoManutencoes();
    }


};


// =====================================================
// ABRIR MODAL
// =====================================================

function abrirModalManutencoesHVAC() {

    modalGatman.abrir(configModalManutencoesHVAC);

}

// =====================================================
// CARREGAR HISTÓRICO DE MANUTENÇÕES HVAC
// =====================================================

let dadosHistoricoManutencoes = [];

// =====================================================
// CARREGAR HISTÓRICO DE MANUTENÇÕES HVAC
// =====================================================

async function carregarHistoricoManutencoes() {

    const container = document.getElementById(
        "conteudoHistoricoManutencoes"
    );

    if (!container) return;

    container.innerHTML = "Carregando...";

    try {

        const res = await fetch(
            "php/historico_manutencoes_hvac.php"
        );

        const json = await res.json();

        if (!json.success) {
            container.innerHTML = "Erro ao carregar dados.";
            return;
        }

        // Normaliza os dados recebidos
        const dados = (json.dados || []).map(item => ({
            ...item,
            data: item.data ? item.data.split(" ")[0] : null,
            local: item.local || "",
            manutencao: item.manutencao || "",
            tecnico: item.tecnico || "",
            usuario: item.usuario || "",
            obs: item.obs || "",
            imagem: item.imagem || ""
        }));

        // Mantém os dados necessários para a galeria existente
        imagens = dados.filter(item => item.imagem);

        // =================================================
        // MONTAR LINHAS DA TABELA
        // =================================================

        const linhas = dados.map(item => {

            const indiceGaleria = imagens.findIndex(
                imagem => String(imagem.id) === String(item.id)
            );

            return `
                <tr data-id="${Number(item.id)}">

                    <td class="editavel" data-coluna="data">
                        ${item.data ? formatarDataBR(item.data) : "-"}
                    </td>

                    <td class="editavel" data-coluna="local">
                        ${escaparHTMLFiltros(item.local || "-")}
                    </td>

                    <td class="editavel" data-coluna="manutencao">
                        ${escaparHTMLFiltros(item.manutencao || "-")}
                    </td>

                    <td class="editavel" data-coluna="tecnico">
                        ${escaparHTMLFiltros(item.tecnico || "-")}
                    </td>

                    <td>
                        ${escaparHTMLFiltros(item.usuario || "-")}
                    </td>

                    <td class="editavel" data-coluna="obs">
                        ${escaparHTMLFiltros(item.obs || "-")}
                    </td>

                    <td class="coluna-anexo">

                        ${
                            item.imagem
                                ? `<img
                                    src="${item.imagem}"
                                    class="thumb-img"
                                    alt="Anexo da manutenção"
                                    onclick="abrirPhotoSwipe(${indiceGaleria})"
                                >`

                                : nivelAcesso === "admin"
                                    ? `<button
                                        type="button"
                                        class="btn-adicionar-foto"
                                        title="Adicionar foto"
                                        onclick="adicionarFotoFiltros(${Number(item.id)})"
                                    >
                                        <i class="fa-solid fa-camera"></i>
                                    </button>`

                                    : `<span class="sem-anexo">Sem anexo</span>`
                        }

                    </td>

                </tr>
            `;

        }).join("");


        // =================================================
        // ESTRUTURA DA TABELA
        // =================================================

        container.innerHTML = `

            <div class="card-conteudo">

                <div class="barra-tabela">

                    <div class="busca-tabela">

                        <i class="fa-solid fa-magnifying-glass"></i>

                        <input
                            type="search"
                            id="buscaManutencoesHVAC"
                            placeholder="Pesquisar..."
                            aria-label="Pesquisar na tabela"
                        >

                    </div>

                    <div
                        class="acoes-tabela"
                        id="acoesManutencoesHVAC">
                    </div>

                </div>

                <div
                    id="filtrosManutencoesHVAC"
                    class="filtros-gatman">
                </div>

                <div class="tabela-container">

                    <table
                        id="tabelaManutencoesHVAC"
                        class="tabela-gatman"
                        data-titulo="Manutenções HVAC">

                        <thead>

                            <tr>
                                <th>Data</th>
                                <th>Local</th>
                                <th>Manutenção</th>
                                <th>Técnico</th>
                                <th>Usuário</th>
                                <th>Observações</th>
                                <th>Anexos</th>
                            </tr>

                        </thead>

                        <tbody>
                            ${linhas}
                        </tbody>

                    </table>

                </div>

            </div>

        `;


        // =================================================
        // DATATABLES
        // =================================================

        tabelaManutencoesHVAC = tabelaGatman.iniciar({

            tabela: "#tabelaManutencoesHVAC",

            barraBotoes: "#acoesManutencoesHVAC",

            busca: "#buscaManutencoesHVAC",

            titulo: "Manutenções HVAC",

            orientacao: "portrait",

            filtros: {

                container: "#filtrosManutencoesHVAC",

                colunas: {

                    periodo: 0,
                    intervalo: 0,
                    mes: 0,
                    ano: 0,

                    local: 1,
                    usuario: 4,
                    anexo: 6

                }

            }

        });


        // =================================================
        // DATAGRID
        // =================================================

        dataGrid.init(configManutencoesHVAC);


        // =================================================
        // SELEÇÃO DE LINHAS
        // =================================================

        selecaoTabela.init({

            tabela: "#tabelaManutencoesHVAC",

            barraContextual: "#barraContextual",

            contador: "#contadorSelecionados",

            botaoExcluir: "#btnExcluirSelecionados",

            botaoFechar: "#btnFecharContextual",

            excluir: ids => {

                excluirRegistros({

                    ids,

                    url: "php/excluir_manutencoes_hvac.php",

                    mensagem: "manutenções HVAC",

                    recarregar: carregarHistoricoManutencoes

                });

            }

        });

    } catch (err) {

        console.error(err);

        container.innerHTML = "Erro ao carregar histórico.";

    }

}

// =====================================================
// TABELA DE REFERÊNCIA DE TIPOS DE FILTRO HVAC / 3º ABA
// =====================================================

let tabelaTiposFiltrosHVAC = null;

async function inicializarTabelaTiposFiltrosHVAC() {
    const tabela = document.getElementById("tabelaTiposFiltrosHVAC");
    if (!tabela) return;

    if (tabelaTiposFiltrosHVAC) {
        requestAnimationFrame(() => tabelaTiposFiltrosHVAC.columns.adjust().draw(false));
        return;
    }

    const linhas = [...tabela.tBodies[0].rows].filter(linha => {
        if (linha.cells.length < 2) {
            linha.remove();
            return false;
        }

        const local = linha.cells[0].textContent.trim();
        const celulaTipo = linha.cells[1];
        linha.dataset.id = local;
        celulaTipo.dataset.coluna = "tipo";
        celulaTipo.classList.add("editavel");

        // Caixas vazias para marcação manual na folha impressa.
        ["DND", "OK"].forEach(rotulo => {
            const celula = document.createElement("td");
            celula.className = "hvac-marcacao-manual";
            celula.innerHTML = `<span aria-label="Marcação manual ${rotulo}">□</span>`;
            linha.appendChild(celula);
        });

        return true;
    });

    try {
        const resposta = await fetch("php/carregar_tipos_filtros_hvac.php", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                padrao: linhas.map(linha => ({
                    local: linha.dataset.id,
                    tipo: linha.cells[1].textContent.trim()
                }))
            })
        });
        const resultado = await resposta.json();
        if (!resposta.ok || !resultado.success) {
            throw new Error(resultado.message || "Não foi possível carregar os tipos de filtro.");
        }

        const tiposPorLocal = new Map(
            (resultado.dados || []).map(item => [item.local, item.tipo || ""])
        );
        linhas.forEach(linha => {
            if (tiposPorLocal.has(linha.dataset.id)) {
                linha.cells[1].textContent = tiposPorLocal.get(linha.dataset.id);
            }
        });
    } catch (erro) {
        console.error("Erro ao carregar tipos de filtro HVAC:", erro);
        mostrarMensagem(erro.message || "Erro ao carregar tipos de filtro.", "error");
    }

    tabelaTiposFiltrosHVAC = new DataTable("#tabelaTiposFiltrosHVAC", {
        layout: {
            topStart: null,
            topEnd: null,
            bottomStart: "info",
            bottomEnd: "paging"
        },
        columns: [
            null,
            { render: DataTable.render.text() },
            { orderable: false, searchable: false },
            { orderable: false, searchable: false }
        ],
        buttons: [
            {
                extend: "print",
                title: "Tipos de filtro HVAC",
                text: `
                    <span class="icone-botao">
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                            <path d="M6 9V3h12v6M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M6 14h12v7H6z"
                                fill="none"
                                stroke="currentColor"
                                stroke-width="1.8"
                                stroke-linejoin="round"/>
                        </svg>
                    </span>
                `,
                attr: { title: "Imprimir tabela para acompanhamento manual" },
                exportOptions: { columns: ":visible" },
                customize: function (janela) {
                    const estilo = janela.document.createElement("style");
                    estilo.textContent = `
                        @page { size: portrait; margin: 8mm; }
                        body { font-family: Arial, sans-serif; font-size: 8pt; padding: 0 !important; color: #202a24; }
                        .cabecalho-gatman { width: 100%; margin: 0 0 7px; font-family: Arial, sans-serif; }
                        .cabecalho-topo { display: flex; align-items: center; gap: 9px; padding-bottom: 5px; }
                        .logo-gatman img { width: 34px; height: 34px; object-fit: contain; background: #000; border-radius: 50%; }
                        .identificacao h1 { margin: 0 0 2px; font-size: 14pt; text-align: left; }
                        .identificacao h2 { margin: 0 0 2px; font-size: 9pt; }
                        .identificacao p { margin: 0; color: #555; font-size: 7pt; }
                        .cabecalho-info { display: flex; justify-content: space-between; padding: 3px 0; color: #555; border-top: 1px solid #999; border-bottom: 2px solid #222; font-size: 6.5pt; }
                        table { width: 100% !important; border-collapse: collapse !important; table-layout: auto !important; margin: 0 !important; }
                        thead { display: table-header-group; }
                        tr { break-inside: avoid; page-break-inside: avoid; }
                        th, td { border: 1px solid #dce5df !important; padding: 2px 3px !important; line-height: 1.05 !important; vertical-align: middle !important; -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
                        th { background: #dcebe2 !important; color: #007c4c !important; font-size: 7pt !important; font-weight: 700 !important; }
                        tbody tr:nth-child(even) { background: #f0f0f0 !important; }
                        tbody tr:nth-child(odd) { background: #fff !important; }
                        td { font-size: 7pt !important; }
                        th:nth-child(3), th:nth-child(4), td:nth-child(3), td:nth-child(4) { width: 12%; text-align: center; }
                        td:nth-child(3), td:nth-child(4) { font-size: 10pt !important; }
                    `;
                    janela.document.head.appendChild(estilo);

                    // O título padrão do botão de impressão é substituído pelo cabeçalho GatMan abaixo.
                    janela.document.body.querySelector(":scope > h1")?.remove();

                    const cabecalho = janela.document.createElement("header");
                    cabecalho.className = "cabecalho-gatman";
                    cabecalho.innerHTML = `
                        <div class="cabecalho-topo">
                            <div class="logo-gatman"><img src="${new URL("favicon.png", window.location.href).href}" alt="Logo do GatMan"></div>
                            <div class="identificacao">
                                <h1>GatMan</h1>
                                <h2>Tipos de filtro HVAC</h2>
                                <p>GAT Rossio · Manutenção</p>
                            </div>
                        </div>
                        <div class="cabecalho-info">
                            <span>Gerado em: ${new Date().toLocaleString("pt-PT")}</span>
                            <span>Documento interno · Acompanhamento manual</span>
                        </div>
                    `;
                    janela.document.body.prepend(cabecalho);
                }
            },
            {
                extend: "excel",
                title: tituloExcelGatman("Tipos de filtro HVAC"),
                text: `
                    <span class="icone-botao">
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                            <rect x="3" y="3" width="18" height="18" rx="2"
                                fill="none"
                                stroke="currentColor"
                                stroke-width="1.8"/>
                            <path d="M3 9h18M3 15h18M9 3v18"
                                fill="none"
                                stroke="currentColor"
                                stroke-width="1.5"/>
                        </svg>
                    </span>
                `,
                attr: { title: "Exportar para Excel" },
                exportOptions: { columns: ":visible" },
                customize: personalizarPlanilhaGatman
            }
        ]
    });

    tabelaTiposFiltrosHVAC.buttons().container().appendTo("#acoesTiposFiltrosHVAC");

    const busca = document.getElementById("buscaTiposFiltrosHVAC");
    if (busca) {
        busca.oninput = () => tabelaTiposFiltrosHVAC.search(busca.value).draw();
    }

    tabela.addEventListener("dblclick", iniciarEdicaoTipoFiltroHVAC);
    requestAnimationFrame(() => tabelaTiposFiltrosHVAC.columns.adjust().draw(false));
}

function iniciarEdicaoTipoFiltroHVAC(evento) {
    const celula = evento.target.closest('td.editavel[data-coluna="tipo"]');
    if (!celula || !evento.currentTarget.contains(celula)) return;
    if (nivelAcesso !== "admin") {
        mostrarMensagem("Apenas administradores podem editar os tipos de filtro.", "error");
        return;
    }
    if (celula.querySelector("input")) return;

    const valorOriginal = celula.textContent.trim();
    const entrada = document.createElement("input");
    entrada.type = "text";
    entrada.value = valorOriginal;
    entrada.setAttribute("aria-label", "Editar tipo de filtro");
    celula.replaceChildren(entrada);
    entrada.focus();
    entrada.select();

    let cancelada = false;
    let finalizada = false;
    const finalizar = async () => {
        if (finalizada) return;
        finalizada = true;
        if (cancelada) {
            tabelaTiposFiltrosHVAC.cell(celula).data(valorOriginal).draw(false);
            return;
        }

        const novoTipo = entrada.value.trim();
        if (novoTipo === valorOriginal) {
            tabelaTiposFiltrosHVAC.cell(celula).data(valorOriginal).draw(false);
            return;
        }

        entrada.disabled = true;
        try {
            const resposta = await fetch("php/editar_tipo_filtro_hvac.php", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ local: celula.parentElement.dataset.id, tipo: novoTipo })
            });
            const resultado = await resposta.json();
            if (!resposta.ok || !resultado.success) {
                throw new Error(resultado.message || "Não foi possível salvar o tipo de filtro.");
            }
            tabelaTiposFiltrosHVAC.cell(celula).data(novoTipo).draw(false);
            mostrarMensagem("Tipo de filtro atualizado.", "success");
        } catch (erro) {
            console.error("Erro ao editar tipo de filtro HVAC:", erro);
            tabelaTiposFiltrosHVAC.cell(celula).data(valorOriginal).draw(false);
            mostrarMensagem(erro.message || "Erro ao salvar o tipo de filtro.", "error");
        }
    };

    entrada.addEventListener("blur", finalizar);
    entrada.addEventListener("keydown", eventoTeclado => {
        if (eventoTeclado.key === "Enter") {
            eventoTeclado.preventDefault();
            entrada.blur();
        } else if (eventoTeclado.key === "Escape") {
            eventoTeclado.preventDefault();
            cancelada = true;
            entrada.blur();
        }
    });
}

// ==========================================
// SELETOR DE PÁGINAS HVAC
// ==========================================

function configurarSeletorHVAC() {

    seletorGatman.iniciar({

        container: "#seletorHVAC",

        selecionado: "inspecoes",

        opcoes: [

            {
                id: "inspecoes",
                label: "Troca de filtros",
                icone: "fa-solid fa-calendar-check",
                alvo: "#paginaInspecoes"
            },

            {
                id: "manutencoes",
                label: "Manutenções",
                icone: "fa-solid fa-screwdriver-wrench",
                alvo: "#paginaManutencoes"
            },

            {
                id: "filtros",
                label: "Filtros",
                icone: "fa-solid fa-filter",
                alvo: "#paginaFiltros"
            }

        ],

        aoSelecionar: (pagina) => {

            paginaHVACSelecionada = pagina;

            if (pagina === "manutencoes") {
                carregarHistoricoManutencoes();
            }

            if (pagina === "filtros") {
                inicializarTabelaTiposFiltrosHVAC();
            }

        },

        aoAtualizarAcoes: (pagina) => {

            const btnNovo = document.getElementById("btnNovo");

            if (!btnNovo) return;

            btnNovo.hidden = pagina === "filtros";

            const acoes = {

                inspecoes: () => abrirModalInspecaoFiltros(),

                manutencoes: () => {
                    modalGatman.abrir(configModalManutencoesHVAC);
                },

                filtros: null

            };

            btnNovo.onclick = acoes[pagina] || null;

        }

    });

}

// ==========================================
// SELECIONAR PÁGINA HVAC
// ==========================================

let paginaHVACSelecionada = "inspecoes";

function selecionarPaginaHVAC(pagina) {

    const paginas = [
        "inspecoes",
        "manutencoes",
        "filtros"
    ];

    if (!paginas.includes(pagina)) return;

    paginaHVACSelecionada = pagina;

    seletorGatman.selecionar(
        "#seletorHVAC",
        pagina,
        true
    );

}

// ==========================================
// FUNÇÕES AUXILIARES
// ==========================================

function escaparHTMLFiltros(valor) {

    return String(valor ?? "").replace(/[&<>"']/g, caractere => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[caractere]);

}


function formatarDataFiltro(data) {

    if (!data) return "—";

    const partes = data.split("-");

    if (partes.length !== 3) return data;

    return `${partes[2]}/${partes[1]}/${partes[0].slice(-2)}`;

}

// ==========================================
// INICIALIZAR DATATABLE
// ==========================================

function inicializarTabelaFiltros(tituloTabela = "Troca de filtros HVAC") {

    // Evita instâncias duplicadas
    if (DataTable.isDataTable("#tabelaInspecoesHVAC")) {
        new DataTable("#tabelaInspecoesHVAC").destroy();
    }

    tabelaFiltros = new DataTable("#tabelaInspecoesHVAC", {

        layout: {
            topStart: null,
            topEnd: null,
            bottomStart: "info",
            bottomEnd: "paging"
        },

        buttons: [

            // FILTROS
            {
                text: `
                    <span class="icone-botao">
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                            <path d="M4 7h16M7 12h10m-7 5h4"
                                fill="none"
                                stroke="currentColor"
                                stroke-width="2"
                                stroke-linecap="round"/>
                        </svg>
                    </span>
                `,
                className: "btn-filtros-datatables",
                attr: {
                    title: "Filtrar registros"
                },
                action: function () {
                    filtrosGatman.alternar();
                }
            },

            // IMPRESSÃO
            {
                extend: "print",

                text: `
                    <span class="icone-botao">
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                            <path d="M6 9V3h12v6M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M6 14h12v7H6z"
                                fill="none"
                                stroke="currentColor"
                                stroke-width="1.8"
                                stroke-linejoin="round"/>
                        </svg>
                    </span>
                `,
                title: tituloTabela,

                attr: {
                    title: "Imprimir registros"
                },

                exportOptions: {
                    columns: ":visible",
                    modifier: {
                        search: "applied"
                    }
                },

                customize: function (win) {

                    const doc = win.document;

                    doc.body.style.fontFamily = "Arial, sans-serif";
                    doc.body.style.padding = "30px";

                    const cabecalho = doc.createElement("div");

                    cabecalho.innerHTML = `
                        <div style="
                            display:flex;
                            align-items:center;
                            gap:14px;
                            margin-bottom:24px;
                            padding-bottom:16px;
                            border-bottom:2px solid #007c4c;
                        ">

                            <div style="
                                width:46px;
                                height:46px;
                                display:flex;
                                align-items:center;
                                justify-content:center;
                                border-radius:10px;
                                background:#007c4c;
                                color:#fff;
                                font-size:24px;
                                font-weight:700;
                            ">G</div>

                            <div>
                                <div style="
                                    font-size:22px;
                                    font-weight:700;
                                    color:#222;
                                ">GatMan</div>

                                <div style="
                                    margin-top:3px;
                                    font-size:14px;
                                    color:#777;
                                ">${tituloTabela}</div>
                            </div>

                        </div>
                    `;

                    doc.body.prepend(cabecalho);

                }

            },

            // EXCEL
            {
                extend: "excel",

                text: `
                    <span class="icone-botao">
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                            <rect x="3" y="3" width="18" height="18" rx="2"
                                fill="none"
                                stroke="currentColor"
                                stroke-width="1.8"/>
                            <path d="M3 9h18M3 15h18M9 3v18"
                                fill="none"
                                stroke="currentColor"
                                stroke-width="1.5"/>
                        </svg>
                    </span>
                `,

                title: tituloExcelGatman(tituloTabela),

                attr: {
                    title: "Registros em Excel"
                },

                exportOptions: {
                    columns: ":visible",
                    modifier: {
                        search: "applied"
                    }
                },
                customize: personalizarPlanilhaGatman

            }

        ]

    });


    // Botões na barra superior personalizada
    tabelaFiltros
        .buttons()
        .container()
        .appendTo("#acoesFiltros");


    // Busca personalizada
    const busca = document.getElementById("buscaFiltros");

    if (busca) {

        busca.oninput = function () {
            tabelaFiltros.search(this.value).draw();
        };

    }

    
    filtrosGatman.iniciar({

        container: "#filtrosGatman",
        tabela: tabelaFiltros,

        modo: "colunas",

        filtros: [
            {
                tipo: "ano"
            },
            {
                tipo: "mes"
            }
        ]

    });

    // DataGrid
    // Não inicializar edição inline nesta tabela:
    // as células representam o histórico de ciclos.


    // Seleção de linhas
    selecaoTabela.init({

        tabela: "#tabelaInspecoesHVAC",
        barraContextual: "#barraContextualFiltros",
        contador: "#contadorSelecionadosFiltros",
        botaoExcluir: "#btnExcluirSelecionadosFiltros",
        botaoFechar: "#btnFecharContextualFiltros",

        excluir: async ids => {

            await excluirRegistros({

                ids,
                url: "php/excluir_inspecao_filtros.php",
                mensagem: "inspeções",
                recarregar: carregarHistoricoFiltros

            });

        }

    });

}



// =====================================================
// BREADCRUMB
// =====================================================

const configBreadcrumbFiltros = {

    container: ".breadcrumb-gatman",

    inicioUrl: "index.php",

    itens: [

        {
            nome: "Apontamentos",
            url: "apontamentos.php"
        },

        {
            nome: "Filtros HVAC"
        }

    ]

};


// =====================================================
// PHOTOSWIPE
// =====================================================

function abrirPhotoSwipe(indice) {

    abrirGaleriaGatman(imagens, indice, {

        admin: nivelAcesso === "admin",

        ...criarAcoesGaleriaGatman({

            admin: nivelAcesso === "admin",

            prefixo: "filtros",

            substituir: "php/substituir_foto_hvac.php",

            excluir: "/php/excluir_foto_hvac.php",

            atualizar: carregarHistoricoManutencoes

        })

    });

}

// Conecta o botão Novo
document.addEventListener("DOMContentLoaded", () => {

    breadcrumbGatman.iniciar(configBreadcrumbFiltros);
    carregarHistoricoFiltros();
    configurarSeletorHVAC();

});
