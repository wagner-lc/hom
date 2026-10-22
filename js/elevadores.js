// Conecta o botão Novo
document.addEventListener("DOMContentLoaded", () => {

    breadcrumbGatman.iniciar(configBreadcrumbElevadores);
    carregarHistoricoElevadores();

});

function mostrarSecao(secao) {
    document.getElementById('cadastro').style.display = secao === 'cadastro' ? 'block' : 'none';
    document.getElementById('historico').style.display = secao === 'historico' ? 'block' : 'none';

    const botoes = document.querySelectorAll('.top-bar button');
    botoes.forEach(btn => btn.classList.remove('active'));

    const ativo = secao === 'cadastro' ? botoes[0] : botoes[1];
    ativo.classList.add('active');

    if (secao === 'historico') {
        carregarHistoricoElevadores();
    }
}

/* Campos extras Corretiva */
function mostrarCamposExtras() {
    const tipo = document.getElementById("tipoElevadores").value;
    const divCorretiva = document.getElementById("camposCorretiva");
    divCorretiva.style.display = (tipo === "corretiva") ? "block" : "none";
}

/*Salvar */
async function salvarInspecao() {
    const data = document.getElementById("data").value;
    const tipo = document.getElementById("tipoElevadores").value;
    const motivo = document.getElementById("motivo")?.value || "";
    const local = document.getElementById("localElevadores")?.value || "";
    const obs = document.getElementById("obs")?.value || "";
    const fotoInput = document.getElementById("fotoElevadores");

if (!tipo) {
    mostrarMensagem("Selecione o tipo de inspeção!", "erro");
    return;
}

// Se for corretiva, motivo e empresa são obrigatórios
if (tipo === "corretiva") {
    if (!motivo.trim()) {
        mostrarMensagem("Por favor preencha os campos Motivo e Local", "erro");
        return;
    }
    if (!local.trim()) {
        mostrarMensagem("Por favor preencha os campos Motivo e Local", "erro");
        return;
    }
}

    const formData = new FormData();
    formData.append("data", data);
    formData.append("tipo", tipo);
    formData.append("motivo", motivo);
    formData.append("local", local);
    formData.append("obs", obs);
    if (fotoInput.files && fotoInput.files[0]) {
        formData.append("fotoElevadores", fotoInput.files[0]);
    }

    try {
        const res = await fetch("php/salvar_elevadores.php", { method: "POST", body: formData });
        const json = await res.json();

        mostrarMensagem(json.message, json.success ? "sucesso" : "erro");

        if (json.success) {
            // limpa os campos
            document.getElementById("data").value = "";            
            document.getElementById("tipoElevadores").value = "";
            document.getElementById("motivo").value = "";
            document.getElementById("localElevadores").value = "";
            document.getElementById("obs").value = "";
            document.getElementById("camposCorretiva").style.display = "none";
            const fotoEl = document.getElementById("fotoElevadores");
            if (fotoEl) fotoEl.value = "";
            const imgPrev = document.getElementById("imageReview");
            if (imgPrev) imgPrev.src = "default.jpg";
            const form = document.getElementById("formCadastro");
            if (form) form.reset();

            // atualiza histórico
            carregarHistoricoElevadores();
        }
    } catch (err) {
        console.error(err);
        mostrarMensagem("Erro ao salvar registro.", "erro");
    }
}

function formatarDataCompleta(ymd) {
  if (!ymd) return '-';
  // ymd é "YYYY-MM-DD" ou "YYYY-MM-DD HH:MM:SS"
  const d = new Date(ymd);
  if (isNaN(d)) return ymd;
  const day = String(d.getDate()).padStart(2, '0');
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const year = d.getFullYear();
  return `${day}/${month}/${year}`;
}





async function editarElevadores(id) {
    const display = document.getElementById("editFormContainer");
    display.style.display = (display) ? "block" : "none";

    document.getElementById("editId").value = id;
    const acao = "buscar";
    
    const formData = new FormData();


    formData.append("acao", acao);
    formData.append("id", id);

    try {
        //Solicita os dados
        const res = await fetch("php/editar_elevadores.php", {method: "POST", body: formData});
        //Recebe os dados
        const json = await res.json();
        const editImagem = document.getElementById("editImageReview");
        editImagem.src = json.dados.imagem;        

        document.getElementById("editData").value = json.dados.data;
        document.getElementById("editTipoElevadores").value = json.dados.tipo;
        document.getElementById("editLocalElevadores").value = json.dados.local;
        document.getElementById("editMotivo").value = json.dados.motivo;
        document.getElementById("editObs").value = json.dados.obs;
        //document.getElementById("editImageReview") = editImagem;

    } catch (error) {
        console.error(error);
        mostrarMensagem("Erro ao salvar registro", "error");
    }
}

