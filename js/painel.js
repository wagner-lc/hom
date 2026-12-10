// Novo painel.js com as mesmas lógicas do quartos.js para condicoes_gerais e pendencias

async function buscarDadosQuarto(quartoId) {
  try {
    const response = await fetch(`/php/carregar_quarto.php?quarto_id=${quartoId}`);
    const data = await response.json();
      //console.log(data.dados, quartoId);

    if (data.success) {
      return extrairResumoQuarto(data.dados, quartoId);
    } else {
      return null;
    }
  } catch (e) {
    console.error('Erro ao buscar dados do quarto', quartoId, e);
    return null;
  }
}

function calcularStatusDoLocal(statusList) {
  if (!statusList.length) return 'N/A';
  const counts = { bom: 0, regular: 0, ruim: 0 };
  statusList.forEach(status => {
    const s = status?.toLowerCase();
    if (s.includes('ruim')) counts.ruim++;
    else if (s.includes('bom')) counts.bom++;
    else if (s.includes('na')) counts.bom++;
  });
  if (counts.ruim) return 'Ruim';
  if (counts.bom) return 'Bom';
  return 'N/A';
}


function calcularMediaGeral(statusList) {
  return calcularStatusDoLocal(statusList);
  console.log(statusList);
}

function coletarPendencias(dados) {
  return dados.filter(item => item.status?.toLowerCase().includes('manutencao'));
}

function calcularStatusCondicoesGerais(itens, ambiente, tipoItem) {
  // Cálculo simples com prioridade para piores status
  const statusList = itens.map(i => i.status?.toLowerCase()).filter(Boolean);
  return calcularStatusDoLocal(statusList);
}

async function extrairResumoQuarto(dados, quartoId) {

    // Buscar tarefas pendentes
    let tarefasPendentes = [];
    try {
        const response = await fetch('/php/exibir_tarefas.php');
        if (response.ok) {
            const data = await response.json();
            tarefasPendentes = data.andamento
                .filter(tarefa =>
                    String(tarefa.local || '')
                        .trim()
                        .toLowerCase() === String(quartoId).trim().toLowerCase()
                )
                .map(tarefa => {
                    return `<strong>Tarefa pendente:</strong> ${tarefa.tipo} - ${tarefa.observacoes || 'Sem observações'}<br>`;
                });
        }
    } catch (error) {
        console.error('Erro ao buscar tarefas:', error);
    }

    // Buscar manutenções pendentes
    let manutencoesPendentes = [];
    try {
        const response = await fetch('/php/exibir_manutencoes.php');
        if (response.ok) {
            const data = await response.json();
            manutencoesPendentes = data.pendentes
                .filter(manutencao =>
                    String(manutencao.quarto || '')
                        .trim()
                        .toLowerCase() === String(quartoId).trim().toLowerCase() ||
                    String(manutencao.local || '')
                        .toLowerCase()
                        .includes(String(quartoId).trim().toLowerCase())
                )
                .map(manutencao => {
                    return `<strong>Manutenção pendente:</strong> ${manutencao.problema} - ${manutencao.observacoes || 'Sem observações'}<br>`;
                });
        }
    } catch (error) {
        console.error('Erro ao buscar manutenções:', error);
    }

    // Calcular última inspeção
    const datas = dados.map(item => new Date(item.data_registro));
    let dataMaisRecente = 'N/A';
    if (datas.length > 0) {
        const maisRecente = new Date(Math.max(...datas));
        dataMaisRecente = maisRecente.toLocaleDateString('pt-BR');
    }

    const reformaItem = dados.find(item => item.item_type === 'reforma');
    const bloqueioItem = dados.find(item => item.item_type === 'bloqueio');
    // Agrupar os dados
    const agrupado = {};
    dados.forEach(item => {
        const local = item.local || 'outro';
        const tipo = item.item_type || 'outro';
        if (!agrupado[local]) agrupado[local] = {};
        if (!agrupado[local][tipo]) agrupado[local][tipo] = [];
        agrupado[local][tipo].push(item);
    });

    const statusPorLocal = {};
    for (const local in agrupado) {
        statusPorLocal[local] = [];
        for (const tipo in agrupado[local]) {
            const status = calcularStatusCondicoesGerais(agrupado[local][tipo], local, tipo);
            statusPorLocal[local].push(status);
        }
    }

    const statusQuarto = calcularStatusDoLocal(statusPorLocal["quarto"] || []);
    const statusCB = calcularStatusDoLocal(statusPorLocal["cb"] || []);
    const condicoes_gerais = calcularMediaGeral([statusQuarto, statusCB]);

    const pendenciasInspecao = dados
        .filter(item => item.status && item.status.toLowerCase().includes('manutencao'))
        .map(item => {
            const local = nomesFormatados.local[item.local] || item.local;
            const tipo = nomesFormatados.tipo[item.item_type] || item.item_type;
            const subitem = nomesBonitos[item.local]?.[item.item_type]?.[item.subitem] || item.subitem;
            return `<strong>Atenção necessária:</strong> ${local} > ${tipo} > ${subitem}<br>`;
        });

    return {
        ultima_inspecao: dataMaisRecente,
        reforma: reformaItem?.data_manutencao
            ? new Date(reformaItem.data_manutencao).toLocaleDateString('pt-BR')
            : 'Não',
        bloqueio: bloqueioItem?.bloqueio || 'Não', // Apenas "Sim" ou "Não"
        data_bloqueio: bloqueioItem?.data_manutencao || null,
        motivo_bloqueio: bloqueioItem?.observacoes || null,
        condicoes_gerais,
        pendencias: [
            ...pendenciasInspecao,
            ...tarefasPendentes,
            ...manutencoesPendentes
        ]
    };
}


