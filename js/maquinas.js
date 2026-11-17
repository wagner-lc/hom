function formatarNomeMaquina(codigo) {
    const nomes = {
        louca: "Máquina de lavar louça",
        frigorifico1: "Frigorífico da copa suja",
        frigorifico2: "Frigorífico da copa limpa",
        fiambre: "Máquina de cortar fiambre",
        sumo: "Máquina de sumo",
        gelo: "Máquina de gelo",
        cafe: "Máquina de café",
        pista: "Pista de gelo",
        rechaud: "Rechaud",
        lavar: "Máquina de lavar roupa",
        secar: "Máquina de secar roupa",
        novo: "Novo",
        bom: "Bom",
        ruim: "Ruim",
        manutencao: "Atenção Necessária"
    };

    return nomes[codigo] || codigo;
}
function formatarStatus(codigo) {
    const nomes = {
        novo: "Novo",
        bom: "Bom",
        ruim: "Ruim",
        manutencao: "Atenção Necessária"
    };

    return nomes[codigo] || codigo;
}

function formatarManutencao(codigo){
	const nomes = {
        geral: "Manutenção geral",
        outro: "Outro"
    };
	return nomes[codigo] || codigo;
}



// Conecta o botão Novo
document.addEventListener("DOMContentLoaded", () => {

    breadcrumbGatman.iniciar(configBreadcrumbMaquinas);
    carregarHistoricoMaquinas();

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

let dadosHistoricoMaquinas = [];
let maquinaSelecionada = "louca";
let tabelaMaquinas = null;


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
// CARREGAR HISTÓRICO
// ==========================================

async function carregarHistoricoMaquinas() {

    const container = document.getElementById("conteudoHistoricoMaquinas");

    if (!container) return;

    container.innerHTML = "Carregando...";

    try {

        const res = await fetch("php/historico_maquinas.php");
        const json = await res.json();

        if (!json.success) {
            container.innerHTML = "Erro ao carregar dados.";
            return;
        }

        // Normaliza os dados recebidos
        dadosHistoricoMaquinas = (json.dados || []).map(item => ({
            ...item,
            data: item.data ? item.data.split(" ")[0] : null,

            // O banco utiliza "observacoes",
            // mas o DataGrid utiliza "obs".
            obs: item.observacoes || ""
        }));

        // Mantém todos os anexos disponíveis para a galeria
        imagens = dadosHistoricoMaquinas.filter(item => item.imagem);

        // Configura o seletor global
        seletorGatman.iniciar({

            container: "#seletorMaquinas",

            opcoes: Object.entries(maquinasHistorico).map(
                ([id, maquina]) => ({
                    id,
                    label: maquina.card,
                    icone: maquina.icone
                })
            ),

            selecionado: maquinaSelecionada,

            aoSelecionar: maquina => {
                selecionarMaquinaHistorico(maquina);
            }

        });

        // Exibe a máquina selecionada
        selecionarMaquinaHistorico(maquinaSelecionada);

    } catch (err) {

        console.error(err);
        container.innerHTML = "Erro ao carregar histórico.";

    }

}



// ==========================================
// SELECIONAR MÁQUINA
// ==========================================

function selecionarMaquinaHistorico(maquina) {

    if (!maquinasHistorico[maquina]) return;

    maquinaSelecionada = maquina;

    seletorGatman.selecionar(
        "#seletorMaquinas",
        maquina,
        false
    );

    // Atualiza o título
    const titulo = document.getElementById("tituloMaquinaHistorico");

    if (titulo) {
        titulo.textContent = maquinasHistorico[maquina].nome;
    }

    // Filtra os registros da máquina selecionada
    const dados = dadosHistoricoMaquinas.filter(item =>
        item.maquina === maquina
    );

    // Monta a tabela correspondente
    renderizarHistoricoMaquinas(dados);

}


// ==========================================
// RENDERIZAR HISTÓRICO DA MÁQUINA
// ==========================================

function renderizarHistoricoMaquinas(dados) {

    const container = document.getElementById("conteudoHistoricoMaquinas");

    if (!container) return;

    // Destrói a instância anterior do DataTable
    if (tabelaMaquinas) {

        tabelaMaquinas.destroy();
        tabelaMaquinas = null;

    }

    const tituloTabela = maquinasHistorico[maquinaSelecionada].titulo;

    const linhas = dados.map(item => {

        const indiceGaleria = imagens.findIndex(
            imagem => String(imagem.id) === String(item.id)
        );

        return `
            <tr data-id="${item.id}">

                <td class="editavel" data-coluna="data">
                    ${item.data ? formatarDataBR(item.data) : "-"}
                </td>

                <td class="editavel" data-coluna="temperatura">
                    ${item.temperatura || "-"}
                </td>

                <td class="editavel" data-coluna="status">
                    ${formatarStatus(item.status)}
                </td>

                <td class="editavel" data-coluna="manutencao">
                    ${formatarManutencao(item.manutencao)}
                </td>

                <td>
                    ${item.usuario || "-"}
                </td>

                <td class="editavel" data-coluna="obs">
                    ${item.obs || "-"}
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
                                    onclick="adicionarFotoMaquinas(${Number(item.id)})"
                                >
                                    <i class="fa-solid fa-camera"></i>
                                </button>`

                                : `<span class="sem-anexo">Sem anexo</span>`
                    }

                </td>

            </tr>
        `;

    }).join("");


    // Cria a tabela
    container.innerHTML = `

        <div class="card-conteudo">

            <div class="barra-tabela">

                <div class="busca-tabela">

                    <i class="fa-solid fa-magnifying-glass"></i>

                    <input
                        type="search"
                        id="buscaMaquinas"
                        placeholder="Pesquisar..."
                        aria-label="Pesquisar na tabela"
                    >

                </div>

                <div class="acoes-tabela" id="acoesMaquinas"></div>

            </div>

            <div id="filtrosGatman" class="filtros-gatman"></div>

            <div class="tabela-container">

                <table class="tabela-gatman" data-titulo="${tituloTabela}">

                    <thead>
                        <tr>
                            <th>Data</th>
                            <th>Temperatura</th>
                            <th>Status</th>
                            <th>Manutenção</th>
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


    // Inicializa as ferramentas da tabela
    inicializarTabelaMaquinas(tituloTabela);

}


// ==========================================
// INICIALIZAR DATATABLE
// ==========================================

function inicializarTabelaMaquinas(tituloTabela) {

    tabelaMaquinas = new DataTable(".tabela-gatman", {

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

                title: tituloTabela,

                attr: {
                    title: "Imprimir registros"
                },

                exportOptions: {
                    columns: [0, 1, 2, 3, 4, 5],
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

                title: tituloExcelGatman(tituloTabela),

                attr: {
                    title: "Registros em Excel"
                },

                exportOptions: {
                    columns: [0, 1, 2, 3, 4, 5],
                    modifier: {
                        search: "applied"
                    }
                },
                customize: personalizarPlanilhaGatman

            }

        ]

    });


    // Botões na barra superior personalizada
    tabelaMaquinas
        .buttons()
        .container()
        .appendTo("#acoesMaquinas");


    // Busca personalizada
    document
        .getElementById("buscaMaquinas")
        .addEventListener("input", function () {

            tabelaMaquinas.search(this.value).draw();

        });


    // Filtros
    filtrosGatman.iniciar({

        container: "#filtrosGatman",
        tabela: tabelaMaquinas,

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
                tipo: "status",
                coluna: 2
            },

            {
                tipo: "manutencao",
                coluna: 3
            },

            {
                tipo: "usuario",
                coluna: 4
            },

            {
                tipo: "anexo",
                coluna: 6
            }

        ]

    });


    // DataGrid
    dataGrid.init(configMaquinas);
    
    let excluindoMaquinas = false;
    
    // ==========================================
    // SELEÇÃO DE LINHAS
    // ==========================================

    selecaoTabela.init({

        tabela: ".tabela-gatman",
        barraContextual: "#barraContextual",
        contador: "#contadorSelecionados",
        botaoExcluir: "#btnExcluirSelecionados",
        botaoFechar: "#btnFecharContextual",

        excluir: async ids => {

            if (excluindoMaquinas) return;

            excluindoMaquinas = true;

            try {

                await excluirRegistros({

                    ids,
                    url: "php/excluir_maquinas.php",
                    mensagem: "registros",
                    recarregar: carregarHistoricoMaquinas

                });

            } finally {

                excluindoMaquinas = false;

            }

        }

    });
}



// =====================================================
// BREADCRUMB
// =====================================================

const configBreadcrumbMaquinas = {

    container: ".breadcrumb-gatman",

    inicioUrl: "index.php",

    itens: [

        {
            nome: "Apontamentos",
            url: "apontamentos.php"
        },

        {
            nome: "Inspeção de máquinas"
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
