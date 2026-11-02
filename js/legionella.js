// Conecta o botão Novo
document.addEventListener("DOMContentLoaded", () => {

    breadcrumbGatman.iniciar(configBreadcrumbLegionella);
    carregarHistoricoLegionella();

});

// =====================================================
// ABASTECE O DATAGRID
// =====================================================
const configLegionella = {

    tabela: ".tabela-gatman",

    salvar: "php/editar_legionella.php",

    colunas: {

        data: {
            tipo: "date"
        },

        tipo: {
            tipo: "select",
            opcoes: ["Preventiva", "Corretiva"]
        },

        local: {
            tipo: "select",
            opcoes: ["GAT 1", "GAT 2"]
        },

        motivo: {
            tipo: "texto"
        },

        tecnico: { 
            tipo: "texto" 
        },

        obs: {
            tipo: "texto"
        }

    }

};

let tabelaLegionella = null;

// =====================================================
// MODAL - CADASTRO
// =====================================================
const opcoesLocaisLegionella = [
    { value: "casas_banho", label: "C/B clientes" },

    // 1º andar
    { value: "101", label: "101" },
    { value: "102", label: "102" },
    { value: "103", label: "103" },
    { value: "104", label: "104" },
    { value: "105", label: "105" },
    { value: "113", label: "113 - Gat 2" },
    { value: "114", label: "114 - Gat 2" },
    { value: "115", label: "115 - Gat 2" },
    { value: "116", label: "116 - Gat 2" },
    { value: "117", label: "117 - Gat 2" },
    { value: "pequeno_almoco", label: "Área de Pequeno almoço" },

    // 2º andar
    { value: "201", label: "201" },
    { value: "202", label: "202" },
    { value: "203", label: "203" },
    { value: "204", label: "204" },
    { value: "205", label: "205" },
    { value: "206", label: "206" },
    { value: "207", label: "207" },
    { value: "208", label: "208" },
    { value: "209", label: "209" },
    { value: "210", label: "210" },
    { value: "211", label: "211" },
    { value: "212", label: "212" },
    { value: "213", label: "213 - Gat 2" },
    { value: "214", label: "214 - Gat 2" },
    { value: "215", label: "215 - Gat 2" },
    { value: "216", label: "216 - Gat 2" },
    { value: "217", label: "217 - Gat 2" },
    { value: "vestiario_feminino", label: "Vestiário feminino" },
    { value: "vestiario_masculino", label: "Vestiário masculino" },
    { value: "refeitorio", label: "Refeitório - Gat 2" },

    // 3º andar
    ...["301", "302", "303", "304", "305", "306",
        "307", "308", "309", "310", "311", "312"]
        .map(v => ({ value: v, label: v })),
    { value: "area_tecnica_gat2", label: "Área Técnica - Gat 2" },

    // 4º andar
    ...["401", "402", "403", "404", "405", "406",
        "407", "408", "409", "410", "411", "412"]
        .map(v => ({ value: v, label: v })),
    { value: "oficio_manutencao", label: "Ofício Manutenção" },

    // 5º andar
    ...["501", "502", "503", "504", "505", "506",
        "507", "508", "509", "510", "511", "512"]
        .map(v => ({ value: v, label: v })),
    { value: "lavanderia", label: "Lavanderia" },

    // 6º andar
    ...["601", "602", "603", "604", "605", "606",
        "607", "608"]
        .map(v => ({ value: v, label: v })),
    { value: "area_tecnica", label: "Área Técnica" }
];

const configModalLegionella = {

    titulo: "Nova medição de Legionella",

    campos: [

        {
            id: "data",
            tipo: "date",
            label: "Data"
        },

        {
            id: "obs",
            tipo: "text",
            label: "Observações",
            placeholder: "Observações"
        },

        {
            id: "quarto",
            tipo: "select",
            label: "Quarto / Local",
            placeholder: "Selecione o local",
            opcoes: opcoesLocaisLegionella
        },

        {
            id: "temp_quente",
            tipo: "number",
            label: "Temp. Máxima (°C)",
            step: "0.1"
        },

        {
            id: "temp_fria",
            tipo: "number",
            label: "Temp. Mínima (°C)",
            step: "0.1"
        },

        {
            id: "cloro",
            tipo: "number",
            label: "Cloro (mg/L)",
            step: "0.01"
        },

        {
            id: "ph",
            tipo: "number",
            label: "pH",
            step: "0.01"
        },

        // GAT 1

        {
            id: "gat1_caldeira1",
            tipo: "number",
            label: "GAT 1 - Caldeira 1",
            step: "0.1"
        },

        {
            id: "gat1_caldeira2",
            tipo: "number",
            label: "GAT 1 - Caldeira 2",
            step: "0.1"
        },

        {
            id: "gat1_saida",
            tipo: "number",
            label: "GAT 1 - Saída",
            step: "0.1"
        },

        {
            id: "gat1_retorno1",
            tipo: "number",
            label: "GAT 1 - Retorno 1",
            step: "0.1"
        },

        {
            id: "gat1_retorno2",
            tipo: "number",
            label: "GAT 1 - Retorno 2",
            step: "0.1"
        },

        {
            id: "gat1_agua",
            tipo: "number",
            label: "GAT 1 - Água",
            step: "0.1"
        },

        // GAT 2

        {
            id: "gat2_caldeira1",
            tipo: "number",
            label: "GAT 2 - Caldeira 1",
            step: "0.1"
        },

        {
            id: "gat2_caldeira2",
            tipo: "number",
            label: "GAT 2 - Caldeira 2",
            step: "0.1"
        },

        {
            id: "gat2_saida",
            tipo: "number",
            label: "GAT 2 - Saída",
            step: "0.1"
        },

        {
            id: "gat2_retorno1",
            tipo: "number",
            label: "GAT 2 - Tanque 1",
            step: "0.1"
        },

        {
            id: "gat2_retorno2",
            tipo: "number",
            label: "GAT 2 - Tanque 2",
            step: "0.1"
        },

        {
            id: "gat2_agua",
            tipo: "number",
            label: "GAT 2 - Água",
            step: "0.1"
        }

    ]

};


