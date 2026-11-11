let tabelaSegurancaExtintores = null;
let tabelaInspecoesSegurancaExtintores = null;
let tabelaManutencoesSegurancaExtintores = null;
let imagensManutencoesSegurancaExtintores = [];

const locaisManutencaoExtintores = [...new Set(
    (window.locaisSegurancaExtintores || []).map(item => `${item.grupo} — ${item.local}`)
)].sort((a, b) => a.localeCompare(b, "pt-BR", { numeric: true }));

const configEdicaoInventarioExtintores = {
    tabela: "#tabelaSegurancaExtintores",
    salvar: "php/salvar_extintores.php",
    colunas: {
        identificacao: { tipo: "texto" },
        tipo: { tipo: "select", opcoes: ["ABC", "CO2"] },
        selo: {
            tipo: "select", opcoes: ["Cinza", "Azul", "Amarelo", "Verde", "Vermelho", "Não"],
            style: (td, valor) => {
                td.style.fontWeight = "bold";
                td.style.color = ({ Azul: "blue", Amarelo: "gold", Cinza: "gray", Verde: "green", Vermelho: "red" })[valor] || "";
            }
        },
        pressao: {
            tipo: "select", opcoes: ["Normal", "Alta", "Baixa", "N/A"],
            style: (td, valor) => {
                td.style.fontWeight = "bold";
                td.style.color = ({ Alta: "orange", Normal: "green", Baixa: "red" })[valor] || "";
            }
        },
        recarga: { tipo: "date" },
        manutencao: { tipo: "date" },
        proxima_manutencao: { tipo: "date" }
    }
};

const configEdicaoInspecoesExtintores = {
    tabela: "#tabelaInspecoesSegurancaExtintores",
    salvar: "php/editar_inspecao_extintores_inline.php",
    colunas: {
        data: { tipo: "date" },
        feito_por: { tipo: "texto" },
        observacao: { tipo: "texto" }
    }
};

const configEdicaoManutencoesExtintores = {
    tabela: "#tabelaManutencoesSegurancaExtintores",
    salvar: "php/editar_manutencao_extintores.php",
    colunas: {
        data: { tipo: "date" }, local: { tipo: "texto" }, manutencao: { tipo: "texto" },
        tecnico: { tipo: "texto" }, obs: { tipo: "texto" }
    }
};

const camposModalInspecaoExtintores = [
    { id: "data", nome: "data", tipo: "date", label: "", required: true, value: new Date().toISOString().slice(0, 10), placeholder: "Data" },
    {
        id: "feitoPor", nome: "feitoPor", tipo: "select", label: "", required: true,
        placeholder: "Feito por",
        opcoes: [
            { value: "manutencao", label: "Manutenção Gat" },
            { value: "100Fogo", label: "100 Fogo" },
            { value: "outra", label: "Outra empresa" }
        ]
    },
    { id: "outraEmpresa", nome: "outraEmpresa", tipo: "text", label: "", required: true, placeholder: "Nome da empresa", mostrarQuando: { campo: "feitoPor", valor: "outra" } },
    { id: "mudancas", nome: "mudancas", tipo: "select", label: "", required: true, placeholder: "Houve alguma alteração?", opcoes: [{ value: "nao", label: "Não" }, { value: "sim", label: "Sim" }] },
    { id: "obs", nome: "obs", tipo: "textarea", label: "", placeholder: "Observações" }
];

const camposModalManutencaoExtintores = [
    { id: "data", nome: "data", label: "", tipo: "date", required: true, value: new Date().toISOString().slice(0, 10), placeholder: "Data" },
    { id: "local", nome: "local", label: "", tipo: "select", required: true, placeholder: "Selecione o local", opcoes: locaisManutencaoExtintores },
    { id: "manutencao", nome: "manutencao", label: "", tipo: "textarea", required: true, placeholder: "Descreva a manutenção realizada" },
    { id: "tecnico", nome: "tecnico", label: "", tipo: "text", required: true, placeholder: "Nome do técnico responsável" },
    { id: "obs", nome: "obs", label: "", tipo: "textarea", placeholder: "Observações" },
    { id: "fotoHVAC", nome: "fotoHVAC", tipo: "file", label: "Fotografias da manutenção", accept: "image/*" }
];

