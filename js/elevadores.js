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

async function carregarHistoricoElevadores() {
    const container = document.getElementById('historico');
    if (!container) return;

    container.innerHTML = 'Carregando...';

    try {
		const res = await fetch('php/historico_elevadores.php');
        const json = await res.json();

        imagens = json.dados.filter(item => item.imagem); //Galeria
        if (!json.success) {
            container.innerHTML = '<p>Erro ao carregar dados.</p>';
            return;
        }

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
        const linhas = dados.map(item => {
            const botaoEditar = (typeof nivelAcesso !== 'undefined' && nivelAcesso === 'admin')
                ? `<button class="btn-expandir" title="Editar manutenção" style="background:#f1c40f;" onclick="editarElevadores(${item.id})">✏️ <span>Editar</span></button>`
                : "";
            const botaoExcluir = (typeof nivelAcesso !== 'undefined' && nivelAcesso === 'admin')
                ? `<button class="btn-expandir" title="Excluir manutenção" style="background:#e74c3c;" onclick="excluirElevadores(${item.id})">🗑️ <span>Excluir</span></button>`
                : "";
            const indiceGaleria = imagens.findIndex(img => img.imagem === item.imagem);
            return `
                <tr>
                    <td>${formatarDataCompleta(item.data)}</td>
                    <td>${mapaTipos[item.tipo] || item.tipo || '-'}</td>
                    <td>${mapaLocais[item.local] || item.local || '-'}</td>
                    <td>${item.motivo || '-'}</td>
                    <td>${item.obs || '-'}</td>
                    <td>${item.imagem ? `<img src="${item.imagem}" class="thumb-img" onclick="abrirImagem(${indiceGaleria})">` : 'Sem anexo'}</td>
                    <td>${botaoEditar} ${botaoExcluir} </td>
                </tr>
            `;
        }).join('');

        container.innerHTML = `
            <div id="divisorH3"><h3>Histórico de manutenção de elevadores</h3></div>
            <div class="tabela-container">
                <table class="tabela-elevadores" data-titulo="Manutenção de elevadores">
                    <colgroup>
                        <col style="width: 14%;">
                        <col style="width: 12%;">
                        <col style="width: 12%;">
                        <col style="width: 20%;">
                        <col style="width: 16%;">
                        <col style="width: 10%;">
                        <col style="width: 16%;">
                    </colgroup>
                    <thead>
                        <tr>
                            <th>Data</th>
                            <th>Tipo</th>
                            <th>Local</th>
                            <th>Motivo</th>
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