function fecharEditInspecao(){
    const form = document.getElementById("editFormContainer");
    if (form) form.style.display = "none";
    resetEditForm();
}
async function editSalvarInspecao() {
    const id = document.getElementById("editId").value;
    const data = document.getElementById("editData").value;
    const tipo = document.getElementById("editTipoElevadores").value;
    const motivo = document.getElementById("editMotivo")?.value || "";
    const local = document.getElementById("editLocalElevadores")?.value || "";
    const obs = document.getElementById("editObs")?.value || "";
    const imagem = document.getElementById("editFotoElevadores");
    const removerImagem = document.getElementById("removerImagem").value;
    const acao = "editar";

    if (!tipo) {
        mostrarMensagem("Selecione o tipo de inspeção!", "erro");
        return;
    }

    // Se for corretiva, motivo e empresa são obrigatórios
    if (tipo === "corretiva") {
        if (!motivo.trim()) {
            mostrarMensagem("Por favor preencha os campos Motivo e Local", "erro");
            return;
        }

        if (!local.trim()) {
            mostrarMensagem("Por favor preencha os campos Motivo e Local", "erro");
            return;
        }
    }

    const formData = new FormData();
    formData.append("id", id);
    formData.append("acao", acao);
    formData.append("data", data);
    formData.append("tipo", tipo);
    formData.append("motivo", motivo);
    formData.append("local", local);
    formData.append("obs", obs);
    formData.append("removerImagem", removerImagem);
    if (imagem.files && imagem.files[0]) {
        formData.append("editFotoElevadores", imagem.files[0]);
    }
    try {
        const res = await fetch("php/editar_elevadores.php", { method: "POST", body: formData});
        const json = await res.json();        
        mostrarMensagem(json.message, json.success ? "success" : "error");

        
        if (json.success) {
            // limpa os campos
            document.getElementById("editId").value = "";
            document.getElementById("editData").value = "";
            document.getElementById("editTipoElevadores").value = "";
            document.getElementById("editMotivo").value = "";
            document.getElementById("editLocalElevadores").value = "";
            document.getElementById("editObs").value = "";
            document.getElementById("removerImagem").value = "0";

            // atualiza histórico
            carregarHistoricoElevadores();
            fecharEditInspecao();
        }
    } catch (error) {
        console.error(error);
        mostrarMensagem("Erro ao salvar registro.", "error");
    }
}
function resetEditForm(){
    const form = document.getElementById("editFormContainer");

    const ids = [
        "editId",
        "editData",
        "editTipoElevadores",
        "editMotivo",
        "editLocalElevadores",
        "editObs",
        "editImageReview"
    ];

    ids.forEach(id => { const el = document.getElementById(id); if (el) el.value = "";}); 
}

/////////////////////////////////////////////////////2.0/////////////////////////////////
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
                {
                    value: "preventiva",
                    label: "Preventiva"
                },
                {
                    value: "corretiva",
                    label: "Corretiva"
                }
            ]
        },

        {
            id: "motivo",
            tipo: "text",
            label: "",
            placeholder: "Descreva o motivo",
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
                {
                    value: "gat1Elevador",
                    label: "GAT 1"
                },
                {
                    value: "gat2Elevador",
                    label: "GAT 2"
                }
            ],
            mostrarQuando: {
                campo: "tipo",
                valor: "corretiva"
            }
        },

        {
            id: "obs",
            tipo: "textarea",
            label: "",
            placeholder: "Observações"
        }

    ],

    salvar: async dados => {

        const resposta = await fetch("php/salvar_elevadores.php", {
            method: "POST",
            headers: {
                "Content-Type": "application/x-www-form-urlencoded"
            },
            body: new URLSearchParams(dados)
        });

        const resultado = await resposta.json();

        if (!resposta.ok || !resultado.success) {
            throw new Error(
                resultado.message ||
                resultado.mensagem ||
                "Não foi possível salvar a manutenção."
            );
        }

        modalGatman.fechar();

        mostrarMensagem("Manutenção de elevadores salva!");

    }

};


function abrirModalElevadores() {
    modalGatman.abrir(configModalElevadores);
}
// =====================================================
// CARREGAR DADOS DA TABELA
// =====================================================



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

            const indiceGaleria = imagens.findIndex(
                img => img.imagem === item.imagem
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

                    <td class="editavel" data-coluna="obs">
                        ${item.obs || "-"}
                    </td>

                    <td>
                        ${
                            item.imagem
                                ? `<img
                                    src="${item.imagem}"
                                    class="thumb-img"
                                    alt="Anexo da manutenção"
                                    onclick="abrirImagem(${indiceGaleria})"
                                >`
                                : "Sem anexo"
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
                    text: "⚙ Filtros",
                    className: "btn-filtros-datatables",

                    action: function () {
                        filtrosGatman.alternar();
                    }
                },

                {
                    extend: "print",
                    text: "🖨",
                    title: "Manutenção de elevadores",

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
                    text: "📊",
                    title: "Manutenção de elevadores",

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
                excluirElevadores(ids);
            }

        });

    } catch (err) {

        console.error(err);
        container.innerHTML = "Erro ao carregar histórico.";

    }

}


// =====================================================
// EXCLUIR DADOS
// =====================================================

window.excluirElevadores = function excluirElevadores(id) {
    if (confirm('Tem certeza que deseja excluir esta manutenção?')) {
        console.log("Excluindo ID:", id); // 👈 debug
        fetch(`php/excluir_elevadores.php?id=${id}`)
            .then(response => response.text()) // 👈 veja o retorno bruto
            .then(text => {
                console.log("Resposta bruta:", text);
                const data = JSON.parse(text);
                if (data.success) {
                    mostrarMensagem("Manutenção excluída com sucesso!", "sucesso");
                    carregarHistoricoElevadores();
                } else {
                    alert('Erro ao excluir: ' + (data.error || data.message || 'Erro desconhecido'));
                }
            })
            .catch(error => {
                console.error('Erro:', error);
                mostrarMensagem('Erro ao excluir manutenção, por favor tente mais tarde!', "erro");
            });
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