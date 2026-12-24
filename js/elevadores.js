// Conecta o botão Novo
document.addEventListener("DOMContentLoaded", () => {

    breadcrumbHOM.iniciar(configBreadcrumbElevadores);
    carregarHistoricoElevadores();

});

// =====================================================
// ABASTECE O DATAGRID
// =====================================================
const configElevadores = {

    tabela: ".tabela-hom",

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
            opcoes: [{ value: "Elevador 1", label: "Elevador 1" }, { value: "Elevador 2", label: "Elevador 2" }]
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
                { value: "gat1Elevador", label: "Elevador 1" },
                { value: "gat2Elevador", label: "Elevador 2" }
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

    modalHOM.fechar();

    mostrarMensagem("Manutenção de elevadores salva!");

    await carregarHistoricoElevadores();
}



};


function abrirModalElevadores() {
    modalHOM.abrir(configModalElevadores);
}
// =====================================================
// CARREGAR DADOS DA TABELA
// =====================================================

function adicionarFotoElevadores(id) {

    const acoes = criarAcoesGaleriaHOM({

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

                <div id="filtrosHOM" class="filtros-hom"></div>

                <div class="tabela-container">

                    <table class="tabela-hom" data-titulo="Manutenção de elevadores">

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

        // DataTables
        tabelaElevadores = tabelaHOM.iniciar({

            tabela: ".tabela-hom",
            barraBotoes: "#acoesElevadores",
            busca: "#buscaElevadores",
            titulo: "Manutenção de elevadores",
            orientacao: "portrait",
            
            filtros: {
                container: "#filtrosHOM",
                colunas: {
                    periodo: 0,
                    intervalo: 0,
                    mes: 0,
                    ano: 0,
                    tipo: 1,
                    local: 2,
                    usuario: 5,
                    anexo: 7
                }
            }

        });

        // DataGrid
        dataGrid.init(configElevadores);

        // Seleção de linhas
        selecaoTabela.init({

            tabela: ".tabela-hom",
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

    container: ".breadcrumb-hom",

    inicioUrl: "index.php",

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

    abrirGaleriaHOM(imagens, indice, {

        admin: nivelAcesso === "admin",

        ...criarAcoesGaleriaHOM({

            admin: nivelAcesso === "admin",

            prefixo: "elevador",

            substituir: "php/substituir_foto_elevadores.php",

            excluir: "/php/excluir_foto_elevadores.php",

            atualizar: carregarHistoricoElevadores

        })

    });

}