//Renderizar os cards com base nos dados acima
async function renderizarPainel() {
  const container = document.getElementById('painelQuartos');
  container.innerHTML = '';

  const andares = {
    "1º Andar": ["101", "102", "103", "104", "105", "113", "114", "115", "116", "117"],
    "2º Andar": ["201", "202", "203", "204", "205", "206", "207", "208", "209", "210", "211", "212", "213", "214", "215", "216", "217"],
    "3º Andar": ["301", "302", "303", "304", "305", "306", "307", "308", "309", "310", "311", "312"],
    "4º Andar": ["401", "402", "403", "404", "405", "406", "407", "408", "409", "410", "411", "412"],
    "5º Andar": ["501", "502", "503", "504", "505", "506", "507", "508", "509", "510", "511", "512"],
    "6º Andar": ["601", "602", "603", "604", "605", "606", "607", "608"]
  };

  for (const [andar, quartos] of Object.entries(andares)) {
    const grupo = document.createElement('div');
    grupo.classList.add('grupo-andar');

    const titulo = document.createElement('h2');
    titulo.textContent = andar;
    grupo.appendChild(titulo);

    const linha = document.createElement('div');
    linha.classList.add('linha-quartos');

    for (const quartoId of quartos) {
      const dados = await buscarDadosQuarto(quartoId);

      const card = document.createElement('a');
      card.classList.add('quarto-card');
      card.href = `quartos.php?quarto=${quartoId}`;

    const estaBloqueado = dados?.bloqueio === 'Sim';
        const iconeBloqueio = estaBloqueado ? '🔒' : '🔓';
        let infoBloqueio;
        if (estaBloqueado && dados?.bloqueio) {
            const dataFormatada = new Date(dados?.data_bloqueio).toLocaleDateString('pt-BR');
            infoBloqueio = `<p><b>${iconeBloqueio} Bloqueado até:</b> ${dataFormatada} - <b>Motivo:</b> ${dados?.motivo_bloqueio || 'Não especificado'}</p>`;
        } else {
            infoBloqueio = `<p><b>${iconeBloqueio} </b> Não</p>`;
        }
      card.innerHTML = `
        <div class="quarto-numero">${quartoId}</div>
        <p class="quarto-info"><b>🗓️ </b> ${dados?.ultima_inspecao || 'N/A'}</p>
        <p class="quarto-info"><b><i class="fa-solid fa-paint-roller"></i> </b> ${dados?.reforma || 'N/A'}</p>
        <p class="pendencias"><b>⚠️ </b> ${dados?.pendencias || 'N/A'}</p>
        ${infoBloqueio}
      `;

    let corStatus = '#ccc'; // padrão neutro
    
    const temBloqueio = dados?.bloqueio && dados.bloqueio !== 'Não';
    const cond = dados?.condicoes_gerais?.toLowerCase() || '';
    const pendencias = (dados?.pendencias || []).join(' ').toLowerCase();

    if (temBloqueio) {
    corStatus = '#000000' ; // preto = bloqueado
    } else if (pendencias.includes('atenção necessária')) {
    corStatus = '#F44336'; // vermelho
    } else if (pendencias.includes('manutenção') || pendencias.includes('tarefa')) {
    if (cond.includes('bom')) {
        corStatus = '#4CAF50'; // verde
    } else {
        corStatus = '#FFC107'; // amarelo
    }
    } else {
    // nenhuma pendência visível, só condição geral
    if (cond.includes('bom')) {
        corStatus = '#4CAF50'; // verde
    } else if (cond.includes('ruim')) {
        corStatus = '#FFC107'; // amarelo
    }
    }
    if (corStatus === '#000000') {
    card.style.color = 'red';
    }
    // Aplicar degradê linear como fundo do card
    card.style.backgroundImage = `linear-gradient(to bottom, ${corStatus} 0%, #ffffff 70%, #ffffff 100%)`;
    card.style.border =  `3px solid ${corStatus}`;

      linha.appendChild(card);
    }

    grupo.appendChild(linha);
    container.appendChild(grupo);
  }
}


document.addEventListener('DOMContentLoaded', renderizarPainel);
