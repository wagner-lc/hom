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



// Conecta o botão Novo
document.addEventListener("DOMContentLoaded", () => {

    breadcrumbGatman.iniciar(configBreadcrumbFiltros);
    carregarHistoricoFiltros();

});

// =====================================================
// ABASTECE O DATAGRID
// =====================================================


const configMaquinas = {

    tabela: ".tabela-gatman",

    salvar: "php/editar_maquinas.php",

    colunas: {

        data: {
            tipo: "date"
        },

        status: {
            tipo: "select",
            opcoes: [
                { value: "novo", label: "Novo" },
                { value: "bom", label: "Bom" },
                { value: "ruim", label: "Ruim" },
                { value: "manutencao", label: "Atenção necessária" }
            ]
        },

        manutencao: {
            tipo: "select",
            opcoes: [
                { value: "outro", label: "📝 Outro" },
                { value: "geral", label: "Limpeza geral" },
                { value: "condensadores", label: "Limpeza de condensadores" },
                { value: "tomada", label: "Reparo na tomada" }
            ]
        },

        obs: {
            tipo: "texto"
        },

        temperatura: {
            tipo: "number"
        },

        outroManutencao: {
            tipo: "text"
        }

    }

};


// =====================================================
// MODAL - CADASTRO DE MÁQUINAS
// =====================================================

const configModalMaquinas = {

    titulo: "Nova inspeção de máquina",

    campos: [

        {
            id: "data",
            tipo: "date",
            required: true
        },

        {
            id: "status",
            tipo: "select",
            required: true,
            placeholder: "Selecione o status",
            opcoes: [
                { value: "novo", label: "Novo" },
                { value: "bom", label: "Bom" },
                { value: "ruim", label: "Ruim" },
                { value: "manutencao", label: "Atenção necessária" }
            ]
        },

        {
            id: "manutencao",
            tipo: "select",
            required: true,
            placeholder: "Selecione a manutenção",
            opcoes: [
                { value: "geral", label: "Limpeza geral" },
                { value: "condensadores", label: "Limpeza de condensadores" },
                { value: "tomada", label: "Reparo na tomada" },
                { value: "outro", label: "📝 Outro" }
            ],
            outro: {
                valor: "outro",
                placeholder: "Descreva a manutenção"
            }
        },

        {
            id: "temperatura",
            tipo: "number",
            placeholder: "Informe a temperatura"
        },

        {
            id: "obs",
            tipo: "textarea",
            placeholder: "Observações da inspeção"
        },

        {
            id: "fotoMaquinas",
            tipo: "file",
            label: "Foto da inspeção",
            accept: "image/*"
        }

    ],

    salvar: async dados => {

        // Identifica a máquina selecionada no histórico
        const maquina = maquinaSelecionada;

        if (!maquina || !maquinasHistorico[maquina]) {
            throw new Error("Selecione uma máquina antes de cadastrar.");
        }

        // Acrescenta a máquina ao FormData
        dados.set("maquina", maquina);

        const resposta = await fetch("php/salvar_maquinas.php", {
            method: "POST",
            body: dados
        });

        const textoResposta = await resposta.text();

        let resultado;

        try {
            resultado = JSON.parse(textoResposta);
        } catch (erro) {

            console.error(
                "Resposta inválida do PHP ao salvar máquinas:",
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
                "Erro ao salvar a inspeção da máquina."
            );

        }

        modalGatman.fechar();

        mostrarMensagem("Inspeção salva com sucesso!");

        await carregarHistoricoMaquinas();

}

};

function abrirModalMaquinas() {
    modalGatman.abrir(configModalMaquinas);
}

// =====================================================
// CARREGAR DADOS DA TABELA
// =====================================================


function adicionarFotoMaquinas(id) {

    const acoes = criarAcoesGaleriaGatman({

        admin: nivelAcesso === "admin",

        prefixo: "maquinas",

        substituir: "php/substituir_foto_maquinas.php",

        excluir: "php/excluir_foto_maquinas.php",

        atualizar: carregarHistoricoMaquinas

    });

    acoes.onSubstituir({
        id: id,
        imagem: null
    });

}

// ==========================================
// HISTÓRICO DE MÁQUINAS
// ==========================================

let dadosHistoricoFiltros = [];
let ciclosHistoricoFiltros = [];
let tabelaFiltros = null;


const maquinasHistorico = {

    louca: {
        nome: "Máquina de lavar louça",
        titulo: "Inspeção da máquina de lavar louça",
        card: "Louça",
        icone: "fa-solid fa-utensils"
    },

    frigorifico1: {
        nome: "Frigorífico da copa suja",
        titulo: "Inspeção do frigorífico da copa suja",
        card: "Frigorífico 1",
        icone: "fa-solid fa-snowflake"
    },

    frigorifico2: {
        nome: "Frigorífico da copa limpa",
        titulo: "Inspeção do frigorífico da copa limpa",
        card: "Frigorífico 2",
        icone: "fa-solid fa-snowflake"
    },

    fiambre: {
        nome: "Máquina de cortar fiambre",
        titulo: "Inspeção da máquina de cortar fiambre",
        card: "Fiambre",
        icone: "fa-solid fa-bacon"
    },

    sumo: {
        nome: "Máquina de sumo",
        titulo: "Inspeção da máquina de sumo",
        card: "Sumo",
        icone: "fa-solid fa-glass-water"
    },

    gelo: {
        nome: "Máquina de gelo",
        titulo: "Inspeção da máquina de gelo",
        card: "Gelo",
        icone: "fa-solid fa-cubes"
    },

    cafe: {
        nome: "Máquina de café",
        titulo: "Inspeção da máquina de café",
        card: "Café",
        icone: "fa-solid fa-mug-hot"
    },

    pista: {
        nome: "Pista de gelo",
        titulo: "Inspeção da pista de gelo",
        card: "Pista",
        icone: "fa-solid fa-temperature-arrow-down"
    },

    rechaud: {
        nome: "Rechaud",
        titulo: "Inspeção do rechaud",
        card: "Rechaud",
        icone: "fa-solid fa-fire-burner"
    },

    lavar: {
        nome: "Máquina de lavar roupa",
        titulo: "Inspeção da máquina de lavar roupa",
        card: "Lavar roupa",
        icone: "fa-solid fa-soap"
    },

    secar: {
        nome: "Máquina de secar roupa",
        titulo: "Inspeção da máquina de secar roupa",
        card: "Secar roupa",
        icone: "fa-solid fa-wind"
    }

};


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
        DataTable.isDataTable(".tabela-gatman")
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

            <div class="tabela-container">

                <table class="tabela-gatman"
                    data-titulo="Troca de filtros HVAC">

                    <thead>
                        <tr>
                            <th>Local</th>
    `;

    // Cabeçalho dos ciclos
    ciclosOrdenados.forEach(ciclo => {

        html += `
            <th>
                ${ciclo.data_inicio_formatada}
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

    inicializarTabelaFiltros("Troca de filtros HVAC");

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
    if (DataTable.isDataTable(".tabela-gatman")) {
        new DataTable(".tabela-gatman").destroy();
    }

    tabelaFiltros = new DataTable(".tabela-gatman", {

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

                title: tituloTabela,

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

        tabela: ".tabela-gatman",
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

    inicioUrl: "manutencoes.php",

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

            prefixo: "maquinas",

            substituir: "php/substituir_foto_maquinas.php",

            excluir: "/php/excluir_foto_maquinas.php",

            atualizar: carregarHistoricoMaquinas

        })

    });

}
