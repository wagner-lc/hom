let registrosDiario = [];

function escaparDiario(valor) {
    return escaparHTML(String(valor ?? ''));
}

function dataHoraDiario(valor) {
    const partes = String(valor ?? '').match(/^(\d{4})-(\d{2})-(\d{2})[ T](\d{2}):(\d{2})/);
    if (!partes) return { data: '—', hora: '' };
    return { data: `${partes[3]}/${partes[2]}/${partes[1]}`, hora: `${partes[4]}:${partes[5]}`, iso: `${partes[1]}-${partes[2]}-${partes[3]}` };
}

function dataLocalDiario(valor) {
    const partes = String(valor ?? '').slice(0, 10).split('-').map(Number);
    if (partes.length !== 3 || partes.some(Number.isNaN)) return null;
    return new Date(partes[0], partes[1] - 1, partes[2]);
}

function nomeDataDiario(iso) {
    const data = dataLocalDiario(iso);
    return data ? new Intl.DateTimeFormat('pt-BR', { weekday: 'long', day: '2-digit', month: 'long', year: 'numeric' }).format(data) : 'Data não informada';
}

function registrosDiarioFiltrados() {
    const usuario = document.getElementById('filtroUsuarioDiario')?.value || '';
    const modulo = document.getElementById('filtroModuloDiario')?.value || '';
    const inicio = document.getElementById('filtroInicioDiario')?.value || '';
    const fim = document.getElementById('filtroFimDiario')?.value || '';
    const busca = document.getElementById('buscaDiario')?.value.trim().toLocaleLowerCase('pt-BR') || '';
    return registrosDiario.filter(item => {
        const data = dataHoraDiario(item.data_hora).iso || '';
        const texto = [item.usuario_nome, item.modulo, item.acao, item.descricao].join(' ').toLocaleLowerCase('pt-BR');
        return (!usuario || item.usuario_nome === usuario)
            && (!modulo || item.modulo === modulo)
            && (!inicio || data >= inicio)
            && (!fim || data <= fim)
            && (!busca || texto.includes(busca));
    });
}

function renderizarDescricaoDiario(descricao) {
    return String(descricao || 'registou uma atividade.').split('>').map((parte, indice) =>
        indice === 0
            ? `<span class="diario-descricao-texto">${escaparDiario(parte.trim())}</span>`
            : `<span class="diario-localizador"><i class="fa-solid fa-location-dot" aria-hidden="true"></i>${escaparDiario(parte.trim())}</span>`
    ).join('<span class="diario-separador-local">›</span>');
}

function classeAcaoDiario(acao) {
    const texto = String(acao || '').toUpperCase();
    if (texto.includes('DELETE')) return 'diario-acao-exclusao';
    if (texto.includes('UPDATE')) return 'diario-acao-edicao';
    if (texto.includes('CREATE') || texto.includes('INSERT')) return 'diario-acao-criacao';
    if (texto.includes('LOGIN')) return 'diario-acao-login';
    return 'diario-acao-padrao';
}

function renderizarDiario() {
    const lista = registrosDiarioFiltrados();
    const timeline = document.getElementById('linhaTempoDiario');
    const estado = document.getElementById('estadoDiario');
    document.getElementById('totalRegistrosDiario').textContent = lista.length.toLocaleString('pt-BR');
    if (!lista.length) {
        timeline.innerHTML = '';
        estado.hidden = false;
        estado.textContent = registrosDiario.length ? 'Nenhuma atividade corresponde aos filtros.' : 'Ainda não há atividades registadas.';
        return;
    }
    estado.hidden = true;
    const grupos = new Map();
    lista.forEach(registro => {
        const { iso } = dataHoraDiario(registro.data_hora);
        const chave = iso || 'sem-data';
        if (!grupos.has(chave)) grupos.set(chave, []);
        grupos.get(chave).push(registro);
    });
    timeline.innerHTML = [...grupos.entries()].map(([dia, atividades]) => `
        <section class="diario-grupo-data">
            <h3><i class="fa-regular fa-calendar" aria-hidden="true"></i>${escaparDiario(nomeDataDiario(dia))}</h3>
            <div class="diario-eventos">${atividades.map(item => {
                const horario = dataHoraDiario(item.data_hora);
                return `<article class="diario-evento ${classeAcaoDiario(item.acao)}">
                    <div class="diario-evento-horario"><span>${escaparDiario(horario.hora)}</span><i aria-hidden="true"></i></div>
                    <div class="diario-evento-corpo">
                        <p class="diario-frase"><span class="diario-modulo">${escaparDiario(item.modulo || 'Sistema')}</span><strong class="diario-usuario">${escaparDiario(item.usuario_nome || 'Utilizador desconhecido')}</strong>${renderizarDescricaoDiario(item.descricao)}</p>
                    </div>
                </article>`;
            }).join('')}</div>
        </section>`).join('');
}

