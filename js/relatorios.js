let relatorioAtual = null;

function escaparRelatorio(valor) {
    return escaparHTML(String(valor ?? ''));
}

function dataBRRelatorio(valor) {
    const partes = String(valor ?? '').slice(0, 10).split('-');
    return partes.length === 3 ? `${partes[2]}/${partes[1]}/${partes[0]}` : '—';
}

function rotuloLegivelRelatorio(valor, campo = '') {
    const texto = String(valor ?? '').trim();
    if (!texto) return '—';
    const chave = texto.toLocaleLowerCase('pt-BR').replace(/\s+/g, ' ').trim();
    const dicionario = rotuloLegivelRelatorio.dicionario || (rotuloLegivelRelatorio.dicionario = {
        feito: 'Feito', dnd: 'DND', sim: 'Sim', nao: 'Não', preventiva: 'Preventiva', corretiva: 'Corretiva', pendente: 'Pendente', finalizada: 'Finalizada',
        recepcao: 'Recepção', back: 'Back Office', oficio_0: 'Ofício Housekeeping', oficio_1: 'Ofício Housekeeping', oficio_3: 'Ofício Housekeeping', oficio_4: 'Ofício Housekeeping', oficio_6: 'Ofício Housekeeping',
        oficio_manutencao: 'Ofício Manutenção', oficio_chefia: 'Ofício Housekeeping chefia', servidores: 'Servidores', waiting_room: 'Waiting Room', bastidor_malagata: 'Bastidor da Malagata', malagata: 'Malagata',
        pequeno_almoco: 'Área de Pequeno-almoço', room_room: 'Room Room', area_tecnica: 'Área Técnica', area_tecnica_gat2: 'Área Técnica - Gat 2', refeitorio: 'Refeitório - Gat 2', armazem: 'Armazém', lavanderia: 'Lavanderia',
        casas_banho: 'Casas de banho de clientes', escritorio: 'Escritório gerência', corredores: 'Corredores', escada: 'Escada principal', escada_emergencia: 'Escada de emergência', escada_emergencia_gat2: 'Escada de emergência - Gat 2',
        corredor_gat2: 'Corredor - Gat 2', terracogat1: 'Terraço', terracogat2: 'Terraço - Gat 2', garagem: 'Garagem - Malagata/Gat 2', elevador: 'Elevador', elevador_gat2: 'Elevador - Gat 2',
        '1andar': '1.º Andar', '2andar': '2.º Andar', '3andar': '3.º Andar', '4andar': '4.º Andar', '5andar': '5.º Andar', '6andar': '6.º Andar',
        gat1: 'Gat 1', gat2: 'Gat 2', gat1elevador: 'GAT 1', gat2elevador: 'GAT 2', fogo: 'Fogo', avaria: 'Avaria', novo: 'Novo', bom: 'Bom', ruim: 'Ruim', atencao: 'Atenção',
        inspecao: 'Inspeção', manutencao: 'Manutenção', vestiario_feminino: 'Vestiário Feminino', vestiario_masculino: 'Vestiário Masculino', frigorifico: 'Frigorífico', frigorifico2: 'Frigorífico da copa limpa', frigorifico1: 'Frigorífico da copa suja',
        maquina_de_lavar: 'Máquina de Lavar', louca: 'Máquina de lavar louça', fiambre: 'Máquina de cortar fiambre', sumo: 'Máquina de sumo', gelo: 'Máquina de gelo', cafe: 'Máquina de café', pista: 'Pista de gelo', rechaud: 'Rechaud', lavar: 'Máquina de lavar roupa', secar: 'Máquina de secar roupa'
    });
    if (campo === 'local' && chave === 'gat1') return 'Gat 1 - Geral';
    if (campo === 'local' && chave === 'gat2') return 'Gat 2 - Geral';
    if (dicionario[chave]) return dicionario[chave];
    if (!texto.includes('_')) return texto;
    return texto.replace(/_/g, ' ').replace(/\s+/g, ' ').trim()
        .replace(/\b\p{L}/gu, letra => letra.toLocaleUpperCase('pt-BR'))
        .replace(/\bRecepcao\b/giu, 'Recepção').replace(/\bPequeno Almoco\b/giu, 'Pequeno-almoço')
        .replace(/\bEscritorio\b/giu, 'Escritório').replace(/\bArmazem\b/giu, 'Armazém').replace(/\bRefeitorio\b/giu, 'Refeitório')
        .replace(/\bArea Tecnica\b/giu, 'Área Técnica').replace(/\bEscada Emergencia\b/giu, 'Escada de emergência').replace(/\bVestiario\b/giu, 'Vestiário')
        .replace(/\bFrigorifico\b/giu, 'Frigorífico').replace(/\bMaquina\b/giu, 'Máquina').replace(/\bOficio\b/giu, 'Ofício');
}

