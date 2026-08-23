function mostrarSecao(secao) {
    document.getElementById('cadastro').style.display = secao === 'cadastro' ? 'block' : 'none';
    document.getElementById('historico').style.display = secao === 'historico' ? 'block' : 'none';

    const botoes = document.querySelectorAll('.top-bar button');
    botoes.forEach(btn => btn.classList.remove('active'));

    const ativo = secao === 'cadastro' ? botoes[0] : botoes[1];
    ativo.classList.add('active');

    if (secao === 'historico') {
        carregarHistoricoSeguranca();
    }
}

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

            <td>${registro.data_inspecao || ""}</td>

            <td>${registro.usuario || ""}</td>

        `;


        tbody.appendChild(tr);
    });


    container.appendChild(tabela);
}

document.getElementById("andarSeguranca").addEventListener("change", inspecaoSeguranca);
document.getElementById("salvarInspecaoSegurancaBtn").addEventListener("click", salvarInspecaoSeguranca);
document.getElementById("geralSeguranca_bom").addEventListener("change", () => { selecionarTodosSeguranca("bom");});
document.getElementById("geralSeguranca_ruim").addEventListener("change", () => { selecionarTodosSeguranca("ruim");});
document.getElementById("geralSeguranca_manutencao").addEventListener("change", () => { selecionarTodosSeguranca("manutencao");});
document.getElementById("mostrarCardsSeguranca").addEventListener("click", () => {exibirCardsSeguranca(historicoSeguranca);});
document.getElementById("mostrarTudoSeguranca").addEventListener("click", () => { exibirTudoSeguranca(historicoSeguranca);});