function mostrarSecao(secao) {
    document.getElementById('cadastro').style.display = secao === 'cadastro' ? 'block' : 'none';
    document.getElementById('historico').style.display = secao === 'historico' ? 'block' : 'none';

    const botoes = document.querySelectorAll('.top-bar button');
    botoes.forEach(btn => btn.classList.remove('active'));

    const ativo = secao === 'cadastro' ? botoes[0] : botoes[1];
    ativo.classList.add('active');

    if (secao === 'historico') {
        carregarHistoricoPragas();
    }
}

/* Campos extras Corretiva */
function mostrarCamposExtras() {
    const tipo = document.getElementById("tipoPragas").value;
    const divCorretiva = document.getElementById("camposCorretiva");
    divCorretiva.style.display = (tipo === "corretiva") ? "block" : "none";
}

function mostrarCampoOutraEmpresa() {
    const empresaSelect = document.getElementById("empresaPragas");
    const campoOutra = document.getElementById("campoOutraEmpresa");
    campoOutra.style.display = (empresaSelect.value === "outra") ? "block" : "none";
}
/*Salvar */
async function salvarInspecao() {
    const data = document.getElementById("data").value;
    const tipo = document.getElementById("tipoPragas").value;
    const motivo = document.getElementById("motivo")?.value || "";
    const local = document.getElementById("localPragas")?.value || "";
    const empresaSel = document.getElementById("empresaPragas")?.value || "";
    const outraEmpresa = document.getElementById("outraEmpresa")?.value || "";
    const empresa = empresaSel === "outra" ? outraEmpresa : empresaSel;
    const obs = document.getElementById("obs")?.value || "";
    const fotoInput = document.getElementById("fotoPragas");


    if (!tipo) {
        mostrarMensagem("Selecione o tipo de inspeção!", "erro");
        return;
    }

    // Se for corretiva, motivo e empresa são obrigatórios
    if (tipo === "corretiva") {
        if (!motivo.trim()) {
            mostrarMensagem("Por favor preencha os campos Motivo, Local e Empresa", "erro");
            return;
        }
        if (!empresa.trim()) {
            mostrarMensagem("Por favor preencha os campos Motivo, Local e Empresa", "erro");
            return;
        }
        if (!local.trim()) {
            mostrarMensagem("Por favor preencha os campos Motivo, Local e Empresa", "erro");
            return;
        }
    }

    const formData = new FormData();
    formData.append("data", data);
    formData.append("tipo", tipo);
    formData.append("motivo", motivo);
    formData.append("local", local);
    formData.append("empresa", empresa);
    formData.append("obs", obs);
    if (fotoInput.files && fotoInput.files[0]) {
        formData.append("fotoPragas", fotoInput.files[0]);
    }

    try {
        const res = await fetch("php/salvar_pragas.php", { method: "POST", body: formData });
        const json = await res.json();

        mostrarMensagem(json.message, json.success ? "sucesso" : "erro");

        if (json.success) {
            // limpa os campos
            document.getElementById("tipoPragas").value = "";
            document.getElementById("motivo").value = "";
            document.getElementById("localPragas").value = "";
            document.getElementById("empresaPragas").value = "";
            document.getElementById("outraEmpresa").value = "";
            document.getElementById("obs").value = "";
            document.getElementById("camposCorretiva").style.display = "none";
            document.getElementById("fotoPragas").value = "";
            const fotoEl = document.getElementById("fotoPragas");
            if (fotoEl) fotoEl.value = "";
            const imgPrev = document.getElementById("imageReview");
            if (imgPrev) imgPrev.src = "default.jpg";
            const form = document.getElementById("formCadastro");
            if (form) form.reset();
            // atualiza histórico
            carregarHistoricoPragas();
        }
    } catch (err) {
        console.error(err);
        mostrarMensagem("Erro ao salvar registro.", "erro");
    }
}

/* Histórico */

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

