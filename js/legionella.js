const opcoesLocaisLegionella = [
    { value: "casas_banho", label: "C/B clientes" },

    // 1º andar
    { value: "101", label: "101" },
    { value: "102", label: "102" },
    { value: "103", label: "103" },
    { value: "104", label: "104" },
    { value: "105", label: "105" },
    { value: "113", label: "113 - Gat 2" },
    { value: "114", label: "114 - Gat 2" },
    { value: "115", label: "115 - Gat 2" },
    { value: "116", label: "116 - Gat 2" },
    { value: "117", label: "117 - Gat 2" },
    { value: "pequeno_almoco", label: "Área de Pequeno almoço" },

    // 2º andar
    { value: "201", label: "201" },
    { value: "202", label: "202" },
    { value: "203", label: "203" },
    { value: "204", label: "204" },
    { value: "205", label: "205" },
    { value: "206", label: "206" },
    { value: "207", label: "207" },
    { value: "208", label: "208" },
    { value: "209", label: "209" },
    { value: "210", label: "210" },
    { value: "211", label: "211" },
    { value: "212", label: "212" },
    { value: "213", label: "213 - Gat 2" },
    { value: "214", label: "214 - Gat 2" },
    { value: "215", label: "215 - Gat 2" },
    { value: "216", label: "216 - Gat 2" },
    { value: "217", label: "217 - Gat 2" },
    { value: "vestiario_feminino", label: "Vestiário feminino" },
    { value: "vestiario_masculino", label: "Vestiário masculino" },
    { value: "refeitorio", label: "Refeitório - Gat 2" },

    // 3º andar
    ...["301", "302", "303", "304", "305", "306",
        "307", "308", "309", "310", "311", "312"]
        .map(v => ({ value: v, label: v })),
    { value: "area_tecnica_gat2", label: "Área Técnica - Gat 2" },

    // 4º andar
    ...["401", "402", "403", "404", "405", "406",
        "407", "408", "409", "410", "411", "412"]
        .map(v => ({ value: v, label: v })),
    { value: "oficio_manutencao", label: "Ofício Manutenção" },

    // 5º andar
    ...["501", "502", "503", "504", "505", "506",
        "507", "508", "509", "510", "511", "512"]
        .map(v => ({ value: v, label: v })),
    { value: "lavanderia", label: "Lavanderia" },

    // 6º andar
    ...["601", "602", "603", "604", "605", "606",
        "607", "608"]
        .map(v => ({ value: v, label: v })),
    { value: "area_tecnica", label: "Área Técnica" }
];

// =====================================================
// ABASTECE O DATAGRID
// =====================================================
const configLegionella = {

    tabela: ".tabela-legionella",

    salvar: "php/editar_legionella.php",

    colunas: {

        data: { tipo: "date" },

        quarto: {
            tipo: "select",
            opcoes: opcoesLocaisLegionella
        },

        temp_quente: { tipo: "number", step: "0.1" },
        temp_fria: { tipo: "number", step: "0.1" },
        cloro: { tipo: "number", step: "0.01" },
        ph: { tipo: "number", step: "0.01" },

        gat1_caldeira1: { tipo: "number", step: "0.1" },
        gat1_caldeira2: { tipo: "number", step: "0.1" },
        gat1_saida: { tipo: "number", step: "0.1" },
        gat1_retorno1: { tipo: "number", step: "0.1" },
        gat1_retorno2: { tipo: "number", step: "0.1" },
        gat1_agua: { tipo: "number", step: "0.1" },

        gat2_caldeira1: { tipo: "number", step: "0.1" },
        gat2_caldeira2: { tipo: "number", step: "0.1" },
        gat2_saida: { tipo: "number", step: "0.1" },
        gat2_retorno1: { tipo: "number", step: "0.1" },
        gat2_retorno2: { tipo: "number", step: "0.1" },
        gat2_agua: { tipo: "number", step: "0.1" },

        obs: { tipo: "texto" }

    }
    

};

let tabelaLegionella = null;

// =====================================================
// MODAL - CADASTRO
// =====================================================


