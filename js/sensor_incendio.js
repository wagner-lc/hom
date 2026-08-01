const locais = {
  "Térreo": [
    ["recepcao", "Recepção"],
    ["back", "Back Office"],
    ["oficio_0", "Ofício Housekeeping"],
    ["servidores", "Servidores"],
    ["waiting_room", "Waiting Room"],
    ["escritorio", "Escritório gerência"],
    ["casas_banho", "C/B clientes"],
    ["bastidor_malagata", "Bastidor da Malagata"],
    ["malagata", "Malagata"]
  ],
  "1º Andar": [
    ["101", "101"], ["102", "102"], ["103", "103"], ["104", "104"], ["105", "105"],
    ["113", "113 - Gat 2"], ["114", "114 - Gat 2"], ["115", "115 - Gat 2"],
    ["116", "116 - Gat 2"], ["117", "117 - Gat 2"],
    ["pequeno_almoco", "Área de Pequeno Almoço"],
    ["oficio_1", "Ofício Housekeeping"],
    ["room_room", "Room Room"],
    ["terracogat1", "Terraço"],
    ["terracogat2", "Terraço - Gat 2"]
  ],
  "2º Andar": [
    ["201", "201"], ["202", "202"], ["203", "203"], ["204", "204"],
    ["205", "205"], ["206", "206"], ["207", "207"], ["208", "208"],
    ["ce2", "Corredor Esq. 2º andar"], ["cc2", "Elevador 2º andar"], ["cd2", "Corredor Dir. 2º andar"],
    ["209", "209"], ["210", "210"], ["211", "211"], ["212", "212"],
    ["213", "213 - Gat 2"], ["214", "214 - Gat 2"], ["215", "215 - Gat 2"],
    ["216", "216 - Gat 2"], ["217", "217 - Gat 2"],
    ["vestiario_feminino", "Vestiário feminino"],
    ["vestiario_masculino", "Vestiário masculino"],
    ["refeitorio", "Refeitório - Gat 2"]
  ],
  "3º Andar": [
    ["301", "301"], ["302", "302"], ["303", "303"], ["304", "304"],
    ["305", "305"], ["306", "306"], ["307", "307"], ["308", "308"],
    ["ce3", "Corredor Esq. 3º andar"], ["cc3", "Elevador 3º andar"], ["cd3", "Corredor Dir. 3º andar"],
    ["309", "309"], ["310", "310"], ["311", "311"], ["312", "312"],
    ["oficio_3", "Ofício Housekeeping"],
    ["area_tecnica_gat2", "Área Técnica - Gat 2"]
  ],
  "4º Andar": [
    ["401", "401"], ["402", "402"], ["403", "403"], ["404", "404"],
    ["405", "405"], ["406", "406"], ["407", "407"], ["408", "408"],
    ["ce4", "Corredor Esq. 4º andar"], ["cc4", "Elevador 4º andar"], ["cd4", "Corredor Dir. 4º andar"], 
    ["409", "409"], ["410", "410"], ["411", "411"], ["412", "412"],
    ["oficio_manutencao", "Ofício Manutenção"],
    ["oficio_4", "Ofício Housekeeping"]
  ],
  "5º Andar": [
    ["501", "501"], ["502", "502"], ["503", "503"], ["504", "504"],
    ["505", "505"], ["506", "506"], ["507", "507"], ["508", "508"],
    ["ce5", "Corredor Esq. 5º andar"], ["cc5", "Elevador 5º andar"], ["cd5", "Corredor Dir. 5º andar"],
    ["509", "509"], ["510", "510"], ["511", "511"], ["512", "512"],
    ["lavanderia", "Lavanderia"],
    ["oficio_chefia", "Ofício Housekeeping chefia"]
  ],
  "6º Andar": [
    ["601", "601"], ["602", "602"], ["603", "603"], ["604", "604"],
    ["ce6", "Corredor Esq. 6º andar"], ["cc6", "Elevador 6º andar"], ["cd6", "Corredor Dir. 6º andar"],
    ["605", "605"], ["606", "606"], ["607", "607"], ["608", "608"],
    ["area_tecnica", "Área Técnica"],
    ["oficio_6", "Ofício Housekeeping"]
  ]
};
const tipos = {
    fogo: "🔥 Fogo",
    avaria: "⚠️ Avaria"
};


let modoAtual = "feito";
const container = document.getElementById("quartosContainer");