async function carregarHistoricoPragas() {
    const container = document.getElementById('historico');
    if (!container) return;

    container.innerHTML = 'Carregando...';

    try {
		const res = await fetch('php/historico_pragas.php');
        const json = await res.json();
        
        imagens = json.dados.filter(item => item.imagem); //Galeria
        if (!json.success) {
            container.innerHTML = '<p>Erro ao carregar dados.</p>';
            return;
        }
        const dados = (json.dados || []).map(item => ({
            ...item,
            // mantém as strings, só garante que date está no formato esperado
            data: item.data ? item.data.split(' ')[0] : null
        }));

        if (dados.length === 0) {
            container.innerHTML = '<p>Nenhum registro encontrado.</p>';
            return;
        }
        const linhas = dados.map((item, indice) => {
            const botaoEditar = (typeof nivelAcesso !== 'undefined' && nivelAcesso === 'admin') 
            ? `<button class="btn-expandir" title="Alterar inspeção" style="background:#f1c40f;" onclick="editarPragas(${item.id})">✏️ <span>Alterar</span></button>`
                : "";
            const botaoExcluir = (typeof nivelAcesso !== 'undefined' && nivelAcesso === 'admin')
                ? `<button class="btn-expandir" title="Excluir inspeção" style="background:#e74c3c;" onclick="excluirPragas(${item.id})">🗑️ <span>Excluir</span></button>`
                : "";
            const indiceGaleria = imagens.findIndex(img => img.imagem === item.imagem);
            return `
                <tr>
                    <td>${formatarDataCompleta(item.data)}</td>
                    <td>${mapaTipos[item.tipo] || item.tipo || '-'}</td>
                    <td>${mapaLocais[item.local] || item.local || '-'}</td>
                    <td>${item.motivo || '-'}</td>
                    <td>${item.empresa || '-'}</td>
                    <td>${item.obs || '-'}</td>
                    <td>${item.imagem ? `<img src="${item.imagem}" class="thumb-img" onclick="abrirImagem(${indiceGaleria})">` : 'Sem anexo'}</td>
                    <td>${botaoEditar} ${botaoExcluir}</td>
                </tr>
            `;
        }).join('');

        container.innerHTML = `
            <div id="divisorH3"><h3>Histórico de inspeções de pragas</h3></div>
            <div class="tabela-container">
                <table class="tabela-pragas" data-titulo="Inspeções de pragas">
                    <colgroup>
                        <col style="width: 10%;">
                        <col style="width: 10%;">
                        <col style="width: 10%;">
                        <col style="width: 20%;">
                        <col style="width: 10%;">
                        <col style="width: 15%;">
                        <col style="width: 10%;">
                        <col style="width: 15%;">
                    </colgroup>
                    <thead>
                        <tr>
                            <th>Data</th>
                            <th>Tipo</th>
                            <th>Local</th>
                            <th>Motivo</th>
                            <th>Empresa</th>
                            <th>Observações</th>
                            <th>Anexos</th>
                            <th>Ações</th>
                        </tr>
                    </thead>
                    <tbody>${linhas}</tbody>
                </table>
            </div>
        `;
    } catch (err) {
        console.error(err);
        container.innerHTML = '<p>Erro ao carregar histórico.</p>';
    }
}

window.excluirPragas = function excluirPragas(id) {
    if (confirm('Tem certeza que deseja excluir esta inspeção?')) {
        fetch(`php/excluir_pragas.php?id=${id}`)
            .then(response => response.text()) // 👈 veja o retorno bruto
            .then(text => {
                const data = JSON.parse(text);
                if (data.success) {
                    mostrarMensagem("Inspeção excluída com sucesso!", "sucesso");
                    carregarHistoricoPragas();
                } else {
                    alert('Erro ao excluir: ' + (data.error || data.message || 'Erro desconhecido'));
                }
            })
            .catch(error => {
                console.error('Erro:', error);
                mostrarMensagem('Erro ao excluir inspeção, por favor tente mais tarde!', "erro");
            });
    }
}

