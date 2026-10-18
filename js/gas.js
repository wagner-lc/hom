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
            label: "Data"
        },

        {
            id: "obs",
            tipo: "text",
            label: "Observações",
            placeholder: "Observações"
        },

        {
            id: "gas_gat1",
            tipo: "number",
            label: "GAT 1",
            placeholder: "Leitura do GAT 1"
        },

        {
            id: "gas_gat2",
            tipo: "number",
            label: "GAT 2",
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
                            text: "⚙ Filtros",
                            className: "btn-filtros-datatables",
                            action: function () {
                                filtrosGatman.alternar();
                            }
                        },

                        {
                            extend: "print",
                            text: "🖨",
                            title: "Leitura de Gás",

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
                            text: "📊",
                            title: "Leitura de Gás",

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
            excluirGas(ids);
        }
    });
    } catch (err) {
        console.error(err);
        container.innerHTML = 'Erro ao carregar histórico.';
    }
}

// =====================================================
// EXCLUIR DADOS
// =====================================================


window.excluirGas = function excluirGas(ids) {

    if (!Array.isArray(ids)) {
        ids = [ids];
    }

    if (ids.length === 0) {
        return;
    }

    const confirmar = confirm(
        ids.length === 1
            ? "Tem certeza que deseja excluir esta leitura?"
            : `Tem certeza que deseja excluir ${ids.length} leituras?`
    );

    if (!confirmar) {
        return;
    }

    console.log("IDs selecionados para excluir:", ids);

    fetch("php/excluir_gas.php", {
        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({
            ids: ids
        })
    })

    .then(response => response.text())

    .then(text => {

        console.log("Resposta bruta:", text);

        const data = JSON.parse(text);

        if (data.success) {

            mostrarMensagem(
                data.message || "Leituras excluídas com sucesso!",
                "sucesso"
            );

            carregarHistoricoGas();

        } else {

            mostrarMensagem(
                "Erro ao excluir: " +
                (data.error || data.message || "Erro desconhecido"),
                "erro"
            );
        }

    })

    .catch(error => {

        console.error("Erro:", error);

        mostrarMensagem(
            "Erro ao excluir leituras, por favor tente mais tarde!",
            "erro"
        );

    });
};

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