function formatarDataSegurancaExtintores(valor) {
    if (!valor || valor === "0000-00-00" || valor === "—") return "";
    const texto = String(valor).slice(0, 10);
    if (/^\d{4}-\d{2}-\d{2}$/.test(texto)) return texto.split("-").reverse().join("/");
    return texto;
}

function escaparHTMLSegurancaExtintores(valor) {
    return String(valor ?? "").replace(/[&<>"']/g, caractere => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
    })[caractere]);
}

function inicializarTabelaSegurancaExtintores() {
    tabelaSegurancaExtintores = tabelaGatman.iniciar({
        tabela: "#tabelaSegurancaExtintores",
        barraBotoes: "#acoesTabelaExtintores",
        busca: "#buscaTabelaExtintores",
        titulo: "Inventário de extintores",
        orientacao: "portrait",
        filtros: {
            container: "#filtrosTabelaExtintores",
            colunas: { local: 0, tipo: 2, pressao: 4 }
        }
    });
    dataGrid.init(configEdicaoInventarioExtintores);
}

function ativarTabelaSegurancaExtintores() {
    if (!tabelaSegurancaExtintores) {
        inicializarTabelaSegurancaExtintores();
        return;
    }
    filtrosGatman.iniciar({
        container: "#filtrosTabelaExtintores",
        tabela: tabelaSegurancaExtintores,
        filtros: [{ tipo: "local", coluna: 0 }, { tipo: "tipo", coluna: 2 }, { tipo: "pressao", coluna: 4 }]
    });
    dataGrid.config = configEdicaoInventarioExtintores;
    dataGrid.selector = configEdicaoInventarioExtintores.tabela;
}

function ativarDataGridExtintores(config) {
    dataGrid.config = config;
    dataGrid.selector = config.tabela;
}

function abrirModalInspecaoExtintores() {
    modalGatman.abrir({
        titulo: "Nova inspeção de extintores",
        campos: camposModalInspecaoExtintores,
        salvar: async dados => {
            const corpo = new URLSearchParams({
                data: dados.data || "",
                feitoPor: dados.feitoPor || "",
                outraEmpresa: dados.outraEmpresa || "",
                mudancas: dados.mudancas || "nao",
                obs: dados.obs || ""
            });
            const resposta = await fetch("php/salvar_inspecao_extintores.php", {
                method: "POST", body: corpo, credentials: "same-origin"
            });
            const resultado = await resposta.json();
            if (!resposta.ok || resultado.status !== "ok") throw new Error(resultado.mensagem || "Erro ao salvar a inspeção.");
            modalGatman.fechar();
            mostrarMensagem("Inspeção de extintores salva.", "success");
            await carregarInspecoesSegurancaExtintores(true);
        }
    });
}

function abrirModalManutencaoExtintores() {
    modalGatman.abrir({
        titulo: "Nova manutenção de extintores",
        campos: camposModalManutencaoExtintores,
        salvar: async dados => {
            const resposta = await fetch("php/salvar_manutencao_extintores.php", {
                method: "POST", body: dados, credentials: "same-origin"
            });
            const resultado = await resposta.json();
            if (!resposta.ok || !resultado.success) throw new Error(resultado.message || "Erro ao salvar manutenção.");
            modalGatman.fechar();
            mostrarMensagem("Manutenção de extintores salva.", "success");
            await carregarManutencoesSegurancaExtintores(true);
        }
    });
}