function rotuloMaquinaLegivelRelatorio(valor) {
    const texto = String(valor ?? '').replace(/_/g, ' ').replace(/([a-záéíóú])([0-9])/giu, '$1 $2').replace(/\s+/g, ' ').trim();
    const titulo = texto.replace(/\b\p{L}/gu, letra => letra.toLocaleUpperCase('pt-BR'));
    return titulo.replace(/\bFrigorifico\b/g, 'Frigorífico').replace(/\bMaquina\b/g, 'Máquina').replace(/\bVestiario\b/g, 'Vestiário');
}

function tipoLegivelRelatorio(valor) {
    const texto = String(valor ?? '').trim();
    if (!texto) return '—';
    if (texto.toLocaleLowerCase('pt-BR') === 'preventiva') return 'Preventiva';
    if (texto.toLocaleLowerCase('pt-BR') === 'corretiva') return 'Corretiva';
    return texto;
}

function formatarValorColunaRelatorio(registo, coluna, formato) {
    const valorOriginal = registo[coluna.campo];
    if (valorOriginal === null || valorOriginal === undefined || valorOriginal === '') return '—';
    if (coluna.formato === 'data') {
        const partes = String(valorOriginal).slice(0, 10).split('-');
        return partes.length === 3
            ? `<span class="relatorio-data-quebravel">${escaparRelatorio(partes[2] + '/' + partes[1] + '/')}<wbr>${escaparRelatorio(partes[0])}</span>`
            : '—';
    }
    if (coluna.formato === 'imagem') {
        const caminho = escaparRelatorio(valorOriginal);
        return formato === 'detalhado'
            ? `<img class="relatorio-miniatura" src="${caminho}" alt="Anexo" data-relatorio-foto>`
            : `<a href="${caminho}" target="_blank" rel="noopener">Ver anexo</a>`;
    }
    const valor = String(valorOriginal);
    const normalizado = valor.trim().toLocaleLowerCase('pt-BR');
    const equivalencias = { gat1: 'Gat 1', gat2: 'Gat 2', fogo: 'Fogo', avaria: 'Avaria', dnd: 'DND', novo: 'Novo', bom: 'Bom', ruim: 'Ruim', atencao: 'Atenção', inspecao: 'Inspeção', manutencao: 'Manutenção', vestiario_feminino: 'Vestiário Feminino', vestiario_masculino: 'Vestiário Masculino', frigorifico: 'Frigorífico', frigorifico2: 'Frigorífico da copa limpa', frigorifico1: 'Frigorífico da copa suja', maquina_de_lavar: 'Máquina de Lavar', louca: 'Máquina de lavar louça', fiambre: 'Máquina de cortar fiambre', sumo: 'Máquina de sumo', gelo: 'Máquina de gelo', cafe: 'Máquina de café', pista: 'Pista de gelo', rechaud: 'Rechaud', lavar: 'Máquina de lavar roupa', secar: 'Máquina de secar roupa' };
    const valorLegivel = (coluna.campo === 'local' && normalizado === 'gat1' ? 'Gat 1 - Geral' : null)
        || (coluna.campo === 'local' && normalizado === 'gat2' ? 'Gat 2 - Geral' : null)
        || equivalencias[normalizado]
        || (coluna.campo === 'maquina' ? rotuloMaquinaLegivelRelatorio(valor) : rotuloLegivelRelatorio(valor, coluna.campo));
    return escaparRelatorio(valorLegivel);
}

