
document.addEventListener('DOMContentLoaded', () => {
    carregarHistorico();
});

function mostrarSecao(secao) {
    document.getElementById('cadastro').style.display = secao === 'cadastro' ? 'block' : 'none';
    document.getElementById('historico').style.display = secao === 'historico' ? 'block' : 'none';

    const botoes = document.querySelectorAll('.top-bar button');
    botoes.forEach(btn => btn.classList.remove('active'));

    const ativo = secao === 'cadastro' ? botoes[0] : botoes[1];
    ativo.classList.add('active');

    if (secao === 'historico') {
        carregarHistorico();
    }
}

async function salvarInspecao() {
    // Primeiro pega a data escolhida (PC ou mobile)
    let dataEscolhida = document.getElementById("data_pc")?.value;
    if (!dataEscolhida) {
        dataEscolhida = document.getElementById("data_mobile")?.value;
    }

    // Se não tiver data escolhida → pega data/hora atual
    let dataHoraSalvar;
    if (dataEscolhida) {
        dataHoraSalvar = dataEscolhida + " 00:00:00"; // se usuário escolhe só a data
    } else {
        const agora = new Date();
        const dataFormatada = agora.toISOString().slice(0, 10);
        const horaFormatada = `${String(agora.getHours()).padStart(2, '0')}:${String(agora.getMinutes()).padStart(2, '0')}:${String(agora.getSeconds()).padStart(2, '0')}`;
        dataHoraSalvar = `${dataFormatada} ${horaFormatada}`;
    }

    const usuario = sessionStorage.getItem('usuario') || localStorage.getItem('usuario') || 'Sistema';

    const formData = {
        data: dataHoraSalvar,
        usuario_nome: usuario,
        obs: document.getElementById('obs')?.value || null,
        quarto: document.getElementById('localLegionella')?.value || null,
        temp_quente: document.getElementById('temp_quente')?.value,
        temp_fria: document.getElementById('temp_fria')?.value,
        cloro: document.getElementById('cloro')?.value,
        ph: document.getElementById('ph')?.value,
        gat1_caldeira1: document.querySelector('[name="gat1_caldeira1"]')?.value,
        gat1_caldeira2: document.querySelector('[name="gat1_caldeira2"]')?.value,
        gat1_saida: document.querySelector('[name="gat1_saida"]')?.value,
        gat1_retorno1: document.querySelector('[name="gat1_retorno1"]')?.value,
        gat1_retorno2: document.querySelector('[name="gat1_retorno2"]')?.value,
        gat1_agua: document.querySelector('[name="gat1_agua"]')?.value,
        gat2_caldeira1: document.querySelector('[name="gat2_caldeira1"]')?.value,
        gat2_caldeira2: document.querySelector('[name="gat2_caldeira2"]')?.value,
        gat2_saida: document.querySelector('[name="gat2_saida"]')?.value,
        gat2_retorno1: document.querySelector('[name="gat2_retorno1"]')?.value,
        gat2_retorno2: document.querySelector('[name="gat2_retorno2"]')?.value,
        gat2_agua: document.querySelector('[name="gat2_agua"]')?.value
    };

    // Converter vazios → null e números → float
    Object.keys(formData).forEach(key => {
        if (formData[key] === '' || formData[key] === undefined) {
            formData[key] = null;
        } else if (!isNaN(formData[key]) && key !== 'quarto' && key !== 'obs') {
            formData[key] = parseFloat(formData[key]);
        }
    });

    try {
        const response = await fetch('php/salvar_apontamento_legionella.php', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(formData)
        });

        const resultado = await response.json();

        if (resultado.success) {
            mostrarMensagem('Salvo!', 'success');
            limparCamposMedicao();
        } else {
            mostrarMensagem(resultado.message || 'Erro ao salvar.', 'error');
        }
    } catch (erro) {
        console.error('Erro ao salvar:', erro);
        mostrarMensagem('Erro ao conectar com o servidor.', 'error');
    }
}