// Renderização inicial
for (const andar in locais) {
  const titulo = document.createElement('h4');
  titulo.innerText = andar;
  container.appendChild(titulo);

  const divAndar = document.createElement('div');
  divAndar.classList.add('andar-container');

  locais[andar].forEach(([id, nome]) => {
    const btn = document.createElement('button');
    btn.classList.add('quarto-btn');
    btn.innerText = nome;
    btn.dataset.nome = nome;

    btn.addEventListener('click', () => {
      if (modoAtual === 'feito') {
        btn.classList.toggle('verde');
        btn.classList.remove('vermelho');
      } else {
        btn.classList.toggle('vermelho');
        btn.classList.remove('verde');
      }
    });

    divAndar.appendChild(btn);
  });

  container.appendChild(divAndar);
}

function salvarInspecao() {
    let data = document.getElementById("data_pc")?.value;
    if (!data) {
        data = document.getElementById("data_mobile")?.value;
    }
    const obs = document.getElementById("obs")?.value || "";

    // Se o campo estiver vazio, envia null → PHP usa data de hoje
    if (!data) {
        data = null;
    }

    const locaisSelecionados = [];
    document.querySelectorAll('.quarto-btn.verde, .quarto-btn.vermelho').forEach(btn => {
        locaisSelecionados.push({
            nome: btn.dataset.nome,
            status: btn.classList.contains('verde') ? 'Feito' : 'DND'
        });
    });

    if (locaisSelecionados.length === 0) {
        mostrarMensagem("Nenhum local selecionado.", "error");
        return;
    }

    fetch("php/salvar_inspecao_sensores.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            data: data, // pode ser null → PHP trata
            observacoes: obs,
            locais: locaisSelecionados
        })
    })
    .then(res => res.json())
    .then(data => {
        if (data.success) {
            mostrarMensagem("Inspeção salva!", "success");

            // limpa os campos
            const dataPc = document.getElementById("data_pc");
            const dataMobile = document.getElementById("data_mobile");
            const obsEl = document.getElementById("obs");

            if (dataPc) dataPc.value = "";
            if (dataMobile) dataMobile.value = "";
            if (obsEl) obsEl.value = "";

            document.querySelectorAll(".quarto-btn").forEach(btn => {
                btn.classList.remove("verde", "vermelho");
            });
        } else {
            mostrarMensagem("Erro: " + (data.message || "Erro desconhecido"), "error");
        }
    })
    .catch(err => {
        console.error("Erro ao salvar:", err);
        mostrarMensagem("Erro ao salvar inspeção.", "error");
    });
}


function mostrarSecao(secao) {
  ['cadastro', 'historico', 'alarmes'].forEach(id => {
    document.getElementById(id).style.display = id === secao ? 'block' : 'none';
  });

  document.querySelectorAll('.top-bar button').forEach(btn => btn.classList.remove('active'));
  const idx = ['cadastro', 'historico', 'alarmes'].indexOf(secao);
  document.querySelectorAll('.top-bar button')[idx].classList.add('active');

  if (secao === 'historico') carregarHistoricoFiltros();
  if (secao === 'alarmes') carregarAlarmes();
}

function carregarHistoricoFiltros() {
    const ano = document.getElementById('filtroAno')?.value;
 
    fetch('php/historico_sensores.php?ano=' + ano)
        .then(response => response.text())
        .then(html => {
            document.getElementById('historicoConteudo').innerHTML = html;
        })
        .catch(erro => {
            console.error('Erro ao carregar histórico:', erro);
            document.getElementById('historicoConteudo').innerHTML = '<p style="color:white">Erro ao carregar histórico.</p>';
        });
}



function setModo(modo) {
  // Remove a classe "ativo" de todos os botões
    document.querySelectorAll('.mini-form button').forEach(btn => btn.classList.remove('ativo'));


  // Adiciona a classe "ativo" ao botão clicado
  const botaoSelecionado = document.querySelector(`.modo-${modo}`);
  if (botaoSelecionado) {
    botaoSelecionado.classList.add('ativo');
  }

  // Corrigir: salvar o modo na variável que controla os botões dos locais
  modoAtual = modo;

  // Também salva no window, se quiser manter
  window.modoSelecionado = modo;
}