async function carregarInspecoesSegurancaExtintores(recarregar = false) {
    const container = document.getElementById("conteudoInspecoesExtintores");
    if (!container) return;
    if (tabelaInspecoesSegurancaExtintores && !recarregar) {
        filtrosGatman.iniciar({
            container: "#filtrosInspecoesExtintores",
            tabela: tabelaInspecoesSegurancaExtintores,
            filtros: [{ tipo: "mes", coluna: 0 }, { tipo: "ano", coluna: 0 }, { tipo: "feito_por", coluna: 1 }]
        });
        ativarDataGridExtintores(configEdicaoInspecoesExtintores);
        return;
    }
    if (tabelaInspecoesSegurancaExtintores) {
        tabelaInspecoesSegurancaExtintores.destroy();
        tabelaInspecoesSegurancaExtintores = null;
    }
    container.innerHTML = "Carregando inspeções...";
    try {
        const resposta = await fetch("php/listar_inspecao_extintores.php", { credentials: "same-origin" });
        if (!resposta.ok) throw new Error("Não foi possível carregar as inspeções.");
        const registros = await resposta.json();
        const linhas = registros.map(item => `<tr data-id="${Number(item.id)}">
            <td class="editavel" data-coluna="data">${escaparHTMLSegurancaExtintores(formatarDataSegurancaExtintores(item.data))}</td>
            <td class="editavel" data-coluna="feito_por">${escaparHTMLSegurancaExtintores(item.feito_por || "")}</td>
            <td class="editavel" data-coluna="observacao">${escaparHTMLSegurancaExtintores(item.observacao || "")}</td>
        </tr>`).join("");
        container.innerHTML = `<div class="card-conteudo">
            <div class="barra-tabela"><div class="busca-tabela"><i class="fa-solid fa-magnifying-glass"></i><input type="search" id="buscaInspecoesExtintores" placeholder="Pesquisar..." aria-label="Pesquisar inspeções"></div><div class="acoes-tabela" id="acoesInspecoesExtintores"></div></div>
            <div id="filtrosInspecoesExtintores" class="filtros-gatman"></div>
            <div class="tabela-container"><table id="tabelaInspecoesSegurancaExtintores" class="tabela-gatman" data-titulo="Inspeções de extintores">
                <thead><tr><th>Data</th><th>Feito por</th><th>Observações</th></tr></thead><tbody>${linhas}</tbody>
            </table></div></div>`;
        tabelaInspecoesSegurancaExtintores = tabelaGatman.iniciar({
            tabela: "#tabelaInspecoesSegurancaExtintores", barraBotoes: "#acoesInspecoesExtintores", busca: "#buscaInspecoesExtintores",
            titulo: "Inspeções de extintores", orientacao: "portrait",
            filtros: { container: "#filtrosInspecoesExtintores", colunas: { mes: 0, ano: 0, feito_por: 1 } }
        });
        dataGrid.init(configEdicaoInspecoesExtintores);
        selecaoTabela.init({
            tabela: "#tabelaInspecoesSegurancaExtintores", barraContextual: "#barraContextualInspecoesExtintores",
            contador: "#contadorInspecoesExtintores", botaoExcluir: "#btnExcluirInspecoesExtintores", botaoFechar: "#btnFecharInspecoesExtintores",
            excluir: ids => excluirRegistros({ ids, url: "php/excluir_inspecoes_extintores.php", mensagem: "inspeções", recarregar: () => carregarInspecoesSegurancaExtintores(true) })
        });
    } catch (erro) {
        console.error("Erro ao carregar inspeções de extintores:", erro);
        container.innerHTML = `<p class="mensagem-erro">${escaparHTMLSegurancaExtintores(erro.message || "Erro ao carregar inspeções.")}</p>`;
    }
}

