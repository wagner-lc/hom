function mostrarSecao(secao) {

    ['cadastro', 'historico'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.style.display = id === secao ? 'block' : 'none';
    });

    document.querySelectorAll('.top-bar button').forEach(btn => btn.classList.remove('active'));
    const idx = ['cadastro', 'historico'].indexOf(secao);
    if (idx >= 0) document.querySelectorAll('.top-bar button')[idx].classList.add('active');

    if (secao === 'historico') {
        carregarHistoricoMaquinas();
    }
} 

function mostrarCamposExtras() {
    const maquina = document.getElementById("maquina").value;
    const temperatura = document.getElementById("campoTemperatura");    
    const maquinasTemperatura = ["frigorifico1", "frigorifico2", "pista"];
    
    temperatura.style.display = maquinasTemperatura.includes(maquina) ? "block" : "none";
}

function mostrarOutroManutencao() {
    const manutencao = document.getElementById("manutencao").value;
    const campoOutro = document.getElementById("campoOutroManutencao");

    campoOutro.style.display = (manutencao === "outro") ? "block" : "none";
}

async function salvarInspecao() {
    const maquina = document.getElementById("maquina").value;
    const data = document.getElementById("data").value;

    const temperaturaInput = document.getElementById("temperatura");
    const temperatura = temperaturaInput ? temperaturaInput.value : "";

    const status = document.getElementById("status").value;
    const manutencaoInput = document.getElementById("manutencao");
    const manutencao = manutencaoInput ? manutencaoInput.value : "";
    //Campo Outro
    const manutencaoSelect = document.getElementById("manutencao").value;
    const outroManutencaoInput = document.getElementById("outroManutencao");
    const fotoInput = document.getElementById("fotoMaquinas");
console.log("ok");
    let manutencaoOutro = manutencaoSelect;

    if (manutencaoSelect === "outro") {
        manutencaoOutro = outroManutencaoInput ? outroManutencaoInput.value : "";
    }

    if (manutencaoSelect === "outro" && !manutencaoOutro.trim()) {
        mostrarMensagem("Descreva a manutenção!", "erro");
        return;
    }
    const obs = document.getElementById("obs").value || "";

    const maquinasTemperatura = ["frigorifico1", "frigorifico2", "pista"];

    // validação correta
    if (maquinasTemperatura.includes(maquina) && (!temperatura || !temperatura.trim())) {
        mostrarMensagem("Por favor preencha o campo temperatura!", "erro");
        return;
    }
    

    const formData = new FormData();
    formData.append("maquina", maquina);
    formData.append("data", data);
    formData.append("temperatura", temperatura);
    formData.append("status", status);
    formData.append("manutencao", manutencaoOutro);
    formData.append("obs", obs);
    if (fotoInput.files && fotoInput.files[0]) {
        formData.append("fotoMaquinas", fotoInput.files[0]);
    }

    try {
        const res = await fetch("php/salvar_maquinas.php", {
            method: "POST",
            body: formData
        });

        const json = await res.json();

        mostrarMensagem(json.message, json.success ? "sucesso" : "erro");

        if (json.success) {
            document.getElementById("maquina").value = "";
            document.getElementById("data").value = "";
            document.getElementById("status").value = "";
            document.getElementById("obs").value = "";

            if (temperaturaInput) temperaturaInput.value = "";
            if (manutencaoInput) manutencaoInput.value = "";
            const fotoEl = document.getElementById("fotoMaquinas");
            if (fotoEl) fotoEl.value = "";
            const imgPrev = document.getElementById("imageReview");
            if (imgPrev) imgPrev.src = "default.jpg";
            const form = document.getElementById("formCadastro");
            if (form) form.reset();

            carregarHistoricoMaquinas(); //
        }

    } catch (err) {
        console.error(err);
        mostrarMensagem("Erro ao salvar registro.", "erro");
    }
}

// Histórico

async function carregarHistoricoMaquinas() {
    try {
        const res = await fetch("php/historico_maquinas.php");
        const json = await res.json();

        imagens = json.dados.filter(item => item.imagem); //Galeria
        if (!json.success) {
            container.innerHTML = '<p>Erro ao carregar dados.</p>';
            return;
        }

        if (!json.success) {
            mostrarMensagem("Erro ao carregar histórico", "erro");
            return;
        }

        const dados = json.dados;

        // limpa tabelas
        const limpar = (id) => {
            const el = document.getElementById(id);
            if (el) el.innerHTML = "";
        };

        limpar("historicoLouca");
        limpar("historicoFrigorifico1");
        limpar("historicoFrigorifico2");
        limpar("historicoFiambre");
        limpar("historicoSumo");
        limpar("historicoGelo");
        limpar("historicoCafe");
        limpar("historicoPista");
        limpar("historicoRechaud");
        limpar("historicoLavar");
        limpar("historicoSecar");

        const mapa = {
            louca: "historicoLouca",
            frigorifico1: "historicoFrigorifico1",
            frigorifico2: "historicoFrigorifico2",
            fiambre: "historicoFiambre",
            sumo: "historicoSumo",
            gelo: "historicoGelo",
            cafe: "historicoCafe",
            pista: "historicoPista",
        	rechaud: "historicoRechaud",
            lavar: "historicoLavar",
            secar: "historicoSecar",
            novo: "Novo",
            bom: "Bom",
            ruim: "Ruim",
            manutencao: "Atenção Necessária"
        };

        dados.forEach(item => {
            const indiceGaleria = imagens.findIndex(img => img.imagem === item.imagem);
            const linha = `
                    <tr>
                        <td>${formatarData(item.data)}</td>
                        <td>${item.temperatura && item.temperatura.trim() !== "" ? item.temperatura + " ºC" : "N/A"}</td>
                        <td>${formatarStatus(item.status)}</td>
                        <td>${formatarManutencao(item.manutencao)}</td>
                        <td>${item.usuario}</td>
                        <td>${item.observacoes || ""}</td>
                        <td>${item.imagem ? `<img src="${item.imagem}" class="thumb-img" onclick="abrirImagem(${indiceGaleria})">` : 'Sem anexo'}</td>
                        <td><button class="btn-expandir" title="Editar inspeção" style="background:#f1c40f;" onclick="editarMaquinas(${item.id})">✏️ <span>Editar</span></button> <button class="btn-expandir" title="Excluir inspeção" style="background:#e74c3c;" onclick="excluir(${item.id})">🗑️ <span>Excluir</span></button></td>
                    </tr>
                `;

            const idTabela = mapa[item.maquina];
            const tabela = document.getElementById(idTabela);

            if (tabela) {
                tabela.innerHTML += linha;
            }
        });

    } catch (err) {
        console.error(err);
        mostrarMensagem("Erro ao carregar dados", "erro");
    }
}