const configModalLegionella = {

    titulo: "Nova medição de Legionella",

    campos: [

        {
            id: "data",
            tipo: "date",
        },

        {
            id: "obs",
            tipo: "text",
            placeholder: "Observações"
        },

        {
            id: "quarto",
            tipo: "select",
            placeholder: "Local da leitura",
            opcoes: opcoesLocaisLegionella
        },

        {
            id: "temp_quente",
            tipo: "number",
            placeholder: "Temp. Máxima (°C)",
            step: "0.1"
        },

        {
            id: "temp_fria",
            tipo: "number",
            placeholder: "Temp. Mínima (°C)",
            step: "0.1"
        },

        {
            id: "cloro",
            tipo: "number",
            placeholder: "Cloro (mg/L)",
            step: "0.01"
        },

        {
            id: "ph",
            tipo: "number",
            placeholder: "pH",
            step: "0.01"
        },

        // GAT 1

        {
            id: "gat1_caldeira1",
            tipo: "number",
            label: "GAT 1",
            placeholder: "GAT 1 - Caldeira 1",
            step: "0.1"
        },

        {
            id: "gat1_caldeira2",
            tipo: "number",
            placeholder: "GAT 1 - Caldeira 2",
            step: "0.1"
        },

        {
            id: "gat1_saida",
            tipo: "number",
            placeholder: "GAT 1 - Saída",
            step: "0.1"
        },

        {
            id: "gat1_retorno1",
            tipo: "number",
            placeholder: "GAT 1 - Retorno 1",
            step: "0.1"
        },

        {
            id: "gat1_retorno2",
            tipo: "number",
            placeholder: "GAT 1 - Retorno 2",
            step: "0.1"
        },

        {
            id: "gat1_agua",
            tipo: "number",
            placeholder: "GAT 1 - Água",
            step: "0.1"
        },

        // GAT 2

        {
            id: "gat2_caldeira1",
            tipo: "number",
            label: "GAT 2",
            placeholder: "GAT 2 - Caldeira 1",
            step: "0.1"
        },

        {
            id: "gat2_caldeira2",
            tipo: "number",
            placeholder: "GAT 2 - Caldeira 2",
            step: "0.1"
        },

        {
            id: "gat2_saida",
            tipo: "number",
            placeholder: "GAT 2 - Saída",
            step: "0.1"
        },

        {
            id: "gat2_retorno1",
            tipo: "number",
            placeholder: "GAT 2 - Tanque 1",
            step: "0.1"
        },

        {
            id: "gat2_retorno2",
            tipo: "number",
            placeholder: "GAT 2 - Tanque 2",
            step: "0.1"
        },

        {
            id: "gat2_agua",
            tipo: "number",
            placeholder: "GAT 2 - Água",
            step: "0.1"
        }

    ],


    salvar: async dados => {

        const resposta = await fetch("php/salvar_apontamento_legionella.php", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(dados)

        });

        const textoResposta = await resposta.text();

        let resultado;

        try {

            resultado = JSON.parse(textoResposta);

        } catch (erro) {

            console.error(
                "Resposta inválida do PHP ao salvar Legionella:",
                textoResposta
            );

            throw new Error(
                "O PHP retornou uma resposta inválida. Confira o Console."
            );

        }

        if (!resposta.ok || !resultado.success) {

            throw new Error(
                resultado.message ||
                resultado.error ||
                "Erro ao salvar medição."
            );

        }

        modalGatman.fechar();

        mostrarMensagem("Medição de Legionella salva!");

        await carregarHistoricoLegionella();

    }


};


function abrirModalLegionella() {
    modalGatman.abrir(configModalLegionella);
}
// =====================================================
// CARREGAR DADOS DA TABELA
// =====================================================