// Editar Pragas
/* Campos extras Corretiva Edit
function editMostrarCamposExtras() {
    const tipo = document.getElementById("editTipoPragas").value;
    const divCorretiva = document.getElementById("editCamposCorretiva");
    divCorretiva.style.display = (tipo === "corretiva") ? "block" : "none";
    
}

function editMostrarCampoOutraEmpresa() {
    const empresaSelect = document.getElementById("editEmpresaPragas");
    const campoOutra = document.getElementById("editCampoOutraEmpresa");
    campoOutra.style.display = (empresaSelect.value === "outra") ? "block" : "none";
}*/ 

async function editarPragas (id){
    const display = document.getElementById("editFormContainer");
    display.style.display = (display) ? "block" : "none";

    document.getElementById("editId").value = id;
    const formData = new FormData();
    formData.append("id", id);


    const res = await fetch("php/buscar_pragas.php", { method: "POST", body: formData });

    const json = await res.json();     

    const editImagem = document.getElementById("editImageReview");
    editImagem.src = json.dados.imagem;

    document.getElementById("editData").value = json.dados.data;
    document.getElementById("editTipoPragas").value = json.dados.tipo;
    document.getElementById("editMotivo").value = json.dados.motivo;
    document.getElementById("editLocalPragas").value = json.dados.local;
    document.getElementById("editEmpresaPragas").value = json.dados.empresa;
    document.getElementById("editOutraEmpresa").value = "";
    document.getElementById("editObs").value = json.dados.obs;
    document.getElementById("camposCorretiva").style.display = "none";
    document.getElementById("editImageReview") = editImagem;


}