async function carregarManutencoesSegurancaExtintores(recarregar = false) {
    const container = document.getElementById("conteudoManutencoesExtintores");
    if (!container) return;
    if (tabelaManutencoesSegurancaExtintores && !recarregar) {
        filtrosGatman.iniciar({
            container: "#filtrosManutencoesExtintores",
            tabela: tabelaManutencoesSegurancaExtintores,
            filtros: [{ tipo: "periodo", coluna: 0 }, { tipo: "intervalo", coluna: 0 }, { tipo: "mes", coluna: 0 }, { tipo: "ano", coluna: 0 }, { tipo: "local", coluna: 1 }, { tipo: "usuario", coluna: 4 }, { tipo: "anexo", coluna: 6 }]
        });
        ativarDataGridExtintores(configEdicaoManutencoesExtintores);
        return;
    }
    if (tabelaManutencoesSegurancaExtintores) {
        tabelaManutencoesSegurancaExtintores.destroy();
        tabelaManutencoesSegurancaExtintores = null;
    }
    container.innerHTML = "Carregando manutenções...";
    try {
        const resposta = await fetch("php/historico_manutencoes_extintores.php", { credentials: "same-origin" });
        const resultado = await resposta.json();
        if (!resposta.ok || !resultado.success) throw new Error(resultado.message || "Erro ao carregar manutenções.");
        const dados = (resultado.dados || []).map(item => ({
            ...item, data: String(item.data || "").slice(0, 10), manutencao: item.manutencao || "",
            tecnico: item.tecnico || "", usuario: item.usuario || "", obs: item.obs || "", imagem: item.imagem || ""
        }));
        imagensManutencoesSegurancaExtintores = dados.filter(item => item.imagem);
        const linhas = dados.map(item => {
            const indice = imagensManutencoesSegurancaExtintores.findIndex(registro => String(registro.id) === String(item.id));
            return `<tr data-id="${Number(item.id)}">
                <td class="editavel" data-coluna="data">${escaparHTMLSegurancaExtintores(formatarDataSegurancaExtintores(item.data) || "—")}</td>
                <td class="editavel" data-coluna="local">${escaparHTMLSegurancaExtintores(item.local || "—")}</td>
                <td class="editavel" data-coluna="manutencao">${escaparHTMLSegurancaExtintores(item.manutencao || "—")}</td>
                <td class="editavel" data-coluna="tecnico">${escaparHTMLSegurancaExtintores(item.tecnico || "—")}</td>
                <td>${escaparHTMLSegurancaExtintores(item.usuario || "—")}</td>
                <td class="editavel" data-coluna="obs">${escaparHTMLSegurancaExtintores(item.obs || "—")}</td>
                <td class="coluna-anexo">${item.imagem
                    ? `<img src="${escaparHTMLSegurancaExtintores(item.imagem)}" class="thumb-img" alt="Anexo da manutenção" onclick="abrirGaleriaManutencoesSegurancaExtintores(${indice})">`
                    : nivelAcesso === "admin" ? `<button type="button" class="btn-adicionar-foto" title="Adicionar foto" onclick="substituirFotoManutencaoSegurancaExtintores(${Number(item.id)})"><i class="fa-solid fa-camera"></i></button>` : `<span class="sem-anexo">Sem anexo</span>`}</td>
            </tr>`;
        }).join("");
        container.innerHTML = `<div class="card-conteudo">
            <div class="barra-tabela"><div class="busca-tabela"><i class="fa-solid fa-magnifying-glass"></i><input type="search" id="buscaManutencoesExtintores" placeholder="Pesquisar..." aria-label="Pesquisar manutenções"></div><div class="acoes-tabela" id="acoesManutencoesExtintores"></div></div>
            <div id="filtrosManutencoesExtintores" class="filtros-gatman"></div>
            <div class="tabela-container"><table id="tabelaManutencoesSegurancaExtintores" class="tabela-gatman" data-titulo="Manutenções de extintores">
                <thead><tr><th>Data</th><th>Local</th><th>Manutenção</th><th>Técnico</th><th>Usuário</th><th>Observações</th><th>Anexos</th></tr></thead><tbody>${linhas}</tbody>
            </table></div></div>`;
        tabelaManutencoesSegurancaExtintores = tabelaGatman.iniciar({
            tabela: "#tabelaManutencoesSegurancaExtintores", barraBotoes: "#acoesManutencoesExtintores", busca: "#buscaManutencoesExtintores",
            titulo: "Manutenções de extintores", orientacao: "portrait",
            filtros: { container: "#filtrosManutencoesExtintores", colunas: { periodo: 0, intervalo: 0, mes: 0, ano: 0, local: 1, usuario: 4, anexo: 6 } }
        });
        dataGrid.init(configEdicaoManutencoesExtintores);
        selecaoTabela.init({
            tabela: "#tabelaManutencoesSegurancaExtintores", barraContextual: "#barraContextualManutencoesExtintores",
            contador: "#contadorManutencoesExtintores", botaoExcluir: "#btnExcluirManutencoesExtintores", botaoFechar: "#btnFecharManutencoesExtintores",
            excluir: ids => excluirRegistros({ ids, url: "php/excluir_manutencoes_extintores.php", mensagem: "manutenções de extintores", recarregar: () => carregarManutencoesSegurancaExtintores(true) })
        });
    } catch (erro) {
        console.error("Erro ao carregar manutenções de extintores:", erro);
        container.innerHTML = `<p class="mensagem-erro">${escaparHTMLSegurancaExtintores(erro.message || "Erro ao carregar manutenções.")}</p>`;
    }
}

