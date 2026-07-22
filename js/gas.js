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

        const linhas = dados.map(item => `
            <tr>
                <td>${formatarDataCompleta(item.data)}</td>
                <td>${item.gas_gat1 !== null ? item.gas_gat1 : '-'}</td>
                <td>${item.gas_gat2 !== null ? item.gas_gat2 : '-'}</td>                
                <td>${item.obs || '-'}</td>
                <td>${item.usuario_nome || '-'}</td>
            </tr>
        `).join('');
		/*Retiradas----------
        	<td>${item.consumo_gat1 !== null ? formatarConsumo(item.consumo_gat1) : '-'}</td>
            <td>${item.consumo_gat2 !== null ? formatarConsumo(item.consumo_gat2) : '-'}</td>*/
        container.innerHTML = `
            <div id="divisorH3"><h3>Histórico de Medições de Gás</h3></div>
            <div class="tabela-container">
                <table class="tabela-gas" data-titulo="Medições de gás">
                    <colgroup>
                    	<col style="width: 23%;">
                        <col style="width: 15%;">
                        <col style="width: 15%;">
                        <col style="width: 27%;">
                        <col style="width: 20%;">
              		</colgroup>
              		<thead>
                        <tr>
                            <th>Data</th>
                            <th>GAT 1</th>
                            <th>GAT 2</th>
                            <th>Observações</th>
                            <th>Usuário</th>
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