async function carregarHistoricoLegionella() {

    const container = document.getElementById("historico");

    if (!container) return;

    container.innerHTML = "Carregando...";

    try {

        const res = await fetch("php/historico_legionella.php");
        const json = await res.json();

        if (!json.success) {
            container.innerHTML = "Erro ao carregar dados.";
            return;
        }

        const dados = (json.dados || []).map(item => ({
            ...item,
            data: item.data_original || (item.data ? item.data.split(" ")[0] : null)
        }));

        if (dados.length === 0) {
            container.innerHTML = "Nenhum registro encontrado.";
            return;
        }

        // Ordena os registros por data
        dados.sort((a, b) => a.data.localeCompare(b.data));

        // Organiza os registros por dia
        const registrosPorData = new Map(
            dados.map(item => [item.data, item])
        );

        // Gera os dias do histórico, incluindo as folgas
        const primeiraData = new Date(dados[0].data + "T12:00:00");
        const ultimaData = new Date(dados[dados.length - 1].data + "T12:00:00");

        const linhas = [];

        for (
            let data = new Date(primeiraData);
            data <= ultimaData;
            data.setDate(data.getDate() + 1)
        ) {

            const dataISO = [
                data.getFullYear(),
                String(data.getMonth() + 1).padStart(2, "0"),
                String(data.getDate()).padStart(2, "0")
            ].join("-");

            const item = registrosPorData.get(dataISO);

            // Dia sem medição
            if (!item) {

                linhas.push(`
                    <tr class="folga">

                        <td>${formatarDataBR(dataISO)}</td>
                        <td>Folga</td>
                        ${Array(20).fill("<td></td>").join("")}

                    </tr>
                `);

                continue;
            }

            // Registro real
            linhas.push(`
                <tr data-id="${item.id}">

                    <td class="editavel" data-coluna="data">
                        ${formatarDataBR(item.data)}
                    </td>

                    <td>
                        ${item.usuario_nome || "-"}
                    </td>

                    <td class="editavel" data-coluna="quarto">
                        ${item.quarto || "-"}
                    </td>

                    <td class="editavel" data-coluna="temp_quente">
                        ${item.temp_quente ?? "-"}
                    </td>

                    <td class="editavel" data-coluna="temp_fria">
                        ${item.temp_fria ?? "-"}
                    </td>

                    <td class="editavel" data-coluna="cloro">
                        ${item.cloro ?? "-"}
                    </td>

                    <td class="editavel" data-coluna="ph">
                        ${item.ph ?? "-"}
                    </td>

                    <td class="editavel" data-coluna="gat1_caldeira1">
                        ${item.gat1_caldeira1 ?? "-"}
                    </td>

                    <td class="editavel" data-coluna="gat1_caldeira2">
                        ${item.gat1_caldeira2 ?? "-"}
                    </td>

                    <td class="editavel" data-coluna="gat1_saida">
                        ${item.gat1_saida ?? "-"}
                    </td>

                    <td class="editavel" data-coluna="gat1_retorno1">
                        ${item.gat1_retorno1 ?? "-"}
                    </td>

                    <td class="editavel" data-coluna="gat1_retorno2">
                        ${item.gat1_retorno2 ?? "-"}
                    </td>

                    <td>
                        ${item.media_retorno_gat1 ?? "-"}
                    </td>

                    <td class="editavel" data-coluna="gat1_agua">
                        ${item.gat1_agua ?? "-"}
                    </td>

                    <td class="editavel" data-coluna="gat2_caldeira1">
                        ${item.gat2_caldeira1 ?? "-"}
                    </td>

                    <td class="editavel" data-coluna="gat2_caldeira2">
                        ${item.gat2_caldeira2 ?? "-"}
                    </td>

                    <td class="editavel" data-coluna="gat2_saida">
                        ${item.gat2_saida ?? "-"}
                    </td>

                    <td class="editavel" data-coluna="gat2_retorno1">
                        ${item.gat2_retorno1 ?? "-"}
                    </td>

                    <td class="editavel" data-coluna="gat2_retorno2">
                        ${item.gat2_retorno2 ?? "-"}
                    </td>

                    <td>
                        ${item.media_retorno_gat2 ?? "-"}
                    </td>

                    <td class="editavel" data-coluna="gat2_agua">
                        ${item.gat2_agua ?? "-"}
                    </td>

                    <td class="editavel" data-coluna="obs">
                        ${item.obs || "-"}
                    </td>

                </tr>
            `);

        }

        // Mais recentes primeiro
        linhas.reverse();

        container.innerHTML = `
            <div class="card-conteudo">

                <div class="barra-tabela">

                    <div class="busca-tabela">
                        <i class="fa-solid fa-magnifying-glass"></i>

                        <input
                            type="search"
                            id="buscaLegionella"
                            placeholder="Pesquisar..."
                            aria-label="Pesquisar na tabela"
                        >
                    </div>

                    <div class="acoes-tabela" id="acoesLegionella"></div>

                </div>

                <div id="filtrosGatman" class="filtros-gatman"></div>

                <div class="tabela-container">

                    <table class="tabela-gatman" data-titulo="Histórico de Legionella">

                        <thead>
                            <tr>
                                <th>Data</th>
                                <th>Usuário</th>
                                <th>Quarto / Local</th>
                                <th>Temp. Quente</th>
                                <th>Temp. Fria</th>
                                <th>Cloro</th>
                                <th>pH</th>
                                <th>GAT1 Caldeira 1</th>
                                <th>GAT1 Caldeira 2</th>
                                <th>GAT1 Saída</th>
                                <th>GAT1 Retorno 1</th>
                                <th>GAT1 Retorno 2</th>
                                <th>GAT1 Média</th>
                                <th>GAT1 Água</th>
                                <th>GAT2 Caldeira 1</th>
                                <th>GAT2 Caldeira 2</th>
                                <th>GAT2 Saída</th>
                                <th>GAT2 Tanque 1</th>
                                <th>GAT2 Tanque 2</th>
                                <th>GAT2 Média</th>
                                <th>GAT2 Água</th>
                                <th>Observações</th>
                            </tr>
                        </thead>

                        <tbody>
                            ${linhas.join("")}
                        </tbody>

                    </table>

                </div>

            </div>
        `;

        // DataTables
        tabelaLegionella = new DataTable(".tabela-gatman", {

            layout: {
                topStart: null,
                topEnd: null,
                bottomStart: "info",
                bottomEnd: "paging"
            },

            buttons: [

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
                    title: "Histórico de Legionella",
                    attr: {
                        title: "Imprimir registros"
                    },
                    exportOptions: {
                        columns: ":visible",
                        modifier: {
                            search: "applied"
                        }
                    }
                },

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
                    title: "Histórico de Legionella",
                    attr: {
                        title: "Registros em Excel"
                    },
                    exportOptions: {
                        columns: ":visible",
                        modifier: {
                            search: "applied"
                        }
                    }
                }

            ]

        });

        // Botões na barra superior
        tabelaLegionella
            .buttons()
            .container()
            .appendTo("#acoesLegionella");

        // Busca personalizada
        document
            .getElementById("buscaLegionella")
            .addEventListener("input", function () {
                tabelaLegionella.search(this.value).draw();
            });

        // Filtros
        filtrosGatman.iniciar({

            container: "#filtrosGatman",
            tabela: tabelaLegionella,

            filtros: [

                { tipo: "periodo", coluna: 0 },
                { tipo: "intervalo", coluna: 0 },
                { tipo: "mes", coluna: 0 },
                { tipo: "ano", coluna: 0 },
                { tipo: "usuario", coluna: 1 },
                { tipo: "local", coluna: 2 }

            ]

        });

        // DataGrid
        dataGrid.init(configLegionella);

        // Seleção de linhas
        selecaoTabela.init({

            tabela: ".tabela-gatman",
            barraContextual: "#barraContextual",
            contador: "#contadorSelecionados",
            botaoExcluir: "#btnExcluirSelecionados",
            botaoFechar: "#btnFecharContextual",

            excluir: ids => {

                excluirRegistros({
                    ids,
                    url: "php/excluir_legionella.php",
                    mensagem: "medições",
                    recarregar: carregarHistoricoLegionella
                });

            }

        });

    } catch (err) {

        console.error(err);
        container.innerHTML = "Erro ao carregar histórico.";

    }

}



// =====================================================
// BREADCRUMB
// =====================================================

const configBreadcrumbLegionella = {

    container: ".breadcrumb-gatman",

    inicioUrl: "manutencoes.php",

    itens: [

        {
            nome: "Apontamentos",
            url: "apontamentos.php"
        },

        {
            nome: "Medidas de controle de legionella"
        }

    ]

};

// Conecta o botão Novo
document.addEventListener("DOMContentLoaded", () => {

    breadcrumbGatman.iniciar(configBreadcrumbLegionella);
    carregarHistoricoLegionella();

});