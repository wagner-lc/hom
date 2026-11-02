// =====================================================
// CARREGA TABELA AO ABRIR A PÁGINA
// =====================================================

document.addEventListener('DOMContentLoaded', () => {
    breadcrumbGatman.iniciar(configBreadcrumbGas);
    carregarHistoricoGas();
});

// =====================================================
// ABASTECE O DATAGRID
// =====================================================
const configGas = {
    tabela: ".tabela-gatman",

    salvar: "php/salvar_gas.php",

    colunas: {

        data: {
            tipo: "date"
        },

        gas_gat1: {
            tipo: "texto",
        },

        gas_gat2: {
            tipo: "texto",
        },

        obs: {
            tipo: "texto"
        }

    }

};
let tabelaGas = null;

// =====================================================
// MODAL - CADASTRO
// =====================================================

const configModalGas = {

    titulo: "Nova leitura de gás",

    campos: [

        {
            id: "data",
            tipo: "date",
            label: ""
        },

        {
            id: "obs",
            tipo: "text",
            label: "",
            placeholder: "Observações"
        },

        {
            id: "gas_gat1",
            tipo: "number",
            label: "",
            placeholder: "Leitura do GAT 1"
        },

        {
            id: "gas_gat2",
            tipo: "number",
            label: "",
            placeholder: "Leitura do GAT 2"
        }

    ],

    salvar: async dados => {

        try {

            const resposta = await fetch(
                "php/salvar_gas.php",
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/x-www-form-urlencoded"
                    },

                    body: new URLSearchParams(dados)
                }
            );

            const resultado = await resposta.json();

            if (!resultado.success) {

                console.error(
                    "Erro ao salvar:",
                    resultado.message
                );

                return;
            }

            console.log(
                "Nova leitura salva com sucesso!"
            );
            mostrarMensagem("Leitura salva!")
            modalGatman.fechar();

            carregarHistoricoGas();

        } catch (erro) {

            console.error(
                "Erro ao salvar leitura:",
                erro
            );

        }

    }

};

// =====================================================
// MODAL - ABRIR
// =====================================================

function abrirModalGas() {

    modalGatman.abrir(configModalGas);

}

// =====================================================
// CARREGAR DADOS DA TABELA
// =====================================================

