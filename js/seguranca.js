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
        <table class="tabela-inspecao">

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
                        <input type="radio" name="${nome}" value="Novo" required>
                    </td>

                    <td>
                        <input type="radio" name="${nome}" value="Bom" required>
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

document.getElementById("andarSeguranca").addEventListener("change", inspecaoSeguranca);