function classeColunaRelatorio(coluna) {
    const campo = typeof coluna === 'string' ? coluna : coluna.campo;
    const rotulo = typeof coluna === 'string' ? coluna : coluna.rotulo;
    const classes = [];
    if (campo === 'data' || String(rotulo).toLocaleLowerCase('pt-BR') === 'data') classes.push('relatorio-coluna-data');
    if (['usuario', 'usuario_nome', 'feito_por'].includes(campo) || String(rotulo).toLocaleLowerCase('pt-BR').includes('usuário') || String(rotulo).toLocaleLowerCase('pt-BR') === 'feito por') classes.push('relatorio-coluna-usuario');
    return classes.join(' ');
}

function tituloDocumentoRelatorio(relatorio, generico) {
    if (relatorio.modulo === 'elevadores') return 'RELATÓRIO DE MANUTENÇÃO DE ELEVADORES';
    if (relatorio.modulo === 'pragas') return 'RELATÓRIO DE CONTROLE DE PRAGAS';
    if (relatorio.modulo === 'maquinas') return 'RELATÓRIO DE MONITORAMENTO DE MÁQUINAS';
    if (relatorio.modulo === 'extintores_inspecao') return 'RELATÓRIO DE INSPEÇÃO DE EXTINTORES';
    if (relatorio.modulo === 'extintores_manutencao') return 'RELATÓRIO DE MANUTENÇÃO DE EXTINTORES';
    if (relatorio.modulo === 'protecao_inspecao') return 'RELATÓRIO DE INSPEÇÃO DE EQUIPAMENTOS DE SEGURANÇA';
    if (relatorio.modulo === 'protecao_manutencao') return 'RELATÓRIO DE MANUTENÇÃO DE EQUIPAMENTOS DE SEGURANÇA';
    if (relatorio.modulo === 'seguranca_alarmes') return 'RELATÓRIO DE OCORRÊNCIAS DAS CENTRAIS';
    if (!generico) return 'RELATÓRIO DE MANUTENÇÃO';
    if (relatorio.modulo === 'gas') return 'RELATÓRIO DE LEITURAS DE GÁS';
    if (relatorio.modulo === 'inspecoes_quartos') return 'RELATÓRIO DE INSPEÇÕES';
    return 'RELATÓRIO DE APONTAMENTOS';
}

