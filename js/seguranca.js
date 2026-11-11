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

// =====================================================
// INSPEÇÃO DE SENSORES — MODAL EM LOTE
// =====================================================

function abrirModalInspecaoSensores() {

    if (document.getElementById("modalInspecaoSensores")) return;

    const hoje = new Date();

    const dataHoje = [
        hoje.getFullYear(),
        String(hoje.getMonth() + 1).padStart(2, "0"),
        String(hoje.getDate()).padStart(2, "0")
    ].join("-");

    // Protege os nomes dos locais ao inseri-los no HTML
    const escaparHTML = valor => String(valor).replace(/[&<>"']/g, caractere => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[caractere]);

    const modal = document.createElement("div");

    modal.id = "modalInspecaoSensores";
    modal.className = "modal-gatman hvac-modal-gatman";

    modal.innerHTML = `
        <section
            class="modal-gatman-conteudo hvac-modal-conteudo"
            role="dialog"
            aria-modal="true"
            aria-labelledby="tituloModalInspecaoSensores"
        >

            <header class="modal-gatman-header">
                <h3 id="tituloModalInspecaoSensores">
                    Nova inspeção de sensores
                </h3>

                <button
                    type="button"
                    class="modal-gatman-fechar"
                    aria-label="Fechar modal"
                    title="Fechar"
                >×</button>
            </header>

            <div class="modal-gatman-body">

                <p class="hvac-modal-instrucao">
                    Selecione o resultado da inspeção de cada quarto.
                </p>

                <div class="hvac-modal-campos">

                    <label>
                        Data da inspeção
                        <input
                            id="dataInspecaoSensores"
                            type="date"
                            value="${dataHoje}"
                        >
                    </label>

                    <label>
                        Observações
                        <textarea
                            id="obsInspecaoSensores"
                            rows="2"
                            placeholder="Observações da inspeção"
                        ></textarea>
                    </label>

                </div>

                <p class="hvac-modal-legenda">
                    <span class="hvac-legenda-feito">Feito</span>
                    <span class="hvac-legenda-dnd">DND</span>
                    <span>
                        Toque/clique para alternar:
                        sem seleção → Feito → DND → sem seleção.
                    </span>
                </p>

                <div class="hvac-locais-lista">

                    ${Object.entries(locais).map(([andar, itens]) => `

                        <section class="hvac-andar">

                            <h4>${escaparHTML(andar)}</h4>

                            <div class="hvac-locais-grid">

                                ${itens.map(([, nome]) => `

                                    <button
                                        type="button"
                                        class="hvac-local-btn"
                                        data-nome="${escaparHTML(nome)}"
                                        data-status=""
                                        aria-pressed="false"
                                    >
                                        ${escaparHTML(nome)}
                                    </button>

                                `).join("")}

                            </div>

                        </section>

                    `).join("")}

                </div>

                <div class="botoes-form hvac-modal-footer">

                    <button
                        type="button"
                        class="salvar-btn"
                        data-acao="cancelar"
                    >
                        ❌ Cancelar
                    </button>

                    <button
                        type="button"
                        class="salvar-btn"
                        id="btnSalvarInspecaoSensores"
                        data-acao="salvar"
                    >
                        💾 Salvar inspeção
                    </button>

                </div>

            </div>

        </section>
    `;

    document.body.appendChild(modal);

    // Fechamento do modal
    const fechar = () => modal.remove();

    modal.querySelector(".modal-gatman-fechar")
        .addEventListener("click", fechar);

    modal.querySelector('[data-acao="cancelar"]')
        .addEventListener("click", fechar);

    modal.addEventListener("click", evento => {
        if (evento.target === modal) fechar();
    });

    const fecharComEsc = evento => {
        if (evento.key === "Escape") fechar();
    };

    document.addEventListener("keydown", fecharComEsc);

    const removerModal = modal.remove.bind(modal);

    modal.remove = () => {
        document.removeEventListener("keydown", fecharComEsc);
        removerModal();
    };

    // Alternância: sem seleção → Feito → DND → sem seleção
    modal.querySelectorAll(".hvac-local-btn").forEach(botao => {

        botao.addEventListener("click", () => {

            const proximo = {
                "": "feito",
                feito: "dnd",
                dnd: ""
            }[botao.dataset.status];

            botao.dataset.status = proximo;

            botao.classList.toggle("feito", proximo === "feito");
            botao.classList.toggle("dnd", proximo === "dnd");

            botao.setAttribute(
                "aria-pressed",
                String(Boolean(proximo))
            );

        });

    });

    // Salvar inspeção
    modal.querySelector("#btnSalvarInspecaoSensores")
        .addEventListener("click", salvarInspecaoSensores);

    modal.querySelector("#dataInspecaoSensores").focus();
}


// =====================================================
// SALVAR INSPEÇÃO DOS SENSORES
// =====================================================

async function salvarInspecaoSensores() {

    const modal = document.getElementById("modalInspecaoSensores");

    if (!modal) return;

    const locaisSelecionados = [
        ...modal.querySelectorAll(".hvac-local-btn[data-status]")
    ]
        .filter(botao => botao.dataset.status)
        .map(botao => ({
            nome: botao.dataset.nome,
            status: botao.dataset.status === "dnd" ? "DND" : "Feito"
        }));

    if (!locaisSelecionados.length) {
        mostrarMensagem("Nenhum local selecionado.", "error");
        return;
    }

    const botaoSalvar = modal.querySelector("#btnSalvarInspecaoSensores");

    botaoSalvar.disabled = true;
    botaoSalvar.textContent = "Salvando...";

    try {

        const resposta = await fetch("php/salvar_inspecao_sensores.php", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({

                data: modal.querySelector("#dataInspecaoSensores").value || null,

                observacoes: modal.querySelector("#obsInspecaoSensores").value,

                locais: locaisSelecionados

            })
        });

        const resultado = await resposta.json();

        if (!resposta.ok || !resultado.success) {
            throw new Error(
                resultado.message || "Erro ao salvar a inspeção."
            );
        }

        modal.remove();

        mostrarMensagem("Inspeção de sensores salva!", "success");

        await carregarHistoricoSensores();

    } catch (erro) {

        console.error("Erro ao salvar inspeção dos sensores:", erro);

        mostrarMensagem(
            erro.message || "Erro ao salvar inspeção.",
            "error"
        );

        botaoSalvar.disabled = false;
        botaoSalvar.textContent = "💾 Salvar inspeção";

    }

}


// =====================================================
// CARREGAR HISTÓRICO DOS SENSORES
// =====================================================

async function carregarHistoricoSensores() {

    const container = document.getElementById("historicoConteudo");

    if (!container) return;

    const ano = document.getElementById("filtroAno")?.value || "";

    container.innerHTML = "Carregando histórico...";

    try {

        const resposta = await fetch(
            "php/historico_sensores.php?ano=" + encodeURIComponent(ano)
        );

        if (!resposta.ok) {
            throw new Error("Não foi possível carregar o histórico.");
        }

        const html = await resposta.text();

        container.innerHTML = html;

    } catch (erro) {

        console.error("Erro ao carregar histórico dos sensores:", erro);

        container.innerHTML = `
            <p class="mensagem-erro">
                Erro ao carregar histórico.
            </p>
        `;

    }

}




































const configSecoesSeguranca = {

    secoes: {

        cadastro: "cadastro",

        historico: "historico"

    },

    botoes: ".top-bar button",

    aoMostrar: {

        historico: carregarHistoricoSeguranca

    }

};

//Constante de objetos dos items

const seguranca = {

    // =====================================================
    // GAT 1 - 6º ANDAR
    // =====================================================

    "gat1-6": {

        direita: [
            "Luz área técnica",
            "Porta de emergência",
            "Porta de extração de fumaça",
            "Válvula coluna seca",
            "Luz escada de emergência"
        ],

        centro: [
            "Porta de emergência",
            "Porta de extração de fumaça",
            "Luz escada de emergência"
        ],

        esquerda: [
            "Luz staff HK",
            "Porta de emergência",
            "Porta de extração de fumaça",
            "Válvula coluna seca",
            "Luz escada de emergência"
        ],

        geral: [
            "Placas luminosas"
        ]
    },


    // =====================================================
    // GAT 1 - 5º ANDAR
    // =====================================================

    "gat1-5": {

        direita: [
            "Porta de emergência",
            "Porta de extração de fumaça",
            "Válvula coluna seca",
            "Luz escada de emergência",
            "Luz escritório HK",
            "Luz lavanderia"
        ],

        centro: [
            "Porta de emergência",
            "Porta de extração de fumaça",
            "Luz escada de emergência"
        ],

        esquerda: [
            "Porta de emergência",
            "Porta de extração de fumaça",
            "Válvula coluna seca",
            "Luz escada de emergência"
        ],
        
        geral: [
            "Placas luminosas"
        ]
    },


    // =====================================================
    // GAT 1 - 4º ANDAR
    // =====================================================

    "gat1-4": {

        direita: [
            "Porta de emergência",
            "Porta de extração de fumaça",
            "Válvula coluna seca",
            "Luz escada de emergência",
            "Luz escritório manutenção",
            "Luz HK"
        ],

        centro: [
            "Porta de emergência",
            "Porta de extração de fumaça",
            "Luz escada de emergência"
        ],

        esquerda: [
            "Porta de emergência",
            "Porta de extração de fumaça",
            "Válvula coluna seca",
            "Luz escada de emergência"
        ],
        
        geral: [
            "Placas luminosas"
        ]
    },


    // =====================================================
    // GAT 1 - 3º ANDAR
    // =====================================================

    "gat1-3": {

        direita: [
            "Porta de emergência",
            "Porta de extração de fumaça",
            "Válvula coluna seca",
            "Luz escada de emergência",
            "Luz HK",
            "Luz armazém"
        ],

        centro: [
            "Porta de emergência",
            "Porta de extração de fumaça",
            "Luz escada de emergência"
        ],

        esquerda: [
            "Porta de emergência",
            "Porta de extração de fumaça",
            "Válvula coluna seca",
            "Luz escada de emergência"
        ],
        
        geral: [
            "Placas luminosas"
        ]
    },


    // =====================================================
    // GAT 1 - 2º ANDAR
    // =====================================================

    "gat1-2": {

        direita: [
            "Porta de emergência",
            "Porta de extração de fumaça",
            "Válvula coluna seca",
            "Luz escada de emergência",
            "Luz vestiário masculino",
            "Luz vestiário feminino"
        ],

        centro: [
            "Porta de emergência",
            "Porta de extração de fumaça",
            "Luz escada de emergência"
        ],

        esquerda: [
            "Porta de emergência",
            "Porta de extração de fumaça",
            "Válvula coluna seca",
            "Luz escada de emergência"
        ],
        
        geral: [
            "Placas luminosas"
        ]
    },


    // =====================================================
    // GAT 1 - 1º ANDAR
    // =====================================================

    "gat1-1": {

        direita: [
            "Porta de emergência",
            "Porta de extração de fumaça",
            "Válvula coluna seca",
            "Luz escada de emergência",
            "Luz copa suja"
        ],

        centro: [
            "Porta de emergência",
            "Porta de extração de fumaça",
            "Luz escada de emergência"
        ],

        esquerda: [
            "Porta de emergência",
            "Porta de extração de fumaça",
            "Válvula coluna seca",
            "Luz room room",
            "Luz escada de emergência"
        ],
        
        geral: [
            "Placas luminosas"
        ]
    },


    // =====================================================
    // GAT 1 - TÉRREO
    // =====================================================

    "gat1-terreo": {

        geral: [
            "Porta de emergência sala de espera",
            "Luz escada de emergência",
            "Luz escada normal",
            "Luz banheiros",
            "Luz recepção",
            "Luz servidores",
            "Luz saída de emergência BackOffice",
            "Porta de emergência BackOffice",
            "Luz sala de eventos",
            "Porta de emergência sala de eventos",
            "Luz porta de emergência sala de eventos",
            "Placas luminosas"
        ]
    },


    // =====================================================
    // GAT 2 - 1º ANDAR
    // =====================================================

    "gat2-1": {

        geral: [
            "Luz terraço 1",
            "Luz terraço 2",
            "Luz terraço 3",
            "Luz terraço 4",
            "Luz escada de emergência",
            "Mangueira contra incêndio",
            "Placas luminosas"
        ]
    },


    // =====================================================
    // GAT 2 - 2º ANDAR
    // =====================================================

    "gat2-2": {

        geral: [
            "Luz externa 1",
            "Luz externa 2",
            "Luz escada de emergência",
            "Luz refeitório",
            "Mangueira contra incêndio",
            "Placas luminosas"
        ]
    },


    // =====================================================
    // GAT 2 - TÉRREO
    // =====================================================

    "gat2-terreo": {

        geral: [
            "Luz escada de emergência 1",
            "Luz escada de emergência 2",
            "Luz escada de emergência 3",
            "Porta de saída de emergência",
            "Placas luminosas"
        ]
    }

};

//Inserir andar

function inspecaoSeguranca() {

    const container = document.getElementById("inspecaoSeguranca");
    const andarSelecionado = document.getElementById("andarSeguranca").value;

    container.innerHTML = "";

    if (!andarSelecionado) {
        container.innerHTML = `<p>Selecione um andar para iniciar a inspeção.</p>`;
        return;
    }

    const configuracao = seguranca[andarSelecionado];

    if (!configuracao) {
        container.innerHTML = `<p>Não existem itens cadastrados para este andar.</p>`;
        return;
    }

    let html = `
        <table class="tabela-padrao">

            <thead>
                <tr>
                    <th>Item</th>
                    <th>Bom</th>
                    <th>Ruim</th>
                    <th>Atenção</th>
                    <th>Modelo</th>
                    <th>Observações</th>
                </tr>
            </thead>

            <tbody>
    `;


    for (const setor in configuracao) {

        html += `
            <tr class="titulo-setor">
                <td colspan="6">${setor}</td>
            </tr>
        `;


        configuracao[setor].forEach((item, index) => {

            const nome = `${andarSelecionado}-${setor}-${index}`;

            html += `
                <tr>

                    <td>${item}</td>

                    <td>
                        <input type="radio" name="${nome}" value="bom" required>
                    </td>

                    <td>
                        <input type="radio" name="${nome}" value="ruim" required>
                    </td>

                    <td>
                        <input type="radio" name="${nome}" value="manutencao" required>
                    </td>

                    <td>
                        <select name="modelo-${nome}">
                            <option value="">Selecione...</option>
                            <option value="novo">Novo</option>
                            <option value="antigo">Antigo</option>
                        </select>
                    </td>

                    <td>
                        <input type="text" name="observacoes-${nome}" placeholder="Observações...">
                    </td>

                </tr>
            `;
        });
    }


    html += `
            </tbody>

        </table>
    `;


    container.innerHTML = html;
}

//Salvar

async function salvarInspecaoSeguranca() {

    const andarSelecionado = document.getElementById("andarSeguranca").value;

    if (!andarSelecionado) {
        mostrarMensagem("Selecione um andar antes de salvar.");
        return;
    }


    const configuracao = seguranca[andarSelecionado];

    if (!configuracao) {
        mostrarMensagem("Não existem itens cadastrados para este andar.");
        return;
    }


    // Percorre os setores
    for (const setor in configuracao) {

        // Percorre os itens daquele setor
        for (let index = 0; index < configuracao[setor].length; index++) {

            const item = configuracao[setor][index];

            const nome = `${andarSelecionado}-${setor}-${index}`;


            // Status
            const statusSelecionado = document.querySelector(
                `input[name="${nome}"]:checked`
            );


            // Modelo
            const modelo = document.querySelector(
                `select[name="modelo-${nome}"]`
            );


            // Observações
            const observacoes = document.querySelector(
                `input[name="observacoes-${nome}"]`
            );


            // Se não marcou o status
            if (!statusSelecionado) {

                mostrarMensagem(`Selecione o status do item: ${item}`);

                return;
            }


            const formData = new FormData();


            formData.append("andar", andarSelecionado);
            formData.append("setor", setor);
            formData.append("item", item);
            formData.append("status", statusSelecionado.value);

            formData.append(
                "modelo",
                modelo ? modelo.value : ""
            );

            formData.append(
                "observacoes",
                observacoes ? observacoes.value : ""
            );


            try {

                const resposta = await fetch(
                    "php/salvar_seguranca.php",
                    {
                        method: "POST",
                        body: formData
                    }
                );


                const dados = await resposta.json();


                if (!dados.sucesso) {

                    mostrarMensagem(
                        `Erro ao salvar "${item}": ${dados.mensagem}`
                    );

                    return;
                }


            } catch (erro) {

                console.error(erro);

                mostrarMensagem(
                    `Erro de comunicação ao salvar "${item}".`
                );

                return;
            }
        }
    }


    mostrarMensagem("Inspeção de segurança salva com sucesso!");
}

// Selecionar todos

function selecionarTodosSeguranca(status) {

    const container = document.getElementById("inspecaoSeguranca");

    const radios = container.querySelectorAll(
        'input[type="radio"]'
    );

    radios.forEach(radio => {

        if (radio.value === status) {
            radio.checked = true;
        }
    });
}

// Histórico

let historicoSeguranca = [];


async function carregarHistoricoSeguranca() {

    const container = document.getElementById("historicoSeguranca");

    container.innerHTML = `
        <p>Carregando histórico...</p>
    `;


    try {

        const resposta = await fetch(
            "php/exibir_seguranca.php"
        );

        const dados = await resposta.json();


        if (!dados.sucesso) {

            container.innerHTML = `
                <p>${dados.mensagem}</p>
            `;

            console.error(dados.erro);

            return;
        }


        if (!dados.dados || dados.dados.length === 0) {

            container.innerHTML = `
                <p>
                    Nenhuma inspeção de segurança encontrada.
                </p>
            `;

            return;
        }


        historicoSeguranca = dados.dados;

        exibirCardsSeguranca(historicoSeguranca);


    } catch (erro) {

        console.error(erro);

        container.innerHTML = `
            <p>
                Erro ao carregar o histórico de segurança.
            </p>
        `;
    }
}

// Botão cards

function exibirCardsSeguranca(dados) {

    const container = document.getElementById("historicoSeguranca");

    container.innerHTML = "";


    dados.forEach(registro => {

        const modelo = registro.modelo
            ? registro.modelo
            : "N/A";


        const observacoes = registro.observacoes
            ? registro.observacoes
            : "—";


        let classeStatus = "";

        if (registro.status === "Bom") {
            classeStatus = "status-bom";
        }

        else if (registro.status === "Ruim") {
            classeStatus = "status-ruim";
        }

        else if (registro.status === "manutencao") {
            classeStatus = "status-atencao";
        }


        const card = document.createElement("div");

        card.className = "card-inspecao-seguranca";


        card.innerHTML = `

            <div class="card-seguranca-topo">

                <strong>
                    ${registro.item}
                </strong>

                <span class="${classeStatus}">
                    ${registro.status}
                </span>

            </div>


            <div class="card-seguranca-info">

                <div>
                    <strong>Andar:</strong>
                    ${registro.andar}
                </div>

                <div>
                    <strong>Setor:</strong>
                    ${registro.setor}
                </div>

                <div>
                    <strong>Modelo:</strong>
                    ${modelo}
                </div>

                <div>
                    <strong>Observações:</strong>
                    ${observacoes}
                </div>

            </div>


            <div class="card-seguranca-rodape">

                <span>
                    👤 ${registro.usuario}
                </span>

                <span>
                    ${registro.data_inspecao}
                </span>

            </div>

        `;


        container.appendChild(card);
    });
}

// Botão tudo

function exibirTudoSeguranca(dados) {

    const container = document.getElementById("historicoSeguranca");

    container.innerHTML = "";


    const tabela = document.createElement("table");

    tabela.className = "tabela-padrao";


    tabela.innerHTML = `

        <thead>

            <tr>
                <th>Andar</th>
                <th>Setor</th>
                <th>Item</th>
                <th>Status</th>
                <th>Modelo</th>
                <th>Observações</th>
                <th>Data manutenção</th>
                <th>Data inspeção</th>
                <th>Usuário</th>
            </tr>

        </thead>

        <tbody></tbody>

    `;


    const tbody = tabela.querySelector("tbody");


    dados.forEach(registro => {

        const tr = document.createElement("tr");


        tr.innerHTML = `

            <td>${registro.andar || ""}</td>

            <td>${registro.setor || ""}</td>

            <td>${registro.item || ""}</td>

            <td>${registro.status || ""}</td>

            <td>${registro.modelo || "N/A"}</td>

            <td>${registro.observacoes || "—"}</td>

            <td>${registro.data_manutencao || "—"}</td>

            <td>${formatarDataBR(registro.data_inspecao) || ""}</td>

            <td>${registro.usuario || ""}</td>

        `;


        tbody.appendChild(tr);
    });


    container.appendChild(tabela);
}

const configBreadcrumbSeguranca = {
    container: ".breadcrumb-gatman",
    inicioUrl: "manutencoes.php",
    itens: [
        { nome: "Apontamentos" },
        { nome: "Segurança" }
    ]
};

document.addEventListener("DOMContentLoaded", () => {
    breadcrumbGatman.iniciar(configBreadcrumbSeguranca);
});

document.getElementById("andarSeguranca").addEventListener("change", inspecaoSeguranca);
document.getElementById("salvarInspecaoSegurancaBtn").addEventListener("click", salvarInspecaoSeguranca);
document.getElementById("geralSeguranca_bom").addEventListener("change", () => { selecionarTodosSeguranca("bom");});
document.getElementById("geralSeguranca_ruim").addEventListener("change", () => { selecionarTodosSeguranca("ruim");});
document.getElementById("geralSeguranca_manutencao").addEventListener("change", () => { selecionarTodosSeguranca("manutencao");});
document.getElementById("mostrarCardsSeguranca").addEventListener("click", () => {exibirCardsSeguranca(historicoSeguranca);});
document.getElementById("mostrarTudoSeguranca").addEventListener("click", () => { exibirTudoSeguranca(historicoSeguranca);});