async function editSalvarInspecao() {
    const id = document.getElementById("editId").value;
    const data = document.getElementById("editData").value;
    const tipo = document.getElementById("editTipoPragas").value;
    const motivo = document.getElementById("editMotivo")?.value || "";
    const local = document.getElementById("editLocalPragas")?.value || "";
    const empresaSel = document.getElementById("editEmpresaPragas")?.value || "";
    const outraEmpresa = document.getElementById("editOutraEmpresa")?.value || "";
    const empresa = empresaSel === "outra" ? editOutraEmpresa : empresaSel;
    const obs = document.getElementById("editObs")?.value || "";
    const imagem = document.getElementById("editFotoPragas");
    const removerImagem = document.getElementById("removerImagem").value;

    if (!tipo) {
        mostrarMensagem("Selecione o tipo de inspeção!", "erro");
        return;
    }

    // Se for corretiva, motivo e empresa são obrigatórios
    if (tipo === "corretiva") {
        if (!motivo.trim()) {
            mostrarMensagem("Por favor preencha os campos Motivo, Local e Empresa", "erro");
            return;
        }
        if (!empresa.trim()) {
            mostrarMensagem("Por favor preencha os campos Motivo, Local e Empresa", "erro");
            return;
        }
        if (!local.trim()) {
            mostrarMensagem("Por favor preencha os campos Motivo, Local e Empresa", "erro");
            return;
        }
    }

    const formData = new FormData();
    formData.append("id", id);
    formData.append("data", data);
    formData.append("tipo", tipo);
    formData.append("motivo", motivo);
    formData.append("local", local);
    formData.append("empresa", empresa);
    formData.append("obs", obs);
    formData.append("removerImagem", removerImagem);
    if (imagem.files && imagem.files[0]) {
        formData.append("editFotoPragas", imagem.files[0]);
    }
    try {
        const res = await fetch("php/editar_pragas.php", { method: "POST", body: formData });
        const json = await res.json();        

        mostrarMensagem(json.message, json.success ? "success" : "error");

        if (json.success) {
            // limpa os campos
            document.getElementById("editId").value = "";
            document.getElementById("editData").value = "";
            document.getElementById("editTipoPragas").value = "";
            document.getElementById("editMotivo").value = "";
            document.getElementById("editLocalPragas").value = "";
            document.getElementById("editEmpresaPragas").value = "";
            document.getElementById("editOutraEmpresa").value = "";
            document.getElementById("editObs").value = "";
            document.getElementById("camposCorretiva").style.display = "none";
            document.getElementById("removerImagem").value = "0";

            // atualiza histórico
            carregarHistoricoPragas();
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
        "editTipoPragas",
        "editMotivo",
        "editLocalPragas",
        "editEmpresaPragas",
        "editOutraEmpresa",
        "editObs",
        "editImageReview"
    ];

    ids.forEach(id => { const el = document.getElementById(id); if (el) el.value = "";}); 
}

function fecharEditInspecao(){
    const form = document.getElementById("editFormContainer");
    if (form) form.style.display = "none";
    resetEditForm();
}

// Conecta o botão Novo
document.addEventListener("DOMContentLoaded", () => {

    breadcrumbGatman.iniciar(configBreadcrumbPragas);
    carregarHistoricoPragas();

});

// =====================================================
// ABASTECE O DATAGRID
// =====================================================

const opcoesLocaisPragas = [
                { value: "gat1", label: "Gat 1 - Geral" },
                { value: "gat2", label: "Gat 2 - Geral" },
                { value: "corredores", label: "Corredores" },
                { value: "recepcao", label: "Recepção" },
                { value: "back", label: "Back Office" },
                { value: "oficio_0", label: "Ofício Housekeeping" },
                { value: "servidores", label: "Servidores" },
                { value: "elevador", label: "Elevador" },
                { value: "waiting_room", label: "Waiting Room" },
                { value: "escritorio", label: "Escritório gerência" },
                { value: "escada", label: "Escada principal" },
                { value: "escada_emergencia", label: "Escada emergência" },
                { value: "casas_banho", label: "C/B clientes" },
                { value: "bastidor_malagata", label: "Bastidor da Malagata" },
                { value: "malagata", label: "Malagata" },
                { value: "elevador_gat2", label: "Elevador - Gat 2" },
                { value: "garagem", label: "Garagem - Malagata/Gat 2" },

                { value: "1andar", label: "1º andar" },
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
                { value: "oficio_1", label: "Ofício Housekeeping" },
                { value: "room_room", label: "Room Room" },
                { value: "terracogat1", label: "Terraço" },
                { value: "corredor_gat2", label: "Corredor - Gat 2" },
                { value: "terracogat2", label: "Terraço - Gat 2" },
                { value: "escada_emergencia_Gat2", label: "Escada emergência Gat 2" },

                { value: "2andar", label: "2º andar" },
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

                { value: "3andar", label: "3º andar" },
                { value: "301", label: "301" },
                { value: "302", label: "302" },
                { value: "303", label: "303" },
                { value: "304", label: "304" },
                { value: "305", label: "305" },
                { value: "306", label: "306" },
                { value: "307", label: "307" },
                { value: "308", label: "308" },
                { value: "309", label: "309" },
                { value: "310", label: "310" },
                { value: "311", label: "311" },
                { value: "312", label: "312" },
                { value: "oficio_3", label: "Ofício Housekeeping" },
                { value: "armazem", label: "Armazém" },
                { value: "area_tecnica_gat2", label: "Área Técnica - Gat 2" },

                { value: "4andar", label: "4º andar" },
                { value: "401", label: "401" },
                { value: "402", label: "402" },
                { value: "403", label: "403" },
                { value: "404", label: "404" },
                { value: "405", label: "405" },
                { value: "406", label: "406" },
                { value: "407", label: "407" },
                { value: "408", label: "408" },
                { value: "409", label: "409" },
                { value: "410", label: "410" },
                { value: "411", label: "411" },
                { value: "412", label: "412" },
                { value: "oficio_manutencao", label: "Ofício Manutenção" },
                { value: "oficio_4", label: "Ofício Housekeeping" },

                { value: "5andar", label: "5º andar" },
                { value: "501", label: "501" },
                { value: "502", label: "502" },
                { value: "503", label: "503" },
                { value: "504", label: "504" },
                { value: "505", label: "505" },
                { value: "506", label: "506" },
                { value: "507", label: "507" },
                { value: "508", label: "508" },
                { value: "509", label: "509" },
                { value: "510", label: "510" },
                { value: "511", label: "511" },
                { value: "512", label: "512" },
                { value: "lavanderia", label: "Lavanderia" },
                { value: "oficio_chefia", label: "Ofício Housekeeping chefia" },

                { value: "6andar", label: "6º andar" },
                { value: "601", label: "601" },
                { value: "602", label: "602" },
                { value: "603", label: "603" },
                { value: "604", label: "604" },
                { value: "605", label: "605" },
                { value: "606", label: "606" },
                { value: "607", label: "607" },
                { value: "608", label: "608" },
                { value: "area_tecnica", label: "Área Técnica" },
                { value: "oficio_6", label: "Ofício Housekeeping" }
            ];
const configPragas = {

    tabela: ".tabela-gatman",

    salvar: "php/editar_pragas.php",

    colunas: {

        data: {
            tipo: "date"
        },

        local: {
            tipo: "select",
            opcoes: opcoesLocaisPragas
        },

        empresa: {
            tipo: "select",
            opcoes: [
                { value: "Prev & Control", label: "Prev & Control" },
                { value: "BugZero", label: "BugZero" }
            ]
        }

    }

};

let tabelaPragas = null;

// =====================================================
// MODAL - CADASTRO
// =====================================================

const configModalPragas = {

    titulo: "Nova inspeção de pragas",

    campos: [

        {
            id: "data",
            tipo: "date",
            label: "Data",
            required: true
        },

        {
            id: "tipo",
            tipo: "select",
            label: "Tipo de inspeção",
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
            label: "Motivo",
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
            label: "Local",
            required: true,
            placeholder: "Selecione o local",
            opcoes: opcoesLocaisPragas
        },

        {
            id: "empresa",
            tipo: "text",
            label: "Empresa",
            placeholder: "Nome da empresa",
            required: true
        },

        {
            id: "tecnico",
            tipo: "text",
            label: "Técnico",
            placeholder: "Nome do técnico"
        },

        {
            id: "obs",
            tipo: "textarea",
            label: "Observações",
            placeholder: "Observações"
        },

        {
            id: "fotoPragas",
            tipo: "file",
            label: "Foto da inspeção",
            accept: "image/*"
        }

    ],

    salvar: async dados => {

        const resposta = await fetch("php/salvar_pragas.php", {
            method: "POST",
            body: dados
        });

        const textoResposta = await resposta.text();

        let resultado;

        try {
            resultado = JSON.parse(textoResposta);
        } catch (erro) {

            console.error(
                "Resposta inválida do PHP ao salvar pragas:",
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
                "Erro ao salvar a inspeção de pragas."
            );
        }

        modalGatman.fechar();

        mostrarMensagem("Inspeção de pragas salva!");

        await carregarHistoricoPragas();
    }

};


function abrirModalPragas() {
    modalGatman.abrir(configModalPragas);
}
// =====================================================
// CARREGAR DADOS DA TABELA
// =====================================================



async function carregarHistoricoPragas() {

    const container = document.getElementById("historico");
    if (!container) return;

    container.innerHTML = "Carregando...";

    try {

        const res = await fetch("php/historico_pragas.php");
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

                    <td>
                        ${
                            item.imagem
                                ? `<img
                                    src="${item.imagem}"
                                    class="thumb-img"
                                    alt="Anexo da manutenção"
                                    onclick="abrirPhotoSwipe(${indiceGaleria})"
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
                            id="buscaPragas"
                            placeholder="Pesquisar..."
                            aria-label="Pesquisar na tabela"
                        >
                    </div>

                    <div class="acoes-tabela" id="acoesPragas"></div>

                </div>

                <div id="filtrosGatman" class="filtros-gatman"></div>

                <div class="tabela-container">

                    <table class="tabela-gatman" data-titulo="Manutenção de pragas">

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

        tabelaPragas = new DataTable(".tabela-gatman", {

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
                    title: "Manutenção de pragas",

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
                                    ">Manutenção de pragas</div>
                                </div>

                            </div>
                        `;

                        doc.body.prepend(cabecalho);

                    }
                },

                {
                    extend: "excel",
                    text: "📊",
                    title: "Manutenção de pragas",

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
        tabelaPragas
            .buttons()
            .container()
            .appendTo("#acoesPragas");

        // Busca personalizada
        document
            .getElementById("buscaPragas")
            .addEventListener("input", function () {
                tabelaPragas.search(this.value).draw();
            });

        // Filtros
        filtrosGatman.iniciar({

            container: "#filtrosGatman",
            tabela: tabelaPragas,

            filtros: [
                {
                    tipo: "periodo",
                    coluna: 0
                }
            ]

        });

        // DataGrid
        dataGrid.init(configPragas);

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
                    url: "php/excluir_pragas.php",
                    mensagem: "manutenções",
                    recarregar: carregarHistoricoPragas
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

const configBreadcrumbPragas = {

    container: ".breadcrumb-gatman",

    inicioUrl: "manutencoes.php",

    itens: [

        {
            nome: "Apontamentos",
            url: "apontamentos.php"
        },

        {
            nome: "Controle de pragas"
        }

    ]

};


function abrirPhotoSwipe(indice) {
    abrirGaleriaGatman(imagens, indice, {
        admin: nivelAcesso === "admin",

        onEditar: (registro) => {
            abrirEditorImagemGatman(registro, async (blob, registroAtual) => {
                const dados = new FormData();

                dados.append("id", registroAtual.id);
                dados.append(
                    "foto",
                    blob,
                    `elevador-${registroAtual.id}.jpg`
                );

                const resposta = await fetch(
                    "php/substituir_foto_pragas.php",
                    {
                        method: "POST",
                        body: dados,
                        credentials: "same-origin"
                    }
                );

                const resultado = await resposta.json();

                if (!resposta.ok || !resultado.sucesso) {
                    throw new Error(
                        resultado.mensagem || "Não foi possível substituir a foto."
                    );
                }

                // Atualiza a imagem do registro na lista local
                registroAtual.imagem = resultado.imagem;

                // Atualiza o array usado pela galeria
                imagens = imagens.map(item =>
                    String(item.id) === String(resultado.id)
                        ? { ...item, imagem: resultado.imagem }
                        : item
                );

                mostrarMensagem(resultado.mensagem, "sucesso");

                // Atualiza o histórico para refletir a nova imagem
                await carregarHistoricoPragas();
            });
        },


        onExcluir: async (registro) => {
            if (nivelAcesso !== "admin") {
                mostrarMensagem("Apenas administradores podem excluir fotos.", "erro");
                return;
            }

            const confirmar = typeof Swal !== "undefined"
                ? await Swal.fire({
                    title: "Excluir esta foto?",
                    text: "A foto será excluída, mas a manutenção continuará no histórico.",
                    icon: "warning",
                    showCancelButton: true,
                    confirmButtonText: "Excluir foto",
                    cancelButtonText: "Cancelar",
                    reverseButtons: true,
                    focusCancel: true
                }).then(resultado => resultado.isConfirmed)
                : window.confirm(
                    "Excluir esta foto? A manutenção será preservada."
                );

            if (!confirmar) return;

            try {
                const dados = new FormData();
                dados.append("id", registro.id);

                const resposta = await fetch(
                    "/php/excluir_foto_pragas.php",
                    {
                        method: "POST",
                        body: dados,
                        credentials: "same-origin"
                    }
                );

                const texto = await resposta.text();
                let resultado;

                try {
                    resultado = JSON.parse(texto);
                } catch {
                    console.error("Resposta bruta do PHP:", texto);
                    throw new Error("O PHP retornou uma resposta inválida.");
                }

                if (!resposta.ok || !resultado.sucesso) {
                    throw new Error(
                        resultado.mensagem || "Não foi possível excluir a foto."
                    );
                }

                // Atualizar a galeria local
                imagens = imagens.filter(
                    item => String(item.id) !== String(registro.id)
                );

                // Recarregar histórico sem excluir a manutenção
                await carregarHistoricoPragas();

                mostrarMensagem(resultado.mensagem, "sucesso");

            } catch (erro) {
                console.error("Erro ao excluir foto:", erro);
                mostrarMensagem(erro.message || "Erro ao excluir a foto.", "erro");
            }
        },

    });
}

