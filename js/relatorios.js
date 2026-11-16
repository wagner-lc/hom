let relatorioAtual = null;

function escaparRelatorio(valor) {
    return escaparHTML(String(valor ?? ''));
}

function dataBRRelatorio(valor) {
    const partes = String(valor ?? '').slice(0, 10).split('-');
    return partes.length === 3 ? `${partes[2]}/${partes[1]}/${partes[0]}` : '—';
}

function rotuloLegivelRelatorio(valor) {
    const texto = String(valor ?? '').trim();
    if (!texto) return '—';
    if (!texto.includes('_')) return texto;
    return texto.replace(/_/g, ' ').replace(/\s+/g, ' ').trim()
        .replace(/\b\p{L}/gu, letra => letra.toLocaleUpperCase('pt-BR'));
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
    const equivalencias = { gat1: 'Gat 1', gat2: 'Gat 2', fogo: 'Fogo', avaria: 'Avaria', dnd: 'DND', novo: 'Novo', bom: 'Bom', ruim: 'Ruim', atencao: 'Atenção', inspecao: 'Inspeção', manutencao: 'Manutenção', vestiario_feminino: 'Vestiário Feminino', vestiario_masculino: 'Vestiário Masculino', frigorifico: 'Frigorífico', frigorifico2: 'Frigorífico 2', maquina_de_lavar: 'Máquina de Lavar' };
    const valorLegivel = equivalencias[normalizado]
        || (coluna.campo === 'maquina' ? rotuloMaquinaLegivelRelatorio(valor) : rotuloLegivelRelatorio(valor));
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

function renderizarRelatorio(relatorio) {
    relatorioAtual = relatorio;
    const manutencoes = relatorio.modulo === 'manutencoes';
    const generico = relatorio.generico === true;
    const semRegistos = relatorio.dados.length === 0;
    const tituloModulo = relatorio.titulo || (manutencoes ? 'Manutenções' : 'Elevadores');
    document.getElementById('resultadoRelatorio').hidden = false;
    document.getElementById('documentoRelatorio').classList.toggle('relatorio-documento-amplo', relatorio.modulo === 'legionella');
    document.getElementById('tituloDocumentoRelatorio').textContent = generico ? 'RELATÓRIO DE APONTAMENTOS' : 'RELATÓRIO DE MANUTENÇÃO';
    document.getElementById('subtituloRelatorio').textContent = tituloModulo;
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
        const resultado = await resposta.json();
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

function exportarRelatorioExcel() {
    if (!relatorioAtual || !window.XLSX) return;
    const relatorio = relatorioAtual;
    const manutencoes = relatorio.modulo === 'manutencoes';
    const generico = relatorio.generico === true;
    const tituloModulo = relatorio.titulo || (manutencoes ? 'Manutenções' : 'Elevadores');
    const gas = generico && relatorio.modulo === 'gas';
    const secundario1 = generico ? (gas ? 'Leituras GAT 1' : 'Com local identificado') : (manutencoes ? 'Pendentes' : 'Preventivas');
    const secundario2 = generico ? (gas ? 'Leituras GAT 2' : 'Com observações') : (manutencoes ? 'Finalizadas' : 'Corretivas');
    const valor1 = generico ? (gas ? relatorio.indicadores.gat1 : relatorio.indicadores.com_local) : (manutencoes ? relatorio.indicadores.pendentes : relatorio.indicadores.preventivas);
    const valor2 = generico ? (gas ? relatorio.indicadores.gat2 : relatorio.indicadores.com_observacoes) : (manutencoes ? relatorio.indicadores.finalizadas : relatorio.indicadores.corretivas);
    const resumo = [
        [generico ? 'RELATÓRIO DE APONTAMENTOS' : 'RELATÓRIO DE MANUTENÇÃO', tituloModulo],
        ['Período', `${dataBRRelatorio(relatorio.periodo.inicio)} a ${dataBRRelatorio(relatorio.periodo.fim)}`],
        [generico ? 'Total de registros' : 'Total', relatorio.indicadores.total], [secundario1, valor1], [secundario2, valor2]
    ];
    relatorio.narrativa.forEach(secao => resumo.push([], [secao.titulo], ...secao.linhas.map(linha => [linha])));

    const livro = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(livro, XLSX.utils.aoa_to_sheet(resumo), 'Resumo');
    if (generico) {
        const registos = relatorio.dados.map(item => Object.fromEntries(relatorio.colunas.map(coluna => [coluna.rotulo, coluna.formato === 'data' && item[coluna.campo] ? dataBRRelatorio(item[coluna.campo]) : (item[coluna.campo] ?? '—')])));
        XLSX.utils.book_append_sheet(livro, XLSX.utils.json_to_sheet(registos), 'Registros');
    } else if (manutencoes) {
        const grupos = [
            ['Pendentes', item => String(item.status || '').trim().toLocaleLowerCase('pt-BR') === 'pendente'],
            ['Finalizadas', item => String(item.status || '').trim().toLocaleLowerCase('pt-BR') === 'finalizada'],
            ['Sem estado', item => !['pendente', 'finalizada'].includes(String(item.status || '').trim().toLocaleLowerCase('pt-BR'))]
        ];
        for (const [nome, filtro] of grupos) {
            const registos = relatorio.dados.filter(filtro).map(item => Object.fromEntries(relatorio.colunas.map(coluna => [coluna.rotulo, coluna.formato === 'data' && item[coluna.campo] ? dataBRRelatorio(item[coluna.campo]) : (item[coluna.campo] ?? '—')])));
            if (registos.length) XLSX.utils.book_append_sheet(livro, XLSX.utils.json_to_sheet(registos), nome);
        }
    } else {
        const registos = relatorio.dados.map(item => Object.fromEntries(relatorio.colunas.map(coluna => [coluna.rotulo, coluna.formato === 'data' && item[coluna.campo] ? dataBRRelatorio(item[coluna.campo]) : (item[coluna.campo] ?? '—')])));
        XLSX.utils.book_append_sheet(livro, XLSX.utils.json_to_sheet(registos), 'Registros');
    }
    const nomeArquivo = manutencoes ? 'manutencoes' : (generico ? String(relatorio.modulo).replace(/[^a-z0-9_-]/gi, '-') : 'elevadores');
    XLSX.writeFile(livro, `relatorio-${nomeArquivo}.xlsx`);
}

document.addEventListener('DOMContentLoaded', () => {
    breadcrumbGatman.iniciar({ container: '.breadcrumb-gatman', inicioUrl: 'index.php', itens: [{ nome: 'Configurações', url: 'config.php' }, { nome: 'Relatórios' }] });
    document.getElementById('formRelatorio').addEventListener('submit', gerarRelatorio);
    document.getElementById('imprimirRelatorio').addEventListener('click', () => window.print());
    document.getElementById('exportarRelatorio').addEventListener('click', exportarRelatorioExcel);
    const seletorModulo = document.getElementById('moduloRelatorio');
    const seletorGrupo = document.getElementById('grupoRelatorio');
    const opcaoTarefas = document.getElementById('opcaoIgnorarTarefas');
    const filtroMaquina = document.getElementById('filtroMaquinaRelatorio');
    const atualizarOpcaoTarefas = () => { opcaoTarefas.hidden = seletorModulo.value !== 'manutencoes'; };
    const atualizarFiltroMaquina = () => { filtroMaquina.hidden = seletorModulo.value !== 'maquinas'; };
    const atualizarModulosDoGrupo = () => {
        const grupo = seletorGrupo.value;
        const opcoes = [...seletorModulo.options];
        let opcaoValida = null;
        opcoes.forEach(opcao => {
            const disponivel = opcao.dataset.grupo === grupo;
            opcao.hidden = !disponivel;
            opcao.disabled = !disponivel;
            if (disponivel && !opcaoValida) opcaoValida = opcao;
        });
        if (!opcoes.some(opcao => opcao.value === seletorModulo.value && !opcao.disabled) && opcaoValida) {
            seletorModulo.value = opcaoValida.value;
        }
        atualizarOpcaoTarefas();
        atualizarFiltroMaquina();
    };
    seletorGrupo.addEventListener('change', atualizarModulosDoGrupo);
    seletorModulo.addEventListener('change', atualizarOpcaoTarefas);
    seletorModulo.addEventListener('change', atualizarFiltroMaquina);
    atualizarModulosDoGrupo();
});
