document.addEventListener('DOMContentLoaded', () => {
    carregarHistoricoGas();
});

function mostrarSecao(secao) {
    document.getElementById('cadastro').style.display = secao === 'cadastro' ? 'block' : 'none';
    document.getElementById('historico').style.display = secao === 'historico' ? 'block' : 'none';

    const botoes = document.querySelectorAll('.top-bar button');
    botoes.forEach(btn => btn.classList.remove('active'));

    const ativo = secao === 'cadastro' ? botoes[0] : botoes[1];
    ativo.classList.add('active');

    if (secao === 'historico') {
        carregarHistoricoGas();
    }
}

async function salvarInspecao() {
    const gasGat1 = document.getElementById('gas_Gat1').value;
    const gasGat2 = document.getElementById('gas_Gat2').value;
    const obs     = document.getElementById('obs').value;
    const data    = document.getElementById('data').value; // <- pega a data (YYYY-MM-DD)

    const dados = new FormData();
    dados.append('gas_gat1', gasGat1);
    dados.append('gas_gat2', gasGat2);
    dados.append('obs', obs);
    dados.append('data', data); // <- envia pro PHP


    try {
        const resposta = await fetch('php/salvar_gas.php', {
            method: 'POST',
            body: dados
        });

        const resultado = await resposta.json();

        if (resultado.success) {
            mostrarMensagem('Medição salva com sucesso!', 'verde');
            limparCamposGas();
        } else {
            mostrarMensagem('Erro ao salvar: ' + resultado.message, 'vermelho');
        }
    } catch (erro) {
        console.error(erro);
        mostrarMensagem('Erro de rede ao salvar!', 'vermelho');
    }
}
function limparCamposGas() {
    document.getElementById('gas_Gat1').value = '';
    document.getElementById('gas_Gat2').value = '';
    document.getElementById('obs').value = '';
}

async function carregarHistoricoGas() {
    const container = document.getElementById('historicoGas');
    container.innerHTML = 'Carregando...';

    try {
        const res = await fetch('php/historico_gas.php');
        const json = await res.json();

        if (!json.success) {
            container.innerHTML = 'Erro ao carregar dados.';
            return;
        }

        const dados = json.dados.map(item => ({
            ...item,
            gas_gat1: item.gas_gat1 !== null ? parseInt(item.gas_gat1) : null,
            gas_gat2: item.gas_gat2 !== null ? parseInt(item.gas_gat2) : null,
            data: item.data // já vem no formato yyyy-mm-dd
        }));

        // calcular consumo comparando com o próximo (mais antigo)
        dados.forEach((item, idx, arr) => {
            const anterior = arr[idx + 1];
            item.consumo_gat1 = (anterior && item.gas_gat1 !== null && anterior.gas_gat1 !== null)
                ? item.gas_gat1 - anterior.gas_gat1 : null;
            item.consumo_gat2 = (anterior && item.gas_gat2 !== null && anterior.gas_gat2 !== null)
                ? item.gas_gat2 - anterior.gas_gat2 : null;
        });

        const linhas = dados.map(item => {
            const botaoEditar = (typeof nivelAcesso !== 'undefined' && nivelAcesso === 'admin') 
            ? `<button class="btn-expandir" title="Alterar inspeção" style="background:#f1c40f;" onclick="editGas(${item.id})">✏️ <span>Alterar</span></button>`
                : "";
            const botaoExcluir = (typeof nivelAcesso !== 'undefined' && nivelAcesso === 'admin')
                ? `<button class="btn-expandir" title="Excluir inspeção" style="background:#e74c3c;" onclick="excluirGas(${item.id})">🗑️ <span>Excluir</span></button>`
                : "";
                return `
                    <tr data-id="${item.id}">

                        <td class="editavel" data-coluna="data">
                            ${formatarDataCompleta(item.data)}
                        </td>

                        <td class="editavel" data-coluna="gas_gat1">
                            ${item.gas_gat1 !== null ? item.gas_gat1 : '-'}
                        </td>

                        <td class="editavel" data-coluna="gas_gat2">
                            ${item.gas_gat2 !== null ? item.gas_gat2 : '-'}
                        </td>

                        <td class="editavel" data-coluna="obs">
                            ${item.obs || '-'}
                        </td>

                        <td>
                            ${item.usuario_nome || '-'}
                        </td>

                        <td>
                            ${botaoEditar} ${botaoExcluir}
                        </td>

                    </tr>
                
        `}).join('');
		/*Retiradas----------
        	<td>${item.consumo_gat1 !== null ? formatarConsumo(item.consumo_gat1) : '-'}</td>
            <td>${item.consumo_gat2 !== null ? formatarConsumo(item.consumo_gat2) : '-'}</td>*/
        container.innerHTML = `
            <div id="divisorH3"><h3>Histórico de Medições de Gás</h3></div>
            <div class="tabela-container">
                <table class="tabela-gas" data-titulo="Medições de gás">
                    <colgroup>
                    	<col style="width: 15%;">
                        <col style="width: 13%;">
                        <col style="width: 12%;">
                        <col style="width: 25%;">
                        <col style="width: 15%;">
                        <col style="width: 30%;">
              		</colgroup>
              		<thead>
                        <tr>
                            <th>Data</th>
                            <th>GAT 1</th>
                            <th>GAT 2</th>
                            <th>Observações</th>
                            <th>Usuário</th>
                            <th>Ações</th>
                        </tr>
                    </thead>
                    <tbody>${linhas}</tbody>
                </table>
            </div>
        `;
    } catch (err) {
        console.error(err);
        container.innerHTML = 'Erro ao carregar histórico.';
    }
}

