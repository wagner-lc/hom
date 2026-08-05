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


function removerPreview (input, preview, botao) {
    document.getElementById(input).value = "";
    document.getElementById(preview).src = "";
    const button = document.getElementById(botao);
    button.style.display = "none";
    
}
