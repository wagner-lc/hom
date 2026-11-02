// Conecta o botão Novo
document.addEventListener("DOMContentLoaded", () => {

    breadcrumbGatman.iniciar(configBreadcrumbElevadores);
    carregarHistoricoElevadores();

});

// =====================================================
// ABASTECE O DATAGRID
// =====================================================
const configElevadores = {

    tabela: ".tabela-gatman",

    salvar: "php/editar_elevadores.php",

    colunas: {

        data: {
            tipo: "date"
        },

        tipo: {
            tipo: "select",
            opcoes: ["Preventiva", "Corretiva"]
        },

        local: {
            tipo: "select",
            opcoes: ["GAT 1", "GAT 2"]
        },

        motivo: {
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

let tabelaElevadores = null;

// =====================================================
// MODAL - CADASTRO
// =====================================================

const configModalElevadores = {

    titulo: "Nova manutenção de elevadores",

    campos: [

        {
            id: "data",
            tipo: "date",
            label: ""
        },

        
        {
            id: "tipo",
            tipo: "select",
            label: "",
            required: true,
            placeholder: "Selecione o tipo",
            opcoes: [
                { value: "preventiva", label: "Preventiva" },
                { value: "corretiva", label: "Corretiva" }
            ]
        },
        {
            id: "motivo",
            tipo: "text",
            label: "",
            placeholder: "Descreva o motivo da corretiva",
            required: true,
            mostrarQuando: {
                campo: "tipo",
                valor: "corretiva"
            }
        },
        {
            id: "local",
            tipo: "select",
            label: "",
            required: true,
            placeholder: "Selecione o elevador",
            opcoes: [
                { value: "gat1Elevador", label: "GAT 1" },
                { value: "gat2Elevador", label: "GAT 2" }
            ],
            mostrarQuando: {
                campo: "tipo",
                valor: "corretiva"
            }
        },

        {
            id: "tecnico",
            tipo: "text",
            label: "",
            placeholder: "Nome do técnico da Enor"
        },

        {
            id: "obs",
            tipo: "textarea",
            label: "",
            placeholder: "Observações"
        },

        
        {
            id: "fotoElevadores",
            tipo: "file",
            label: "Foto da manutenção",
            accept: "image/*"
        },

    
    ],



salvar: async dados => {
    const resposta = await fetch("php/salvar_elevadores.php", {
        method: "POST",
        body: dados
    });

    const textoResposta = await resposta.text();

    let resultado;

    try {
        resultado = JSON.parse(textoResposta);
    } catch (erro) {
        console.error(
            "Resposta inválida do PHP ao salvar elevadores:",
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
            "Erro ao salvar a manutenção."
        );
    }

    modalGatman.fechar();

    mostrarMensagem("Manutenção de elevadores salva!");

    await carregarHistoricoElevadores();
}



};


function abrirModalElevadores() {
    modalGatman.abrir(configModalElevadores);
}
// =====================================================
// CARREGAR DADOS DA TABELA
// =====================================================

function adicionarFotoElevadores(id) {

    const acoes = criarAcoesGaleriaGatman({

        admin: nivelAcesso === "admin",

        prefixo: "elevadores",

        substituir: "php/substituir_foto_elevadores.php",

        excluir: "php/excluir_foto_elevadores.php",

        atualizar: carregarHistoricoElevadores

    });

    acoes.onSubstituir({
        id: id,
        imagem: null
    });

}

async function carregarHistoricoElevadores() {

    const container = document.getElementById("historico");
    if (!container) return;

    container.innerHTML = "Carregando...";

    try {

        const res = await fetch("php/historico_elevadores.php");
        const json = await res.json();

        if (!json.success) {
            container.innerHTML = "Erro ao carregar dados.";
            return;
        }

        const dados = (json.dados || []).map(item => ({
            ...item,
            data: item.data ? item.data.split(" ")[0] : null
        }));

        if (dados.length === 0) {
            container.innerHTML = "Nenhum registro encontrado.";
            return;
        }

        // Mantém os dados necessários para a galeria existente
        imagens = dados.filter(item => item.imagem);

        const linhas = dados.map(item => {
            /*
            const indiceGaleria = imagens.findIndex(
                img => img.imagem === item.imagem
            );
            */
            const indiceGaleria = imagens.findIndex(
                imagem => String(imagem.id) === String(item.id)
            );

            return `
                <tr data-id="${item.id}">

                    <td class="editavel" data-coluna="data">
                        ${formatarDataBR(item.data)}
                    </td>

                    <td class="editavel" data-coluna="tipo">
                        ${mapaTipos[item.tipo] || item.tipo || "-"}
                    </td>

                    <td class="editavel" data-coluna="local">
                        ${mapaLocais[item.local] || item.local || "-"}
                    </td>

                    <td class="editavel" data-coluna="motivo">
                        ${item.motivo || "-"}
                    </td>

                    <td class="editavel" data-coluna="tecnico">
                        ${item.tecnico || "-"}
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
                                        onclick="adicionarFotoElevadores(${Number(item.id)})"
                                    >
                                        <i class="fa-solid fa-camera"></i>
                                    </button>`

                                    : `<span class="sem-anexo">Sem anexo</span>`
                        }

                    </td>

                </tr>
            `;

        }).join("");

        container.innerHTML = `
            <div class="card-conteudo">

                <div class="barra-tabela">

                    <div class="busca-tabela">
                        <i class="fa-solid fa-magnifying-glass"></i>

                        <input
                            type="search"
                            id="buscaElevadores"
                            placeholder="Pesquisar..."
                            aria-label="Pesquisar na tabela"
                        >
                    </div>

                    <div class="acoes-tabela" id="acoesElevadores"></div>

                </div>

                <div id="filtrosGatman" class="filtros-gatman"></div>

                <div class="tabela-container">

                    <table class="tabela-gatman" data-titulo="Manutenção de elevadores">

                        <thead>
                            <tr>
                                <th>Data</th>
                                <th>Tipo</th>
                                <th>Local</th>
                                <th>Motivo</th>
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

        tabelaElevadores = new DataTable(".tabela-gatman", {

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
                    title: "Manutenção de elevadores",
                    attr: {
                        title: "Imprimir registros"
                    },
                    exportOptions: {
                        columns: [0, 1, 2, 3, 4],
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
                                    ">Manutenção de elevadores</div>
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
                    title: "Manutenção de elevadores",
                    attr: {
                        title: "Registros em Excel"
                    },
                    exportOptions: {
                        columns: [0, 1, 2, 3, 4],
                        modifier: {
                            search: "applied"
                        }
                    }
                }

            ]

        });

        // Botões na barra superior personalizada
        tabelaElevadores
            .buttons()
            .container()
            .appendTo("#acoesElevadores");

        // Busca personalizada
        document
            .getElementById("buscaElevadores")
            .addEventListener("input", function () {
                tabelaElevadores.search(this.value).draw();
            });

        // Filtros
        filtrosGatman.iniciar({

            container: "#filtrosGatman",
            tabela: tabelaElevadores,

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
                    tipo: "tipo",
                    coluna: 1
                },

                {
                    tipo: "local",
                    coluna: 2
                },

                {
                    tipo: "usuario",
                    coluna: 5
                },
                
                {
                    tipo: "anexo",
                    coluna: 7
                }              
            ]

        });

        // DataGrid
        dataGrid.init(configElevadores);

        // Seleção de linhas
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
                    url: "php/excluir_elevadores.php",
                    mensagem: "manutenções",
                    recarregar: carregarHistoricoElevadores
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

const configBreadcrumbElevadores = {

    container: ".breadcrumb-gatman",

    inicioUrl: "manutencoes.php",

    itens: [

        {
            nome: "Apontamentos",
            url: "apontamentos.php"
        },

        {
            nome: "Manutenção de elevadores"
        }

    ]

};


function abrirPhotoSwipe(indice) {

    abrirGaleriaGatman(imagens, indice, {

        admin: nivelAcesso === "admin",

        ...criarAcoesGaleriaGatman({

            admin: nivelAcesso === "admin",

            prefixo: "elevador",

            substituir: "php/substituir_foto_elevadores.php",

            excluir: "/php/excluir_foto_elevadores.php",

            atualizar: carregarHistoricoElevadores

        })

    });

}