// Função para limpar os campos manualmente
    function limparCamposMedicao() {
        // Limpar campos básicos
        document.getElementById('obs').value = '';
        document.getElementById('localLegionella').value = '';
        
        // Limpar campos de medição
        const camposNumericos = [
            'temp_quente', 'temp_fria', 'cloro', 'ph',
            'gat1_caldeira1', 'gat1_caldeira2', 'gat1_saida', 
            'gat1_retorno1', 'gat1_retorno2', 'gat1_agua',
            'gat2_caldeira1', 'gat2_caldeira2', 'gat2_saida',
            'gat2_retorno1', 'gat2_retorno2', 'gat2_agua'
        ];
        
        camposNumericos.forEach(id => {
            const campo = document.getElementById(id) || document.querySelector(`[name="${id}"]`);
            if (campo) campo.value = '';
        });
    }

    function formatarDataHora(datahora) {
        if (!datahora) return '-';
        const [data, hora] = datahora.split(' ');
        return `${data.split('-').reverse().join('/')} ${hora || ''}`;
    }
    // Converter data para "dd/mm/yyyy"
    function formatarDataApenasDia(data) {
        const d = new Date(data);
        const dia = String(d.getDate()).padStart(2, '0');
        const mes = String(d.getMonth() + 1).padStart(2, '0');
        const ano = d.getFullYear();
        return `${dia}/${mes}/${ano}`;
    }

    // Opcional: se quiser manter a exibição de hora no campo da data
    function formatarDataHora(data) {
        const d = new Date(data);
        const dia = String(d.getDate()).padStart(2, '0');
        const mes = String(d.getMonth() + 1).padStart(2, '0');
        const ano = d.getFullYear();
        const hora = String(d.getHours()).padStart(2, '0');
        const min = String(d.getMinutes()).padStart(2, '0');
        return `${dia}/${mes}/${ano} ${hora}:${min}`;
    }
//Histórico

let dadosLegionellaOriginais = [];

async function carregarHistorico() {
    const container = document.getElementById('historicoConteudo');
    container.innerHTML = 'Carregando...';

    try {
        const res = await fetch('php/historico_legionella.php');
        const result = await res.json();

        if (!result.success) {
            container.innerHTML = 'Erro ao carregar dados.';
            console.error("Erro ao carregar dados:", result.message);
            return;
        }

        dadosLegionellaOriginais = result.dados;

        // Preencher os selects de Quarto e Usuário (esses sim são dinâmicos)
        const selectQuarto = document.getElementById('filtroQuarto');
        const selectUsuario = document.getElementById('filtroUsuario');

        const quartosUnicos = [...new Set(result.dados.map(d => d.quarto))].sort();
        const usuariosUnicos = [...new Set(result.dados.map(d => d.usuario_nome))].sort();

        selectQuarto.innerHTML = `<option value="">Todos os quartos</option>` +
            quartosUnicos.map(q => `<option value="${q}">${q}</option>`).join('');

        selectUsuario.innerHTML = `<option value="">Todos os usuários</option>` +
            usuariosUnicos.map(u => `<option value="${u}">${u}</option>`).join('');

        // Apenas exibe os dados já filtráveis via HTML existente
        aplicarFiltros();

    } catch (erro) {
        console.error("Erro na requisição:", erro);
        container.innerHTML = 'Erro ao carregar dados.';
    }
}

function aplicarFiltros() {
  const ano = document.getElementById('filtroAno').value;
  const mes = parseInt(document.getElementById('filtroMes').value);
  const dataInicio = document.getElementById('filtroDataInicio').value;
  const dataFim = document.getElementById('filtroDataFim').value;
  const obs = document.getElementById('filtroObs').value.trim().toLowerCase();
  const ocultarFolgas = document.getElementById('filtroOcultarFolgas').checked;
  const quartoSelecionado = document.getElementById('filtroQuarto').value;
  const usuarioSelecionado = document.getElementById('filtroUsuario').value;

  const filtrados = dadosLegionellaOriginais.filter(item => {
    const dataItem = new Date(item.data);
    const anoItem = dataItem.getFullYear();
    const mesItem = dataItem.getMonth() + 1;

    const dentroAno = !ano || anoItem == ano;
    const dentroMes = !mes || mesItem == mes;
    const dentroInicio = !dataInicio || new Date(item.data) >= new Date(dataInicio);
    const dentroFim = !dataFim || new Date(item.data) <= new Date(dataFim);
    const contemObs = !obs || (item.obs && item.obs.toLowerCase().includes(obs));
    const quartoOk = !quartoSelecionado || item.quarto === quartoSelecionado;
    const usuarioOk = !usuarioSelecionado || item.usuario_nome === usuarioSelecionado;

    const camposFolga = [
      'quarto', 'temp_quente', 'temp_fria', 'cloro', 'ph',
      'gat1_caldeira1', 'gat1_caldeira2', 'gat1_saida',
      'gat1_retorno1', 'gat1_retorno2', 'gat1_agua',
      'gat2_caldeira1', 'gat2_caldeira2', 'gat2_saida',
      'gat2_retorno1', 'gat2_retorno2', 'gat2_agua'
    ];
    const ehFolga = camposFolga.every(c => item[c] === '-' || item[c] === '' || item[c] === null);

    if (ocultarFolgas && ehFolga) return false;

    return dentroAno && dentroMes && dentroInicio && dentroFim && contemObs && quartoOk && usuarioOk;
  });

  renderizarTabela(filtrados);
}