function abrirModalLegionella() {
    modalGatman.abrir(configModalLegionella);
}
// =====================================================
// CARREGAR DADOS DA TABELA
// =====================================================


async function carregarHistoricoLegionella() {

    const container = document.getElementById("historico");
    if (!container) return;

    container.innerHTML = "Carregando...";

    try {

        const res = await fetch("php/historico_legionella.php");
        const json = await res.json();

        if (!json.success) {
            container.innerHTML = "Erro ao carregar dados.";
            return;
        }

        const dados = (json.dados || []).map(item => ({
            ...item,
            data: item.data ? item.data.split(" ")[0] : null
        }));

        if (dados.length === 0) {
            container.innerHTML = "Nenhum registro encontrado.";
            return;
        }

        // Mantém os dados necessários para a galeria existente
        imagens = dados.filter(item => item.imagem);

        const linhas = dados.map(item => {
            /*
            const indiceGaleria = imagens.findIndex(
                img => img.imagem === item.imagem
            );
            */
            const indiceGaleria = imagens.findIndex(
                imagem => String(imagem.id) === String(item.id)
            );

            return `
                <tr data-id="${item.id}">

                    <td class="editavel" data-coluna="data">
                        ${formatarDataBR(item.data)}
                    </td>

                    <td class="editavel" data-coluna="tipo">
                        ${mapaTipos[item.tipo] || item.tipo || "-"}
                    </td>

                    <td class="editavel" data-coluna="local">
                        ${mapaLocais[item.local] || item.local || "-"}
                    </td>

                    <td class="editavel" data-coluna="motivo">
                        ${item.motivo || "-"}
                    </td>

                    <td class="editavel" data-coluna="tecnico">
                        ${item.tecnico || "-"}
                    </td>

                    <td>
                        ${item.usuario || "-"}
                    </td>

                    <td class="editavel" data-coluna="obs">
                        ${item.obs || "-"}
                    </td>

                    <td class="coluna-anexo">

                        ${
                            item.imagem
                                ? `<img
                                    src="${item.imagem}"
                                    class="thumb-img"
                                    alt="Anexo da manutenção"
                                    onclick="abrirPhotoSwipe(${indiceGaleria})"
                                >`

                                : nivelAcesso === "admin"
                                    ? `<button
                                        type="button"
                                        class="btn-adicionar-foto"
                                        title="Adicionar foto"
                                        onclick="adicionarFotolegionella(${Number(item.id)})"
                                    >
                                        <i class="fa-solid fa-camera"></i>
                                    </button>`

                                    : `<span class="sem-anexo">Sem anexo</span>`
                        }

                    </td>

                </tr>
            `;

        }).join("");

        container.innerHTML = `
            <div class="card-conteudo">

                <div class="barra-tabela">

                    <div class="busca-tabela">
                        <i class="fa-solid fa-magnifying-glass"></i>

                        <input
                            type="search"
                            id="buscaLegionella"
                            placeholder="Pesquisar..."
                            aria-label="Pesquisar na tabela"
                        >
                    </div>

                    <div class="acoes-tabela" id="acoesLegionella"></div>

                </div>

                <div id="filtrosGatman" class="filtros-gatman"></div>

                <div class="tabela-container">

                    <table class="tabela-gatman" data-titulo="Manutenção de legionella">

                        <thead>
                            <tr>
                                <th>Data</th>
                                <th>Tipo</th>
                                <th>Local</th>
                                <th>Motivo</th>
                                <th>Técnico</th>
                                <th>Usuário</th>
                                <th>Observações</th>
                                <th>Anexos</th>
                            </tr>
                        </thead>

                        <tbody>
                            ${linhas}
                        </tbody>

                    </table>

                </div>

            </div>
        `;

        tabelaLegionella = new DataTable(".tabela-gatman", {

            layout: {
                topStart: null,
                topEnd: null,
                bottomStart: "info",
                bottomEnd: "paging"
            },

            buttons: [

                {
                    text: `
                            <span class="icone-botao">
                                <svg viewBox="0 0 24 24" aria-hidden="true">
                                    <path d="M4 7h16M7 12h10m-7 5h4"
                                        fill="none"
                                        stroke="currentColor"
                                        stroke-width="2"
                                        stroke-linecap="round"/>
                                </svg>
                            </span>
                            `,
                    className: "btn-filtros-datatables",
                    attr: {
                        title: "Filtrar registros"
                    },
                    action: function () {
                        filtrosGatman.alternar();
                    }
                },

                {
                    extend: "print",
                    text: `
                            <span class="icone-botao">
                                <svg viewBox="0 0 24 24" aria-hidden="true">
                                    <path d="M6 9V3h12v6M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M6 14h12v7H6z"
                                        fill="none"
                                        stroke="currentColor"
                                        stroke-width="1.8"
                                        stroke-linejoin="round"/>
                                </svg>
                            </span>
                            `,
                    title: "Manutenção de legionella",
                    attr: {
                        title: "Imprimir registros"
                    },
                    exportOptions: {
                        columns: [0, 1, 2, 3, 4],
                        modifier: {
                            search: "applied"
                        }
                    },

                    customize: function (win) {

                        const doc = win.document;

                        doc.body.style.fontFamily = "Arial, sans-serif";
                        doc.body.style.padding = "30px";

                        const cabecalho = doc.createElement("div");

                        cabecalho.innerHTML = `
                            <div style="
                                display:flex;
                                align-items:center;
                                gap:14px;
                                margin-bottom:24px;
                                padding-bottom:16px;
                                border-bottom:2px solid #007bff;
                            ">

                                <div style="
                                    width:46px;
                                    height:46px;
                                    display:flex;
                                    align-items:center;
                                    justify-content:center;
                                    border-radius:10px;
                                    background:#007bff;
                                    color:#fff;
                                    font-size:24px;
                                    font-weight:700;
                                ">G</div>

                                <div>
                                    <div style="
                                        font-size:22px;
                                        font-weight:700;
                                        color:#222;
                                    ">GatMan</div>

                                    <div style="
                                        margin-top:3px;
                                        font-size:14px;
                                        color:#777;
                                    ">Manutenção de legionella</div>
                                </div>

                            </div>
                        `;

                        doc.body.prepend(cabecalho);

                    }
                },

                {
                    extend: "excel",
                    text: `
                            <span class="icone-botao">
                                <svg viewBox="0 0 24 24" aria-hidden="true">
                                    <rect x="3" y="3" width="18" height="18" rx="2"
                                        fill="none"
                                        stroke="currentColor"
                                        stroke-width="1.8"/>
                                    <path d="M3 9h18M3 15h18M9 3v18"
                                        fill="none"
                                        stroke="currentColor"
                                        stroke-width="1.5"/>
                                    <path d="m5.5 11 2 2m0-2-2 2"
                                        fill="none"
                                        stroke="currentColor"
                                        stroke-width="1.5"
                                        stroke-linecap="round"/>
                                </svg>
                            </span>
                            `,
                    title: "Manutenção de legionella",
                    attr: {
                        title: "Registros em Excel"
                    },
                    exportOptions: {
                        columns: [0, 1, 2, 3, 4],
                        modifier: {
                            search: "applied"
                        }
                    }
                }

            ]

        });

        // Botões na barra superior personalizada
        tabelaLegionella
            .buttons()
            .container()
            .appendTo("#acoesLegionella");

        // Busca personalizada
        document
            .getElementById("buscaLegionella")
            .addEventListener("input", function () {
                tabelaLegionella.search(this.value).draw();
            });

        // Filtros
        filtrosGatman.iniciar({

            container: "#filtrosGatman",
            tabela: tabelaLegionella,

            filtros: [
                {
                    tipo: "periodo",
                    coluna: 0
                },

                {
                    tipo: "tipo",
                    coluna: 1
                },

                {
                    tipo: "local",
                    coluna: 2
                },

                {
                    tipo: "usuario",
                    coluna: 5
                },
                
                {
                    tipo: "anexo",
                    coluna: 7
                }              
            ]

        });

        // DataGrid
        dataGrid.init(configLegionella);

        // Seleção de linhas
        selecaoTabela.init({

            tabela: ".tabela-gatman",
            barraContextual: "#barraContextual",
            contador: "#contadorSelecionados",
            botaoExcluir: "#btnExcluirSelecionados",
            botaoFechar: "#btnFecharContextual",

            excluir: ids => {
                console.log("IDS DA SELEÇÃO:", ids);

                excluirRegistros({
                    ids,
                    url: "php/excluir_legionella.php",
                    mensagem: "manutenções",
                    recarregar: carregarHistoricoLegionella
                });

            }

        });

    } catch (err) {

        console.error(err);
        container.innerHTML = "Erro ao carregar histórico.";

    }

}


// =====================================================
// BREADCRUMB
// =====================================================

const configBreadcrumbLegionella = {

    container: ".breadcrumb-gatman",

    inicioUrl: "manutencoes.php",

    itens: [

        {
            nome: "Apontamentos",
            url: "apontamentos.php"
        },

        {
            nome: "Medidas de controle de legionella"
        }

    ]

};

document.addEventListener('DOMContentLoaded', () => {
    carregarHistorico();
});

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