// Função para formatar o consumo
function formatarConsumo(consumo) {
    if (consumo > 0) {
        return `<span style="color: red;">▲ ${consumo}</span>`;
    } else if (consumo < 0) {
        return `<span style="color: green;">▼ ${Math.abs(consumo)}</span>`;
    } else {
        return '<span style="color: blue;">-</span>';
    }
}

// Função para formatar o mês abreviado
function formatarMesAbreviado(mesAno) {
    const [mes] = mesAno.split('/');
    const meses = {
        'January': 'Janeiro', 'February': 'Fevereiro', 'March': 'Março',
        'April': 'Abril', 'May': 'Maio', 'June': 'Junho',
        'July': 'Julho', 'August': 'Agosto', 'September': 'Setembro',
        'October': 'Outubro', 'November': 'Novembro', 'December': 'Dezembro'
    };
    return meses[mes];
}
function formatarDataCompleta(dataISO) {
    if (!dataISO) return '-';
    const data = new Date(dataISO);
    return data.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric' });
}

async function editGas(id) {
    //Mostrar o form
    const show = document.getElementById("editFormContainer");
    show.style.display = (show) ? "block" : "none";
    //Associa o id
    document.getElementById("editId").value = id;
    const acao = "buscar";
    
    const formData = new FormData();


    formData.append("acao", acao);
    formData.append("id", id);
    try {
        //Solicita os dados
        const res = await fetch("php/editar_gas.php", {method: "POST", body: formData});
        //Recebe os dados
        const json = await res.json();
        //Preenche o form
        document.getElementById("editData").value = json.dados.data;
        document.getElementById("editGasGat1").value = json.dados.gas_gat1;
        document.getElementById("editGasGat2").value = json.dados.gas_gat2;
        document.getElementById("editObs").value = json.dados.obs;        
    } catch (error) {
        console.error(error);
        mostrarMensagem("Erro ao salvar registro", "error")        
    }    
}

function cancelarEditGas() {
    const close = document.getElementById("editFormContainer");
    close.style.display = (close) ? "none" : "block";
}

async function salvarEditGas() {
    const id = document.getElementById("editId").value;
    const data = document.getElementById("editData").value;
    const gasGat1 = document.getElementById("editGasGat1").value;
    const gasGat2 = document.getElementById("editGasGat2").value;
    const obs = document.getElementById("editObs").value;
    const acao = "editar";
    

    const formData = new FormData();

    formData.append("acao", acao);
    formData.append("id", id);
    formData.append("data", data);
    formData.append("gas_gat1", gasGat1);
    formData.append("gas_gat2", gasGat2);
    formData.append("obs", obs);
    
    try{
        const res = await fetch("php/editar_gas.php", {method: "POST", body: formData});
        //Recebe os dados
        const json = await res.json();

        mostrarMensagem(json.message, json.success ? "success" : "error");

        if (json.success) {

            document.getElementById("editData").value = "";            
            document.getElementById("editGasGat1").value = "";
            document.getElementById("editGasGat2").value = "";
            document.getElementById("editObs").value = "";

            carregarHistoricoGas();
        }
    } catch(error){
        console.error(error);
        mostrarMensagem("Erro ao salvar registro", "error");
    }

}

window.excluirGas = function excluirGas(id) {
    if (confirm('Tem certeza que deseja excluir esta leitura?')) {
        console.log("Excluindo ID:", id); // 👈 debug
        fetch(`php/excluir_gas.php?id=${id}`)
            .then(response => response.text()) // 👈 veja o retorno bruto
            .then(text => {
                console.log("Resposta bruta:", text);
                const data = JSON.parse(text);
                if (data.success) {
                    mostrarMensagem("Inspeção excluída com sucesso!", "sucesso");
                    carregarHistoricoGas();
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

const configGas = {
    tabela: ".tabela-gas",

    salvar: "php/salvar_gas.php",

    colunas: {

        data: {
            tipo: "date"
        },

        gas_gat1: {
            tipo: "texto",
        },

        gas_gat2: {
            tipo: "texto",
        },

        obs: {
            tipo: "texto"
        }

    }

};


document.addEventListener("DOMContentLoaded", () => {
console.log("CONFIG GAS:", configGas);
console.log("TABELA GAS:", document.querySelector(configGas.tabela));
    dataGrid.init(configGas);

});