function renderizarRelatorio(relatorio) {
    relatorioAtual = relatorio;
    const manutencoes = relatorio.modulo === 'manutencoes';
    const generico = relatorio.generico === true;
    const semRegistos = relatorio.dados.length === 0;
    const tituloModulo = relatorio.titulo || (manutencoes ? 'Manutenções' : 'Elevadores');
    document.getElementById('resultadoRelatorio').hidden = false;
    document.getElementById('documentoRelatorio').classList.toggle('relatorio-documento-amplo', relatorio.modulo === 'legionella');
    document.getElementById('tituloDocumentoRelatorio').textContent = tituloDocumentoRelatorio(relatorio, generico);
    document.getElementById('subtituloRelatorio').textContent = tituloModulo;
    const tituloJaIncluiModulo = tituloDocumentoRelatorio(relatorio, generico).toLocaleLowerCase('pt-BR').includes(String(tituloModulo).toLocaleLowerCase('pt-BR'));
    document.getElementById('separadorSubtituloRelatorio').hidden = tituloJaIncluiModulo;
    document.getElementById('subtituloRelatorio').hidden = tituloJaIncluiModulo;
    document.getElementById('periodoRelatorio').textContent = `${dataBRRelatorio(relatorio.periodo.inicio)} a ${dataBRRelatorio(relatorio.periodo.fim)}`;
    document.getElementById('totalRelatorio').textContent = relatorio.indicadores.total;
    document.getElementById('rotuloTotalRelatorio').textContent = generico ? 'Total de registros' : 'Total de manutenções';
    document.getElementById('rotuloSecundario1Relatorio').textContent = generico ? 'Com local identificado' : (manutencoes ? 'Pendentes' : 'Preventivas');
    document.getElementById('rotuloSecundario2Relatorio').textContent = generico ? 'Com observações' : (manutencoes ? 'Finalizadas' : 'Corretivas');
    if (generico && relatorio.modulo === 'gas') {
        document.getElementById('rotuloSecundario1Relatorio').textContent = 'Leituras GAT 1';
        document.getElementById('rotuloSecundario2Relatorio').textContent = 'Leituras GAT 2';
    }
    document.getElementById('secundario1Relatorio').textContent = generico ? (relatorio.modulo === 'gas' ? relatorio.indicadores.gat1 : relatorio.indicadores.com_local) : (manutencoes ? relatorio.indicadores.pendentes : relatorio.indicadores.preventivas);
    document.getElementById('secundario2Relatorio').textContent = generico ? (relatorio.modulo === 'gas' ? relatorio.indicadores.gat2 : relatorio.indicadores.com_observacoes) : (manutencoes ? relatorio.indicadores.finalizadas : relatorio.indicadores.corretivas);
    document.getElementById('dataGeracaoRelatorio').textContent = `Gerado em: ${new Date().toLocaleString('pt-BR')}`;
    document.getElementById('semRegistosRelatorio').hidden = !semRegistos;
    document.getElementById('semRegistosRelatorio').textContent = `Não foram encontrados registros de ${tituloModulo} no período selecionado.`;
    document.getElementById('narrativaRelatorio').innerHTML = relatorio.narrativa.map(secao => `
        <section class="relatorio-secao-narrativa"><h3>${escaparRelatorio(secao.titulo)}</h3>${secao.linhas.map(linha => `<p>${escaparRelatorio(linha)}</p>`).join('')}</section>
    `).join('');

    let colunas;
    let linhas;
    if (generico) {
        colunas = relatorio.colunas;
        linhas = relatorio.dados.map(item => `<tr>${colunas.map(coluna => {
            const valor = formatarValorColunaRelatorio(item, coluna, relatorio.formato);
            return `<td class="${[coluna.formato === 'imagem' ? 'relatorio-celula-foto' : '', classeColunaRelatorio(coluna)].filter(Boolean).join(' ')}">${valor}</td>`;
        }).join('')}</tr>`).join('');
    } else if (manutencoes) {
        colunas = relatorio.colunas;
        const montarLinha = registo => `<tr>${colunas.map(coluna => `<td class="${[coluna.formato === 'imagem' ? 'relatorio-celula-foto' : '', classeColunaRelatorio(coluna)].filter(Boolean).join(' ')}">${formatarValorColunaRelatorio(registo, coluna, relatorio.formato)}</td>`).join('')}</tr>`;
        const pendentes = relatorio.dados.filter(item => String(item.status || '').trim().toLocaleLowerCase('pt-BR') === 'pendente');
        const finalizadas = relatorio.dados.filter(item => String(item.status || '').trim().toLocaleLowerCase('pt-BR') === 'finalizada');
        const outros = relatorio.dados.filter(item => !['pendente', 'finalizada'].includes(String(item.status || '').trim().toLocaleLowerCase('pt-BR')));
        const linhaGrupo = titulo => `<tr class="relatorio-grupo-tabela"><th colspan="${colunas.length}">${escaparRelatorio(titulo)}</th></tr>`;
        linhas = [
            ...(pendentes.length ? [linhaGrupo('Pendentes'), ...pendentes.map(montarLinha)] : []),
            ...(finalizadas.length ? [linhaGrupo('Finalizadas'), ...finalizadas.map(montarLinha)] : []),
            ...(outros.length ? [linhaGrupo('Estado não informado'), ...outros.map(montarLinha)] : [])
        ].join('');
    } else {
        colunas = relatorio.colunas;
        linhas = relatorio.dados.map(registo => `<tr>${colunas.map(coluna => `<td class="${[coluna.formato === 'imagem' ? 'relatorio-celula-foto' : '', classeColunaRelatorio(coluna)].filter(Boolean).join(' ')}">${formatarValorColunaRelatorio(registo, coluna, relatorio.formato)}</td>`).join('')}</tr>`).join('');
    }
    document.getElementById('cabecalhoTabelaRelatorio').innerHTML = `<tr>${colunas.map(coluna => `<th class="${classeColunaRelatorio(coluna)}">${escaparRelatorio(typeof coluna === 'string' ? coluna : coluna.rotulo)}</th>`).join('')}</tr>`;
    document.getElementById('linhasRelatorio').innerHTML = linhas;
    document.getElementById('narrativaRelatorio').hidden = relatorio.formato !== 'detalhado' || semRegistos;
    document.getElementById('relatorioTabelaWrap').hidden = semRegistos;
    document.querySelectorAll('[data-relatorio-foto]').forEach(imagem => imagem.addEventListener('error', () => {
        const alternativa = document.createElement('span');
        alternativa.textContent = '—';
        imagem.replaceWith(alternativa);
    }));
}