function preencherFiltrosDiario() {
    const preencher = (id, valores) => {
        const select = document.getElementById(id);
        [...new Set(valores.filter(Boolean))].sort((a, b) => a.localeCompare(b, 'pt-BR')).forEach(valor => select.add(new Option(valor, valor)));
    };
    preencher('filtroUsuarioDiario', registrosDiario.map(item => item.usuario_nome));
    preencher('filtroModuloDiario', registrosDiario.map(item => item.modulo));
}

async function exportarDiarioExcel() {
    const dados = registrosDiarioFiltrados().map(item => {
        const horario = dataHoraDiario(item.data_hora);
        return { Data: horario.data, Hora: horario.hora, 'Feito por': item.usuario_nome || '', Ação: item.acao || '', Módulo: item.modulo || '', Descrição: item.descricao || '' };
    });
    try {
        await exportarDadosGatmanExcel({ arquivo: 'diario-de-bordo.xlsx', folhas: [{ nome: 'Diário de bordo', titulo: 'Diário de bordo', dados }] });
    } catch (erro) {
        mostrarMensagem(erro.message || 'A exportação para Excel não está disponível.', 'error');
    }
}

async function carregarDiario() {
    const estado = document.getElementById('estadoDiario');
    try {
        const resposta = await fetch('php/exibir_diario.php', { headers: { Accept: 'application/json' } });
        const resultado = await resposta.json();
        if (!resposta.ok || !resultado.sucesso) throw new Error(resultado.erro || 'Não foi possível carregar as atividades.');
        registrosDiario = Array.isArray(resultado.dados) ? resultado.dados : [];
        preencherFiltrosDiario();
        renderizarDiario();
    } catch (erro) {
        console.error('Erro ao carregar Diário de bordo:', erro);
        estado.hidden = false;
        estado.textContent = erro.message || 'Erro ao carregar o Diário de bordo.';
        estado.classList.add('diario-estado-erro');
    }
}

document.addEventListener('DOMContentLoaded', () => {
    breadcrumbGatman.iniciar({ container: '.breadcrumb-gatman', inicioUrl: 'index.php', itens: [{ nome: 'Configurações', url: 'config.php' }, { nome: 'Diário de bordo' }] });
    document.getElementById('alternarFiltrosDiario').addEventListener('click', () => {
        const filtros = document.getElementById('filtrosDiario');
        filtros.hidden = !filtros.hidden;
    });
    ['filtroUsuarioDiario', 'filtroModuloDiario', 'filtroInicioDiario', 'filtroFimDiario'].forEach(id => document.getElementById(id).addEventListener('change', renderizarDiario));
    document.getElementById('buscaDiario').addEventListener('input', renderizarDiario);
    document.getElementById('limparFiltrosDiario').addEventListener('click', () => {
        ['filtroUsuarioDiario', 'filtroModuloDiario', 'filtroInicioDiario', 'filtroFimDiario'].forEach(id => { document.getElementById(id).value = ''; });
        renderizarDiario();
    });
    document.getElementById('imprimirDiario').addEventListener('click', () => {
        const dataImpressao = document.getElementById('dataImpressaoDiario');
        if (dataImpressao) dataImpressao.textContent = `Gerado em: ${new Intl.DateTimeFormat('pt-PT', { dateStyle: 'long', timeStyle: 'short' }).format(new Date())}`;
        window.print();
    });
    document.getElementById('exportarDiario').addEventListener('click', exportarDiarioExcel);
    carregarDiario();
});