function formatarData(data) {
    const d = new Date(data);
    return d.toLocaleDateString("pt-BR");
}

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
// Excluir

async function excluir(id) {
    if (!confirm("Deseja excluir?")) return;

    const formData = new FormData();
    formData.append("id", id);

    const res = await fetch("php/excluir_maquinas.php", {
        method: "POST",
        body: formData
    });

    const json = await res.json();

    mostrarMensagem(json.message, json.success ? "sucesso" : "erro");

    if (json.success) {
        carregarHistoricoMaquinas();
    }
}

// Edição de máquinas 

async function editarMaquinas(id) {
    const display = document.getElementById("editFormContainer");
    display.style.display = (display) ? "block" : "none";

    document.getElementById("editId").value = id;
    const acao = "buscar";


    const formData = new FormData();


    formData.append("acao", acao);
    formData.append("id", id);

    try {
        //Solicita os dados
        const res = await fetch("php/editar_maquinas.php", {method: "POST", body: formData});
        //Recebe os dados
        const json = await res.json();

        const select = document.getElementById("editManutencao");
        let encontrou = false;

        for (const option of select.options) {

            if (option.value === json.dados.manutencao) {

                select.value = json.dados.manutencao;
                document.getElementById("editOutroManutencao").value = "";

                encontrou = true;
                break;
            }
        }

        if (!encontrou) {

            select.value = "outro";
            document.getElementById("editOutroManutencao").value = json.dados.manutencao;

        }
        const editImagem = document.getElementById("editImageReview");
        editImagem.src = json.dados.imagem;        

        document.getElementById("editData").value = json.dados.data;
        document.getElementById("editStatus").value = json.dados.status;
        document.getElementById("editTemperatura").value = json.dados.temperatura;
        document.getElementById("editObs").value = json.dados.observacoes;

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
    const status = document.getElementById("editStatus").value;
    const obs = document.getElementById("editObs")?.value || "";
    const temperatura = document.getElementById("editTemperatura")?.value || "";
    const removerImagem = document.getElementById("removerImagem").value;
    const acao = "editar";

    const manutencaoInput = document.getElementById("editManutencao");
    const manutencao = manutencaoInput ? manutencaoInput.value : "";

    const manutencaoSelect = document.getElementById("editManutencao").value;
    const outroManutencao = document.getElementById("editOutroManutencao")?.value || "";
    const imagem = document.getElementById("editFotoMaquinas");

    let manutencaoOutro = manutencaoSelect;

    if (manutencaoSelect === "outro") {
        manutencaoOutro = outroManutencao;
    }
    console.log("manutencaoOutro:", manutencaoOutro);
    console.log("outroManutencao:", outroManutencao);
    const formData = new FormData();

    formData.append("id", id);
    formData.append("acao", acao);
    formData.append("data", data);
    formData.append("manutencao", manutencaoOutro);
    formData.append("temperatura", temperatura);
    formData.append("status", status);
    formData.append("outroManutencao", outroManutencao);
    formData.append("obs", obs);
    formData.append("removerImagem", removerImagem);
    if (imagem.files && imagem.files[0]) {
        formData.append("editFotoMaquinas", imagem.files[0]);
    }

    console.log(formData.manutencao);
    try {
        const res = await fetch("php/editar_maquinas.php", { method: "POST", body: formData});
        const json = await res.json();        
        
        mostrarMensagem(json.message, json.success ? "success" : "error");

        if (json.success) {
            // limpa os campos
            document.getElementById("editId").value = "";
            document.getElementById("editData").value = "";
            document.getElementById("editStatus").value = "";
            document.getElementById("editManutencao").value = "";
            document.getElementById("editTemperatura").value = "";
            document.getElementById("editOutroManutencao").value = "";
            document.getElementById("editObs").value = "";
            document.getElementById("removerImagem").value = "0";

            // atualiza histórico
            carregarHistoricoMaquinas();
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
        "editStatus",
        "editManutencao",
        "editTemperatura",
        "editOutroManutencao",
        "editObs",
        "editImageReview"
    ];

    ids.forEach(id => { const el = document.getElementById(id); if (el) el.value = "";}); 
}