/* ---------------------------------- Alarmes ------------------------------- */
function salvarAlarme() {
    const id = document.getElementById("editId")?.value || "";
    const central = document.getElementById("central").value;
    const tipo = document.getElementById("tipo")?.value || null;
    const local = document.getElementById("local")?.value || null;
    const data = document.getElementById("data")?.value || null;
    const medida = document.getElementById("medida")?.value || "";
    const observacoes = document.getElementById("observacoes")?.value || "";
    const usuario = document.getElementById("usuario")?.value || "";
    const campos = {
        central: "Central",
        tipo: "Tipo",
        local: "Local",
        data: "Data",
        medida: "Medida",
        usuario: "Usuário"
    };

    //Salvar ou Sobrescrever

    // limpa erros antigos
    document.querySelectorAll(".erro").forEach(el => el.classList.remove("erro"));

    let camposVazios = [];

    for (let key in campos) {
        const elemento = document.getElementById(key);
        const valor = elemento?.value;

        if (!valor) {
            camposVazios.push(campos[key]);
            elemento.classList.add("erro");
        }
    }

    if (camposVazios.length > 0) {
        mostrarMensagem(`Preencha: ${camposVazios.join(", ")}`, "error");
        return;
    }
    
    fetch("php/salvar_alarme.php", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body:
        JSON.stringify({
            id: id,
            central: central,
            tipo: tipo,
            local: local,
            data: data,
            medida: medida,
            observacoes: observacoes,
            usuario: usuario
        })
    })
    
    .then(res => res.json())
    .then(resposta => {
        if (resposta.success) {
            mostrarMensagem("Alarme salvo!");
            carregarAlarmes();

            // limpar campos
            document.getElementById("editId").value = "";
            document.getElementById("central").value = "";
            document.getElementById("tipo").value = "";
            document.getElementById("local").value = "";
            document.getElementById("data").value = "";
            document.getElementById("medida").value = "";
            document.getElementById("observacoes").value = "";
            document.getElementById("usuario").value = "";
        } else {
            mostrarMensagem("Erro: " + resposta.message);
        }
    })
    .catch(err => {
        console.error(err);
        mostrarMensagem("Erro ao salvar.");
    });
}
window.onload = function () {
    carregarAlarmes();
};

function traduzirLocal(valor) {
    for (let grupo in locais) {
        const lista = locais[grupo];

        for (let item of lista) {
            if (item[0] === valor) {
                return item[1]; // nome bonito
            }
        }
    }

    return valor; // fallback
}

function carregarAlarmes() {
    fetch("php/listar_alarmes.php")
        .then(res => res.json())
        .then(dados => {
            const tbody1 = document.getElementById("historicoGat1");
            const tbody2 = document.getElementById("historicoGat2");

            tbody1.innerHTML = "";
            tbody2.innerHTML = "";

            dados.forEach(alarme => {
                const tr = document.createElement("tr");

                tr.innerHTML = `
                    <td>${tipos[alarme.tipo] || alarme.tipo}</td>
                    <td>${alarme.data}</td>
                    <td>${traduzirLocal(alarme.local)}</td>
                    <td>${alarme.medida}</td>
                    <td>${alarme.observacoes}</td>
                    <td>${alarme.usuario}</td>
                    <td><button class="btn-expandir" title="Editar registro" style="background:#f1c40f;" onclick = "editarAlarme(${alarme.id})">✏️<span>Alterar</span></button><button class="btn-expandir" title="Excluir registro" style="background:#e74c3c;" onclick="excluirAlarme(${alarme.id})">🗑️<span>Excluir</span></button></td>
                `;

                if (alarme.central === "gat1") {
                    tbody1.appendChild(tr);
                } else if (alarme.central === "gat2") {
                    tbody2.appendChild(tr);
                }
            });
        })
        .catch(err => console.error("Erro ao carregar:", err));
}

async function editarAlarme(id) {

    console.log("botão funcionando");
    document.getElementById("editId").value = id;
    const acao = "buscar";
    
    const formData = new FormData();


    formData.append("acao", acao);
    formData.append("id", id);

    try {
        //Solicita os dados
        const res = await fetch("php/editar_alarmes.php", {method: "POST", body: formData});
        //Recebe os dados
        const json = await res.json();
        console.log("ok");
        document.getElementById("central").value = json.dados.central;
        document.getElementById("tipo").value = json.dados.tipo;
        document.getElementById("local").value = json.dados.local;
        document.getElementById("data").value = json.dados.data;
        document.getElementById("medida").value = json.dados.medida;
        document.getElementById("observacoes").value = json.dados.observacoes;
        document.getElementById("usuario").value = json.dados.usuario;

    } catch (error) {
        console.error(error);
        mostrarMensagem("Erro ao salvar registro", "error");
    }
    
}
function excluirAlarme(id) {
    
    console.log("botão funcionando");
    if (!confirm("Tem certeza que deseja excluir?")) return;

    fetch("php/excluir_alarme.php", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ id: id })
    })
    .then(res => res.json())
    .then(resposta => {
        if (resposta.success) {
            mostrarMensagem("Excluído com sucesso!");
            carregarAlarmes();
        } else {
            mostrarMensagem("Erro ao excluir.");
        }
    })
    .catch(err => {
        console.error(err);
        alert("Erro na requisição.");
    });
}