async function carregarHistoricoGas() {
    const container = document.getElementById('historicoGas');
    container.innerHTML = 'Carregando...';

    try {
        const res = await fetch('php/historico_gas.php');
        const json = await res.json();

        if (!json.success) {
            container.innerHTML = 'Erro ao carregar dados.';
            return;
        }

        const dados = json.dados.map(item => ({
            ...item,
            gas_gat1: item.gas_gat1 !== null ? parseInt(item.gas_gat1) : null,
            gas_gat2: item.gas_gat2 !== null ? parseInt(item.gas_gat2) : null,
            data: item.data // já vem no formato yyyy-mm-dd
        }));

        // calcular consumo comparando com o próximo (mais antigo)
        dados.forEach((item, idx, arr) => {
            const anterior = arr[idx + 1];
            item.consumo_gat1 = (anterior && item.gas_gat1 !== null && anterior.gas_gat1 !== null)
                ? item.gas_gat1 - anterior.gas_gat1 : null;
            item.consumo_gat2 = (anterior && item.gas_gat2 !== null && anterior.gas_gat2 !== null)
                ? item.gas_gat2 - anterior.gas_gat2 : null;
        });

        const linhas = dados.map(item => {
                        return `
                    <tr data-id="${item.id}">

                        <td class="editavel" data-coluna="data">
                            ${formatarDataBR(item.data)}
                        </td>

                        <td class="editavel" data-coluna="gas_gat1">
                            ${item.gas_gat1 !== null ? item.gas_gat1 : '-'}
                        </td>

                        <td class="editavel" data-coluna="gas_gat2">
                            ${item.gas_gat2 !== null ? item.gas_gat2 : '-'}
                        </td>

                        <td class="editavel" data-coluna="obs">
                            ${item.obs || '-'}
                        </td>

                        <td>
                            ${item.usuario_nome || '-'}
                        </td>

                    </tr>
                
        `}).join('');
        container.innerHTML = `
            <div class="card-conteudo">

                <div class="barra-tabela">

                    <div class="busca-tabela">
                        <i class="fa-solid fa-magnifying-glass"></i>
                        <input
                            type="search"
                            id="buscaGas"
                            placeholder="Pesquisar..."
                            aria-label="Pesquisar na tabela"
                        >
                    </div>

                    <div class="acoes-tabela" id="acoesGas"></div>

                </div>

                <div id="filtrosGatman" class="filtros-gatman"></div>

                <div class="tabela-container">

                    <table class="tabela-gatman" data-titulo="Leitura de gás">
                        <thead>
                            <tr>
                                <th>Data</th>
                                <th>GAT 1</th>
                                <th>GAT 2</th>
                                <th>Observações</th>
                                <th>Usuário</th>
                            </tr>
                        </thead>

                        <tbody>
                            ${linhas}
                        </tbody>
                    </table>

                </div>

            </div>
        `;


        tabelaGas = new DataTable(".tabela-gatman", {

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
                            title: "Leitura de Gás",
                            attr: {
                                title: "Imprimir registros"
                            },

                            exportOptions: {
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
                                        border-bottom:2px solid #007bff;
                                    ">
                                        <div style="
                                            width:46px;
                                            height:46px;
                                            display:flex;
                                            align-items:center;
                                            justify-content:center;
                                            border-radius:10px;
                                            background:#007bff;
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
                                            ">Leitura de Gás</div>
                                        </div>
                                    </div>
                                `;

                                doc.body.prepend(cabecalho);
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
                                            <path d="m5.5 11 2 2m0-2-2 2"
                                                fill="none"
                                                stroke="currentColor"
                                                stroke-width="1.5"
                                                stroke-linecap="round"/>
                                        </svg>
                                    </span>
                                    `,
                            title: "Leitura de Gás",
                            attr: {
                                title: "Registros em Excel"
                            },

                            exportOptions: {
                                modifier: {
                                    search: "applied"
                                }
                            }
                        }
                    ]

        });

        
        /* Colocar os botões na barra superior personalizada */
        tabelaGas.buttons().container().appendTo("#acoesGas");

        /* Ligar a busca personalizada ao DataTables */
        document.getElementById("buscaGas").addEventListener("input", function () {
            tabelaGas.search(this.value).draw();
        });


        filtrosGatman.iniciar({
            container: "#filtrosGatman",
            tabela: tabelaGas,

            filtros: [
                {
                    tipo: "periodo",
                    coluna: 0
                },
                
                {
                    tipo: "intervalo",
                    coluna: 0
                },

                {
                    tipo: "mes",
                    coluna: 0
                },

                {
                    tipo: "ano",
                    coluna: 0
                },
                {
                    tipo: "usuario",
                    coluna: 4
                }
            ]
        });
    
    dataGrid.init(configGas);
    
    selecaoTabela.init({
        tabela: ".tabela-gatman",
        barraContextual: "#barraContextual",
        contador: "#contadorSelecionados",
        botaoExcluir: "#btnExcluirSelecionados",
        botaoFechar: "#btnFecharContextual",
        excluir: ids => {
            console.log("IDS DA SELEÇÃO:", ids);

            excluirRegistros({
                ids,
                url: "php/excluir_gas.php",
                mensagem: "leituras",
                recarregar: carregarHistoricoGas
            });

        }
    });
    } catch (err) {
        console.error(err);
        container.innerHTML = 'Erro ao carregar histórico.';
    }
}

// =====================================================
// BREADCRUMB
// =====================================================

const configBreadcrumbGas = {

    container: ".breadcrumb-gatman",

    inicioUrl: "manutencoes.php",

    itens: [

        {
            nome: "Apontamentos",
            url: "apontamentos.php"
        },

        {
            nome: "Leitura de Gás"
        }

    ]

};

