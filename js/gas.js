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
            gas_gat1: item.gas_gat1 !== null && item.gas_gat1 !== '' ? Number(item.gas_gat1) : null,
            gas_gat2: item.gas_gat2 !== null && item.gas_gat2 !== '' ? Number(item.gas_gat2) : null,
            data: item.data // já vem no formato yyyy-mm-dd
        })).sort((a, b) => String(b.data).localeCompare(String(a.data)));

        // Consumo em cada intervalo: leitura atual menos a leitura mais antiga.
        dados.forEach((item, idx, arr) => {
            const anterior = arr[idx + 1];
            item.consumo_gat1 = (anterior && item.gas_gat1 !== null && anterior.gas_gat1 !== null)
                ? item.gas_gat1 - anterior.gas_gat1 : null;
            item.consumo_gat2 = (anterior && item.gas_gat2 !== null && anterior.gas_gat2 !== null)
                ? item.gas_gat2 - anterior.gas_gat2 : null;
        });

        const formatarConsumo = (consumo, consumoAnterior) => {
            if (consumo === null) return '<span class="gas-consumo-sem-dado">Sem leitura anterior</span>';
            const valor = new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 2 }).format(consumo);
            if (consumoAnterior === null) {
                return `<span class="gas-consumo-valor">${valor}</span><span class="gas-consumo-sem-dado">Sem comparação anterior</span>`;
            }
            if (consumo > consumoAnterior) {
                const diferenca = new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 2 }).format(consumo - consumoAnterior);
                return `<span class="gas-consumo-valor">${valor}</span><span class="gas-consumo-tendencia gas-consumo-alta" title="Gasto ${diferenca} maior que no intervalo anterior"><i class="fa-solid fa-arrow-up" aria-hidden="true"></i> Maior gasto</span>`;
            }
            if (consumo < consumoAnterior) {
                const diferenca = new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 2 }).format(consumoAnterior - consumo);
                return `<span class="gas-consumo-valor">${valor}</span><span class="gas-consumo-tendencia gas-consumo-baixa" title="Gasto ${diferenca} menor que no intervalo anterior"><i class="fa-solid fa-arrow-down" aria-hidden="true"></i> Menor gasto</span>`;
            }
            return `<span class="gas-consumo-valor">${valor}</span><span class="gas-consumo-tendencia gas-consumo-estavel" title="Mesmo gasto do intervalo anterior"><i class="fa-solid fa-equals" aria-hidden="true"></i> Igual</span>`;
        };

        const linhas = dados.map((item, indice) => {
            const anterior = dados[indice + 1];
            return `
                    <tr data-id="${item.id}">

                        <td class="editavel" data-coluna="data">
                            ${formatarDataBR(item.data)}
                        </td>

                        <td class="editavel" data-coluna="gas_gat1">
                            ${item.gas_gat1 !== null ? item.gas_gat1 : '-'}
                        </td>

                        <td class="gas-consumo-celula">
                            ${formatarConsumo(item.consumo_gat1, anterior?.consumo_gat1 ?? null)}
                        </td>

                        <td class="editavel" data-coluna="gas_gat2">
                            ${item.gas_gat2 !== null ? item.gas_gat2 : '-'}
                        </td>

                        <td class="gas-consumo-celula">
                            ${formatarConsumo(item.consumo_gat2, anterior?.consumo_gat2 ?? null)}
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
                                <th>Consumo GAT 1</th>
                                <th>GAT 2</th>
                                <th>Consumo GAT 2</th>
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


        // DataTables
        tabelaGas = tabelaGatman.iniciar({

            tabela: ".tabela-gatman",
            barraBotoes: "#acoesGas",
            busca: "#buscaGas",
            titulo: "Leituras de gás",
            orientacao: "portrait",

            filtros: {
                container: "#filtrosGatman",
                colunas: {
                    periodo: 0,
                    intervalo: 0,
                    mes: 0,
                    ano: 0,
                    usuario: 6
                }
            }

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

    inicioUrl: "index.php",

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