async function gerarRelatorio(evento) {
    evento.preventDefault();
    const formulario = evento.currentTarget;
    const estado = document.getElementById('estadoGeracaoRelatorio');
    const botao = document.getElementById('gerarRelatorio');
    const dados = new FormData(formulario);
    if (String(dados.get('data_inicio')) > String(dados.get('data_fim'))) {
        estado.textContent = 'A data inicial não pode ser posterior à data final.';
        estado.classList.add('relatorio-erro');
        return;
    }
    botao.disabled = true;
    estado.textContent = 'Consultando registros...';
    estado.classList.remove('relatorio-erro');
    const modulo = dados.get('modulo');
    const endpoint = modulo === 'manutencoes' ? 'php/relatorio_manutencoes.php' : modulo === 'elevadores' ? 'php/relatorio_elevadores.php' : 'php/relatorio_apontamentos.php';
    try {
        const resposta = await fetch(endpoint, { method: 'POST', body: dados, headers: { Accept: 'application/json' } });
        const corpo = await resposta.text();
        let resultado;
        try {
            resultado = JSON.parse(corpo);
        } catch {
            throw new Error('O servidor devolveu uma resposta inválida ao gerar o relatório. Verifique o registo de erros do PHP.');
        }
        if (!resposta.ok || !resultado.success) throw new Error(resultado.erro || 'Não foi possível gerar o relatório.');
        renderizarRelatorio(resultado);
        estado.textContent = '';
        document.getElementById('resultadoRelatorio').scrollIntoView({ behavior: 'smooth', block: 'start' });
    } catch (erro) {
        estado.textContent = erro.message || 'Não foi possível gerar o relatório.';
        estado.classList.add('relatorio-erro');
    } finally {
        botao.disabled = false;
    }
}