function renderizarTabela(registros) {
    const container = document.getElementById('historicoConteudo');

    registros.sort((a, b) => new Date(b.data) - new Date(a.data)); // recentes no topo

    const linhas = registros.map(item => {
        const camposVazios = [
            'quarto', 'temp_quente', 'temp_fria', 'cloro', 'ph',
            'gat1_caldeira1', 'gat1_caldeira2', 'gat1_saida',
            'gat1_retorno1', 'gat1_retorno2', 'gat1_agua',
            'gat2_caldeira1', 'gat2_caldeira2', 'gat2_saida',
            'gat2_retorno1', 'gat2_retorno2', 'gat2_agua'
        ].every(campo => item[campo] === '-' || item[campo] === '' || item[campo] === null);

        if (camposVazios) {
            return `
                <tr class="folga">
                    <td><strong>${formatarDataApenasDia(item.data)}</strong></td>
                    <td colspan="21" style="text-align: center;">Folga</td>
                </tr>
            `;
        }

        return `
            <tr>
                <td>${formatarDataHora(item.data)}</td>
                <td>${item.usuario_nome}</td>
                <td>${item.quarto}</td>
                <td>${item.temp_quente}</td>
                <td>${item.temp_fria}</td>
                <td>${item.cloro}</td>
                <td>${item.ph}</td>
                <td>${item.gat1_caldeira1}</td>
                <td>${item.gat1_caldeira2}</td>
                <td>${item.gat1_saida}</td>
                <td>${item.gat1_retorno1}</td>
                <td>${item.gat1_retorno2}</td>
                <td><strong>${item.media_retorno_gat1}</strong></td>
                <td>${item.gat1_agua}</td>
                <td>${item.gat2_caldeira1}</td>
                <td>${item.gat2_caldeira2}</td>
                <td>${item.gat2_saida}</td>
                <td>${item.gat2_retorno1}</td>
                <td>${item.gat2_retorno2}</td>
                <td><strong>${item.media_retorno_gat2}</strong></td>
                <td>${item.gat2_agua}</td>
                <td>${item.obs || ''}</td>
            </tr>
        `;
    }).join('');

    container.innerHTML = `
        <div id="divisorH3"><h3>Histórico de Medições</h3></div>
        <div class="tabela-wrapper">
            <table data-orientacao="landscape" class="tabela-base tabela-legionella"  data-titulo="MEDIDAS de CONTROLE e PREVENÇÃO de LEGIONELLA">
                <thead>
                    <tr>
                        <th>Data</th>
                        <th>Usuário</th>
                        <th>Quarto</th>
                        <th>Temp. Quente</th>
                        <th>Temp. Fria</th>
                        <th>Cloro</th>
                        <th>pH</th>
                        <th>Gat1 Caldeira 1</th>
                        <th>Gat1 Caldeira 2</th>
                        <th>Gat1 Saída</th>
                        <th>Gat1 Retorno 1</th>
                        <th>Gat1 Retorno 2</th>
                        <th>Gat1 Média Retorno</th>
                        <th>Gat1 Água</th>
                        <th>Gat2 Caldeira 1</th>
                        <th>Gat2 Caldeira 2</th>
                        <th>Gat2 Saída</th>
                        <th>Gat2 Tanque 1</th>
                        <th>Gat2 Tanque 2</th>
                        <th>Gat2 Média</th>
                        <th>Gat2 Água</th>
                        <th>Observações</th>
                    </tr>
                </thead>
                <tbody>${linhas}</tbody>
            </table>
        </div>
    `;
}

// Eventos dos botões
document.getElementById('btnAplicarFiltros').addEventListener('click', aplicarFiltros);

document.getElementById('btnLimparFiltros').addEventListener('click', () => {
  document.getElementById('filtroMes').value = '';
  document.getElementById('filtroAno').value = '';
  document.getElementById('filtroDataInicio').value = '';
  document.getElementById('filtroDataFim').value = '';
  document.getElementById('filtroObs').value = '';
  document.getElementById('filtroQuarto').value = '';
  document.getElementById('filtroUsuario').value = '';
  document.getElementById('filtroOcultarFolgas').checked = false;
  aplicarFiltros();
});




