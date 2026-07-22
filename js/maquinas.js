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

            carregarHistoricoMaquinas(); // 🔥 já atualiza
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
            const linha = `
                    <tr>
                        <td>${formatarData(item.data)}</td>
                        <td>${item.temperatura && item.temperatura.trim() !== "" ? item.temperatura + " ºC" : "N/A"}</td>
                        <td>${formatarStatus(item.status)}</td>
                        <td>${formatarManutencao(item.manutencao)}</td>
                        <td>${item.usuario}</td>
                        <td>${item.observacoes || ""}</td>
                        <td><button onclick="excluir(${item.id})">🗑</button></td>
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
        geral: "Manutenção geral"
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