async function exportarRelatorioExcel() {
    if (!relatorioAtual || !window.ExcelJS) {
        const estado = document.getElementById('estadoGeracaoRelatorio');
        estado.textContent = 'Não foi possível carregar a exportação Excel. Atualize a página e tente novamente.';
        estado.classList.add('relatorio-erro');
        return;
    }
    const relatorio = relatorioAtual;
    const manutencoes = relatorio.modulo === 'manutencoes';
    const generico = relatorio.generico === true;
    const tituloModulo = relatorio.titulo || (manutencoes ? 'Manutenções' : 'Elevadores');
    const tituloBase = tituloDocumentoRelatorio(relatorio, generico);
    const tituloDocumento = tituloBase.toLocaleLowerCase('pt-BR').includes(String(tituloModulo).toLocaleLowerCase('pt-BR'))
        ? tituloBase
        : `${tituloBase} · ${tituloModulo}`;
    const periodo = `${dataBRRelatorio(relatorio.periodo.inicio)} a ${dataBRRelatorio(relatorio.periodo.fim)}`;
    const workbook = new ExcelJS.Workbook();
    workbook.creator = 'GatMan';
    workbook.created = new Date();
    const corVerde = 'FF173F35';
    const corVerdeClaro = 'FFE5F0EB';
    const corBorda = 'FFCAD5D0';
    const aplicarBordas = (linha, totalColunas) => {
        for (let indice = 1; indice <= totalColunas; indice++) {
            linha.getCell(indice).border = {
                top: { style: 'thin', color: { argb: corBorda } },
                left: { style: 'thin', color: { argb: corBorda } },
                bottom: { style: 'thin', color: { argb: corBorda } },
                right: { style: 'thin', color: { argb: corBorda } }
            };
        }
    };
    const mesclarLinha = (folha, numeroLinha, totalColunas) => {
        if (totalColunas > 1) folha.mergeCells(numeroLinha, 1, numeroLinha, totalColunas);
    };
    const adicionarCabecalho = (folha, totalColunas) => {
        const linhaMarca = folha.addRow(['GatMan']);
        mesclarLinha(folha, linhaMarca.number, totalColunas);
        const marca = linhaMarca.getCell(1);
        marca.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: corVerde } };
        marca.font = { name: 'Aptos', size: 16, bold: true, color: { argb: 'FFFFFFFF' } };
        marca.alignment = { vertical: 'middle' };
        linhaMarca.height = 30;
        aplicarBordas(linhaMarca, totalColunas);
        const linhaTitulo = folha.addRow([tituloDocumento]);
        mesclarLinha(folha, linhaTitulo.number, totalColunas);
        const titulo = linhaTitulo.getCell(1);
        titulo.font = { name: 'Aptos', size: 13, bold: true, color: { argb: corVerde } };
        titulo.alignment = { vertical: 'middle', wrapText: true };
        linhaTitulo.height = 27;
        aplicarBordas(linhaTitulo, totalColunas);
        const linhaUnidade = folha.addRow(['GAT Rossio · Manutenção']);
        mesclarLinha(folha, linhaUnidade.number, totalColunas);
        linhaUnidade.getCell(1).font = { name: 'Aptos', size: 10, color: { argb: 'FF52645D' } };
        aplicarBordas(linhaUnidade, totalColunas);
        const linhaPeriodo = folha.addRow([`Período: ${periodo}`]);
        mesclarLinha(folha, linhaPeriodo.number, totalColunas);
        linhaPeriodo.getCell(1).font = { name: 'Aptos', size: 10, bold: true, color: { argb: 'FF263A33' } };
        aplicarBordas(linhaPeriodo, totalColunas);
        const linhaGeracao = folha.addRow([`Gerado em: ${new Date().toLocaleString('pt-BR')} · Documento interno`]);
        mesclarLinha(folha, linhaGeracao.number, totalColunas);
        linhaGeracao.getCell(1).font = { name: 'Aptos', size: 9, italic: true, color: { argb: 'FF64736D' } };
        aplicarBordas(linhaGeracao, totalColunas);
        folha.addRow([]);
    };
    const estilizarLinha = (linha, totalColunas, { cabecalho = false, destaque = false } = {}) => {
        aplicarBordas(linha, totalColunas);
        linha.eachCell({ includeEmpty: true }, celula => {
            celula.font = cabecalho
                ? { name: 'Aptos', bold: true, color: { argb: 'FFFFFFFF' } }
                : { name: 'Aptos', size: 10, color: { argb: 'FF25352E' } };
            celula.alignment = { vertical: 'top', wrapText: true };
            if (cabecalho) celula.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: corVerde } };
            else if (destaque) celula.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: corVerdeClaro } };
        });
    };
    const adicionarFolhaRegistros = (nome, dados) => {
        const colunas = relatorio.colunas;
        const totalColunas = Math.max(1, colunas.length);
        const folha = workbook.addWorksheet(nome);
        adicionarCabecalho(folha, totalColunas);
        const cabecalho = folha.addRow(colunas.map(coluna => coluna.rotulo || coluna.campo));
        estilizarLinha(cabecalho, totalColunas, { cabecalho: true });
        dados.forEach(registro => {
            const linha = folha.addRow(colunas.map(coluna => {
                const valor = registro[coluna.campo];
                if (valor === null || valor === undefined || valor === '') return '—';
                if (coluna.formato === 'data') return dataBRRelatorio(valor);
                return coluna.formato === 'imagem' ? String(valor) : rotuloLegivelRelatorio(valor, coluna.campo);
            }));
            estilizarLinha(linha, totalColunas);
            linha.height = 30;
        });
        folha.autoFilter = { from: { row: cabecalho.number, column: 1 }, to: { row: cabecalho.number, column: totalColunas } };
        folha.views = [{ state: 'frozen', ySplit: cabecalho.number }];
        folha.columns = colunas.map((coluna, indice) => {
            const maxConteudo = dados.reduce((maximo, registro) => Math.max(maximo, String(registro[coluna.campo] ?? '').length), String(coluna.rotulo || coluna.campo).length);
            return { key: String(indice), width: Math.min(42, Math.max(14, maxConteudo + 2)) };
        });
        folha.pageSetup = { orientation: colunas.length > 6 ? 'landscape' : 'portrait', fitToPage: true, fitToWidth: 1, fitToHeight: 0 };
        return folha;
    };

    const resumo = workbook.addWorksheet('Resumo');
    adicionarCabecalho(resumo, 4);
    const linhaIndicadores = resumo.addRow(['Indicadores', 'Quantidade', 'Indicadores', 'Quantidade']);
    estilizarLinha(linhaIndicadores, 4, { cabecalho: true });
    const indicadores = relatorio.indicadores || {};
    const indicador1 = generico ? (relatorio.modulo === 'gas' ? 'Leituras GAT 1' : 'Com local identificado') : manutencoes ? 'Pendentes' : 'Preventivas';
    const indicador2 = generico ? (relatorio.modulo === 'gas' ? 'Leituras GAT 2' : 'Com observações') : manutencoes ? 'Finalizadas' : 'Corretivas';
    const valor1 = generico ? (relatorio.modulo === 'gas' ? indicadores.gat1 : indicadores.com_local) : manutencoes ? indicadores.pendentes : indicadores.preventivas;
    const valor2 = generico ? (relatorio.modulo === 'gas' ? indicadores.gat2 : indicadores.com_observacoes) : manutencoes ? indicadores.finalizadas : indicadores.corretivas;
    [
        [generico ? 'Total de registros' : 'Total de manutenções', indicadores.total, indicador1, valor1],
        [indicador2, valor2, '', '']
    ].forEach(valores => estilizarLinha(resumo.addRow(valores), 4, { destaque: true }));
    if (relatorio.narrativa?.length) {
        resumo.addRow([]);
        for (const secao of relatorio.narrativa) {
            const linhaSecao = resumo.addRow([secao.titulo]);
            mesclarLinha(resumo, linhaSecao.number, 4);
            estilizarLinha(linhaSecao, 4, { cabecalho: true });
            for (const texto of secao.linhas) {
                const linhaTexto = resumo.addRow([texto]);
                mesclarLinha(resumo, linhaTexto.number, 4);
                estilizarLinha(linhaTexto, 4);
                linhaTexto.height = 34;
            }
        }
    }
    resumo.columns = [{ width: 34 }, { width: 18 }, { width: 34 }, { width: 18 }];
    resumo.views = [{ state: 'frozen', ySplit: 6 }];

    if (manutencoes) {
        const grupos = [
            ['Pendentes', item => String(item.status || '').trim().toLocaleLowerCase('pt-BR') === 'pendente'],
            ['Finalizadas', item => String(item.status || '').trim().toLocaleLowerCase('pt-BR') === 'finalizada'],
            ['Sem estado', item => !['pendente', 'finalizada'].includes(String(item.status || '').trim().toLocaleLowerCase('pt-BR'))]
        ];
        for (const [nome, filtro] of grupos) {
            const registros = relatorio.dados.filter(filtro);
            if (registros.length) adicionarFolhaRegistros(nome, registros);
        }
    } else {
        adicionarFolhaRegistros('Registros', relatorio.dados);
    }
    const nomeArquivo = manutencoes ? 'manutencoes' : (generico ? String(relatorio.modulo).replace(/[^a-z0-9_-]/gi, '-') : 'elevadores');
    const arquivo = await workbook.xlsx.writeBuffer();
    const url = URL.createObjectURL(new Blob([arquivo], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = `relatorio-${nomeArquivo}.xlsx`;
    link.click();
    URL.revokeObjectURL(url);
}

document.addEventListener('DOMContentLoaded', () => {
    breadcrumbGatman.iniciar({ container: '.breadcrumb-gatman', inicioUrl: 'index.php', itens: [{ nome: 'Configurações', url: 'config.php' }, { nome: 'Relatórios' }] });
    document.getElementById('formRelatorio').addEventListener('submit', gerarRelatorio);
    document.getElementById('imprimirRelatorio').addEventListener('click', () => window.print());
    document.getElementById('exportarRelatorio').addEventListener('click', exportarRelatorioExcel);
    const seletorCategoria = document.getElementById('categoriaRelatorio');
    const seletorModulo = document.getElementById('moduloRelatorio');
    const opcoesFiltros = document.getElementById('opcoesFiltrosRelatorio');
    const seletorFiltros = document.getElementById('opcaoFiltrosRelatorio');
    const opcoesSeguranca = document.getElementById('opcoesSegurancaRelatorio');
    const seletorSeguranca = document.getElementById('opcaoSegurancaRelatorio');
    const opcaoTarefas = document.getElementById('opcaoIgnorarTarefas');
    const filtroMaquina = document.getElementById('filtroMaquinaRelatorio');
    const seletorMaquina = filtroMaquina.querySelector('select');
    const atualizarOpcaoTarefas = () => { opcaoTarefas.hidden = seletorModulo.value !== 'manutencoes'; };
    const atualizarSeletoresRelatorio = () => {
        const categoria = seletorCategoria.value;
        const mostraFiltros = categoria === 'filtros';
        const mostraSeguranca = categoria === 'seguranca';
        const mostraMaquinas = categoria === 'maquinas';

        opcoesFiltros.hidden = !mostraFiltros;
        seletorFiltros.disabled = !mostraFiltros;
        opcoesSeguranca.hidden = !mostraSeguranca;
        seletorSeguranca.disabled = !mostraSeguranca;
        filtroMaquina.hidden = !mostraMaquinas;
        seletorMaquina.disabled = !mostraMaquinas;

        const modulosDiretos = {
            manutencoes: 'manutencoes',
            inspec_quartos: 'inspecoes_quartos',
            legio: 'legionella',
            gas: 'gas',
            elevadores: 'elevadores',
            pragas: 'pragas',
            maquinas: 'maquinas',
        };
        seletorModulo.value = modulosDiretos[categoria]
            || (mostraFiltros ? seletorFiltros.value : '')
            || (mostraSeguranca ? seletorSeguranca.value : '');
        atualizarOpcaoTarefas();
    };
    seletorCategoria.addEventListener('change', atualizarSeletoresRelatorio);
    seletorFiltros.addEventListener('change', atualizarSeletoresRelatorio);
    seletorSeguranca.addEventListener('change', atualizarSeletoresRelatorio);
    atualizarSeletoresRelatorio();
});