function substituirFotoManutencaoSegurancaExtintores(id) {
    criarAcoesGaleriaGatman({ admin: nivelAcesso === "admin", prefixo: "extintores", substituir: "php/substituir_foto_manutencao_extintores.php", excluir: "php/excluir_foto_manutencao_extintores.php", atualizar: () => carregarManutencoesSegurancaExtintores(true) })
        .onSubstituir({ id, imagem: null });
}

function abrirGaleriaManutencoesSegurancaExtintores(indice) {
    abrirGaleriaGatman(imagensManutencoesSegurancaExtintores, indice, {
        admin: nivelAcesso === "admin",
        ...criarAcoesGaleriaGatman({ admin: nivelAcesso === "admin", prefixo: "extintores", substituir: "php/substituir_foto_manutencao_extintores.php", excluir: "php/excluir_foto_manutencao_extintores.php", atualizar: () => carregarManutencoesSegurancaExtintores(true) })
    });
}

const configBreadcrumbSegurancaExtintores = {
    container: ".breadcrumb-gatman",
    inicioUrl: "manutencoes.php",
    itens: [{ nome: "Apontamentos" }, { nome: "Segurança", url: "seguranca.php" }, { nome: "Extintores" }]
};

document.addEventListener("DOMContentLoaded", () => {
    breadcrumbGatman.iniciar(configBreadcrumbSegurancaExtintores);
    inicializarTabelaSegurancaExtintores();
    seletorGatman.iniciar({
        container: "#seletorSegurancaExtintores",
        selecionado: "extintores",
        opcoes: [
            { id: "extintores", label: "Extintores", icone: "fa-solid fa-fire-extinguisher", alvo: "#paginaExtintores" },
            { id: "inspecoes", label: "Inspeções", icone: "fa-solid fa-clipboard-check", alvo: "#paginaInspecoesExtintores" },
            { id: "manutencoes", label: "Manutenções", icone: "fa-solid fa-screwdriver-wrench", alvo: "#paginaManutencoesExtintores" }
        ],
        aoSelecionar(id) {
            if (id === "extintores") ativarTabelaSegurancaExtintores();
            if (id === "inspecoes") carregarInspecoesSegurancaExtintores();
            if (id === "manutencoes") carregarManutencoesSegurancaExtintores();
        },
        aoAtualizarAcoes(id) {
            const botao = document.getElementById("btnNovo");
            if (!botao) return;
            botao.hidden = nivelAcesso !== "admin" || id === "extintores";
            botao.onclick = id === "inspecoes"
                ? abrirModalInspecaoExtintores
                : id === "manutencoes" ? abrirModalManutencaoExtintores : null;
        }
    });
});
