let registrosProtecaoEmergencia = [];
let tabelaEquipamentosProtecao = null;
let tabelaInspecoesProtecao = null;
let tabelaManutencoesProtecao = null;
let abaProtecaoAtiva = "equipamentos";

function escaparProtecao(valor) {
    return String(valor ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" })[c]);
}

function listarEquipamentosProtecao() {
    const andares = { "6": "6º andar", "5": "5º andar", "4": "4º andar", "3": "3º andar", "2": "2º andar", "1": "1º andar", terreo: "Térreo" };
    return Object.entries(equipamentosProtecaoBase).flatMap(([chaveAndar, setores]) => {
        const partes = chaveAndar.split("-");
        const edificio = partes[0].toUpperCase().replace("GAT", "Gat ");
        const andar = andares[partes[1]] || partes[1];
        return Object.entries(setores).flatMap(([setor, itens]) => itens.map((nome, indice) => {
            const texto = nome.toLocaleLowerCase("pt-BR");
            const tipo = texto.includes("porta") ? "Porta" : texto.includes("coluna") || texto.includes("válvula") ? "Coluna seca" : texto.includes("mangueira") ? "Mangueira" : texto.includes("luz") || texto.includes("placa") ? "Luz / sinalização" : "Outro";
            return { codigo: `${chaveAndar}-${setor}-${String(indice + 1).padStart(2, "0")}`, edificio, andar, setor, item: nome, tipo };
        }));
    });
}

const equipamentosProtecao = listarEquipamentosProtecao();
const opcoesEquipamentosProtecao = equipamentosProtecao.map(item => ({
    value: item.codigo,
    label: `${item.edificio} · ${item.andar} · ${item.setor} · ${item.item}`
}));

const configuracaoFiltrosProtecao = {
    equipamentos: [{ tipo: "edificio", coluna: 0 }, { tipo: "andar", coluna: 1 }, { tipo: "tipo", coluna: 4 }, { tipo: "status", coluna: 6 }],
    inspecoes: [{ tipo: "periodo", coluna: 0 }, { tipo: "mes", coluna: 0 }, { tipo: "ano", coluna: 0 }, { tipo: "edificio", coluna: 1 }, { tipo: "andar", coluna: 2 }, { tipo: "status", coluna: 5 }],
    manutencoes: [{ tipo: "periodo", coluna: 0 }, { tipo: "mes", coluna: 0 }, { tipo: "ano", coluna: 0 }, { tipo: "edificio", coluna: 1 }, { tipo: "andar", coluna: 2 }]
};

function ativarFiltrosProtecao(aba) {
    const tabela = { equipamentos: tabelaEquipamentosProtecao, inspecoes: tabelaInspecoesProtecao, manutencoes: tabelaManutencoesProtecao }[aba];
    const container = { equipamentos: "#filtrosEquipamentosProtecao", inspecoes: "#filtrosInspecoesProtecao", manutencoes: "#filtrosManutencoesProtecao" }[aba];
    if (tabela && document.querySelector(container)) filtrosGatman.iniciar({ container, tabela, filtros: configuracaoFiltrosProtecao[aba] });
}

function obterUltimaInspecaoProtecao() {
    const ultimas = new Map();
    registrosProtecaoEmergencia.filter(item => item.tipo_registro === "inspecao").forEach(item => {
        const atual = ultimas.get(item.equipamento_codigo);
        if (!atual || `${item.data}-${item.id}` > `${atual.data}-${atual.id}`) ultimas.set(item.equipamento_codigo, item);
    });
    return ultimas;
}

function obterUltimaManutencaoProtecao() {
    const ultimas = new Map();
    registrosProtecaoEmergencia.filter(item => item.tipo_registro === "manutencao").forEach(item => {
        const atual = ultimas.get(item.equipamento_codigo);
        if (!atual || `${item.data}-${item.id}` > `${atual.data}-${atual.id}`) ultimas.set(item.equipamento_codigo, item);
    });
    return ultimas;
}

function formatarDataProtecao(valor) {
    if (!valor) return "—";
    const texto = String(valor).slice(0, 10);
    return /^\d{4}-\d{2}-\d{2}$/.test(texto) ? texto.split("-").reverse().join("/") : texto;
}

function statusProtecao(rotulo) {
    const status = { bom: "Bom", ruim: "Problema", atencao: "Atenção" }[rotulo] || "Sem inspeção";
    const classe = { Bom: "status-bom", Problema: "status-ruim", Atenção: "status-atencao", "Sem inspeção": "" }[status];
    return `<span class="${classe}">${status}</span>`;
}

function destruirTabelaProtecao(tabela) {
    if (tabela) tabela.destroy();
}

function renderizarEquipamentosProtecao() {
    destruirTabelaProtecao(tabelaEquipamentosProtecao);
    const ultimas = obterUltimaInspecaoProtecao();
    const ultimasManutencoes = obterUltimaManutencaoProtecao();
    const linhas = equipamentosProtecao.map(equipamento => {
        const ultima = ultimas.get(equipamento.codigo);
        const ultimaManutencao = ultimasManutencoes.get(equipamento.codigo);
        return `<tr><td>${escaparProtecao(equipamento.edificio)}</td><td>${escaparProtecao(equipamento.andar)}</td><td>${escaparProtecao(equipamento.setor)}</td><td>${escaparProtecao(equipamento.item)}</td><td>${escaparProtecao(equipamento.tipo)}</td><td>${ultima ? escaparProtecao(formatarDataProtecao(ultima.data)) : "—"}</td><td>${statusProtecao(ultima?.status)}</td><td>${ultimaManutencao ? escaparProtecao(formatarDataProtecao(ultimaManutencao.data)) : "—"}</td><td>${escaparProtecao(ultima?.observacoes || "—")}</td></tr>`;
    }).join("");
    document.getElementById("conteudoEquipamentosProtecao").innerHTML = `<div class="card-conteudo"><div class="barra-tabela"><div class="busca-tabela"><i class="fa-solid fa-magnifying-glass"></i><input type="search" id="buscaEquipamentosProtecao" placeholder="Pesquisar equipamento..."></div><div class="acoes-tabela" id="acoesEquipamentosProtecao"></div></div><div id="filtrosEquipamentosProtecao" class="filtros-gatman"></div><div class="tabela-container"><table id="tabelaEquipamentosProtecao" class="tabela-gatman" data-titulo="Equipamentos de proteção e emergência"><thead><tr><th>Edifício</th><th>Andar</th><th>Setor</th><th>Equipamento</th><th>Tipo</th><th>Última inspeção</th><th>Estado</th><th>Última manutenção</th><th>Observações</th></tr></thead><tbody>${linhas}</tbody></table></div></div>`;
    tabelaEquipamentosProtecao = tabelaGatman.iniciar({
        tabela: "#tabelaEquipamentosProtecao", barraBotoes: "#acoesEquipamentosProtecao", busca: "#buscaEquipamentosProtecao",
        titulo: "Equipamentos de proteção e emergência", orientacao: "portrait",
        filtros: { container: "#filtrosEquipamentosProtecao", colunas: Object.fromEntries(configuracaoFiltrosProtecao.equipamentos.map(item => [item.tipo, item.coluna])) }
    });
}

function renderizarHistoricosProtecao() {
    destruirTabelaProtecao(tabelaInspecoesProtecao);
    destruirTabelaProtecao(tabelaManutencoesProtecao);
    const inspecoes = registrosProtecaoEmergencia.filter(item => item.tipo_registro === "inspecao");
    const manutencoes = registrosProtecaoEmergencia.filter(item => item.tipo_registro === "manutencao");
    const montarLinhas = itens => itens.map(item => `<tr><td>${escaparProtecao(formatarDataProtecao(item.data))}</td><td>${escaparProtecao(item.edificio)}</td><td>${escaparProtecao(item.andar)}</td><td>${escaparProtecao(item.setor)}</td><td>${escaparProtecao(item.item)}</td><td>${escaparProtecao(item.status ? ({ bom: "Bom", ruim: "Problema", atencao: "Atenção" }[item.status] || item.status) : "—")}</td><td>${escaparProtecao(item.modelo || "—")}</td><td>${escaparProtecao(item.observacoes || "—")}</td><td>${escaparProtecao(item.usuario || "—")}</td></tr>`).join("");
    document.getElementById("conteudoInspecoesProtecao").innerHTML = `<div class="card-conteudo"><div class="barra-tabela"><div class="busca-tabela"><i class="fa-solid fa-magnifying-glass"></i><input type="search" id="buscaInspecoesProtecao" placeholder="Pesquisar inspeções..."></div><div class="acoes-tabela" id="acoesInspecoesProtecao"></div></div><div id="filtrosInspecoesProtecao" class="filtros-gatman"></div><div class="tabela-container"><table id="tabelaInspecoesProtecao" class="tabela-gatman" data-titulo="Inspeções de proteção e emergência"><thead><tr><th>Data</th><th>Edifício</th><th>Andar</th><th>Setor</th><th>Equipamento</th><th>Estado</th><th>Modelo</th><th>Observações</th><th>Feito por</th></tr></thead><tbody>${montarLinhas(inspecoes)}</tbody></table></div></div>`;
    document.getElementById("conteudoManutencoesProtecao").innerHTML = `<div class="card-conteudo"><div class="barra-tabela"><div class="busca-tabela"><i class="fa-solid fa-magnifying-glass"></i><input type="search" id="buscaManutencoesProtecao" placeholder="Pesquisar manutenções..."></div><div class="acoes-tabela" id="acoesManutencoesProtecao"></div></div><div id="filtrosManutencoesProtecao" class="filtros-gatman"></div><div class="tabela-container"><table id="tabelaManutencoesProtecao" class="tabela-gatman" data-titulo="Manutenções de proteção e emergência"><thead><tr><th>Data</th><th>Edifício</th><th>Andar</th><th>Setor</th><th>Equipamento</th><th>Serviço realizado</th><th>Técnico</th><th>Observações</th><th>Feito por</th></tr></thead><tbody>${montarLinhas(manutencoes.map(item => ({ ...item, status: item.manutencao, modelo: item.tecnico })))}</tbody></table></div></div>`;
    tabelaInspecoesProtecao = tabelaGatman.iniciar({ tabela: "#tabelaInspecoesProtecao", barraBotoes: "#acoesInspecoesProtecao", busca: "#buscaInspecoesProtecao", titulo: "Inspeções de proteção e emergência", orientacao: "portrait", filtros: { container: "#filtrosInspecoesProtecao", colunas: Object.fromEntries(configuracaoFiltrosProtecao.inspecoes.map(item => [item.tipo, item.coluna])) } });
    tabelaManutencoesProtecao = tabelaGatman.iniciar({ tabela: "#tabelaManutencoesProtecao", barraBotoes: "#acoesManutencoesProtecao", busca: "#buscaManutencoesProtecao", titulo: "Manutenções de proteção e emergência", orientacao: "portrait", filtros: { container: "#filtrosManutencoesProtecao", colunas: Object.fromEntries(configuracaoFiltrosProtecao.manutencoes.map(item => [item.tipo, item.coluna])) } });
    ativarFiltrosProtecao(abaProtecaoAtiva);
}

async function carregarDadosProtecao() {
    try {
        const [respostaAtual, respostaAntiga] = await Promise.all([
            fetch("php/historico_protecao_emergencia.php", { credentials: "same-origin" }),
            fetch("php/exibir_seguranca.php", { credentials: "same-origin" })
        ]);
        const [resultadoAtual, resultadoAntigo] = await Promise.all([respostaAtual.json(), respostaAntiga.json()]);
        if (!respostaAtual.ok || !resultadoAtual.success) throw new Error(resultadoAtual.message || "Falha ao carregar os registros.");
        const historicoAntigo = (resultadoAntigo.sucesso ? resultadoAntigo.dados : []).flatMap(registro => {
            const equipamento = equipamentosProtecao.find(item => item.codigo.startsWith(`${registro.andar}-${registro.setor}-`) && item.item === registro.item);
            if (!equipamento) return [];
            const statusAntigo = String(registro.status || "").toLocaleLowerCase("pt-BR");
            const base = {
                id: `legado-${registro.id}`, tipo_registro: "inspecao", data: registro.data_inspecao,
                equipamento_codigo: equipamento.codigo, edificio: equipamento.edificio, andar: equipamento.andar,
                setor: equipamento.setor, item: equipamento.item,
                status: statusAntigo === "bom" ? "bom" : statusAntigo === "ruim" ? "ruim" : ["manutencao", "atenção", "atencao"].includes(statusAntigo) ? "atencao" : statusAntigo,
                modelo: registro.modelo, observacoes: registro.observacoes, usuario: registro.usuario
            };
            const registros = [base];
            if (registro.data_manutencao) registros.push({
                ...base, id: `legado-manutencao-${registro.id}`, tipo_registro: "manutencao", data: registro.data_manutencao,
                status: null, manutencao: "Manutenção registrada no histórico antigo", tecnico: ""
            });
            return registros;
        });
        registrosProtecaoEmergencia = [...(resultadoAtual.dados || []), ...historicoAntigo];
        renderizarEquipamentosProtecao();
        renderizarHistoricosProtecao();
    } catch (erro) {
        document.getElementById("conteudoEquipamentosProtecao").innerHTML = `<p class="mensagem-erro">${escaparProtecao(erro.message)}</p>`;
    }
}

function abrirModalProtecao(tipo) {
    const inspecao = tipo === "inspecao";
    const equipamentoPorCodigo = new Map(equipamentosProtecao.map(item => [item.codigo, item]));
    const campos = [
        { id: "equipamento", nome: "equipamento", tipo: "select", label: "", required: true, placeholder: "Selecione o equipamento", opcoes: opcoesEquipamentosProtecao },
        { id: "data", nome: "data", tipo: "date", label: "", required: true, value: new Date().toISOString().slice(0, 10), placeholder: "Data" },
        ...(inspecao ? [
            { id: "status", nome: "status", tipo: "select", label: "", required: true, placeholder: "Estado do equipamento", opcoes: [{ value: "bom", label: "Bom" }, { value: "ruim", label: "Problema" }, { value: "atencao", label: "Atenção / manutenção" }] },
            { id: "modelo", nome: "modelo", tipo: "text", label: "", placeholder: "Modelo (opcional)" },
            { id: "observacoes", nome: "observacoes", tipo: "textarea", label: "", placeholder: "Observações" }
        ] : [
            { id: "manutencao", nome: "manutencao", tipo: "textarea", label: "", required: true, placeholder: "Serviço realizado" },
            { id: "tecnico", nome: "tecnico", tipo: "text", label: "", required: true, placeholder: "Técnico responsável" },
            { id: "observacoes", nome: "observacoes", tipo: "textarea", label: "", placeholder: "Observações" }
        ])
    ];
    modalGatman.abrir({
        titulo: inspecao ? "Nova inspeção" : "Nova manutenção", campos,
        salvar: async dados => {
            const equipamento = equipamentoPorCodigo.get(dados.equipamento);
            if (!equipamento) throw new Error("Selecione um equipamento da lista.");
            const resposta = await fetch("php/salvar_protecao_emergencia.php", {
                method: "POST", credentials: "same-origin", headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ tipo_registro: tipo, equipamento_codigo: equipamento.codigo, edificio: equipamento.edificio, andar: equipamento.andar, setor: equipamento.setor, item: equipamento.item, data: dados.data, status: dados.status, modelo: dados.modelo, observacoes: dados.observacoes, manutencao: dados.manutencao, tecnico: dados.tecnico })
            });
            const resultado = await resposta.json();
            if (!resposta.ok || !resultado.success) throw new Error(resultado.message || "Não foi possível salvar o registro.");
            modalGatman.fechar();
            mostrarMensagem("Registro salvo com sucesso.", "success");
            await carregarDadosProtecao();
        }
    });
}

const breadcrumbProtecaoEmergencia = { container: ".breadcrumb-gatman", inicioUrl: "manutencoes.php", itens: [{ nome: "Apontamentos" }, { nome: "Segurança", url: "seguranca.php" }, { nome: "Proteção e emergência" }] };

document.addEventListener("DOMContentLoaded", () => {
    breadcrumbGatman.iniciar(breadcrumbProtecaoEmergencia);
    seletorGatman.iniciar({
        container: "#seletorProtecaoEmergencia", selecionado: "equipamentos",
        opcoes: [
            { id: "equipamentos", label: "Equipamentos", icone: "fa-solid fa-list-check", alvo: "#paginaEquipamentosProtecao" },
            { id: "inspecoes", label: "Inspeções", icone: "fa-solid fa-clipboard-check", alvo: "#paginaInspecoesProtecao" },
            { id: "manutencoes", label: "Manutenções", icone: "fa-solid fa-screwdriver-wrench", alvo: "#paginaManutencoesProtecao" }
        ],
        aoSelecionar(id) { abaProtecaoAtiva = id; ativarFiltrosProtecao(id); },
        aoAtualizarAcoes(id) {
            const botao = document.getElementById("btnNovo");
            if (!botao) return;
            botao.hidden = nivelAcesso !== "admin" || id === "equipamentos";
            botao.textContent = id === "manutencoes" ? "＋ Nova manutenção" : "＋ Nova inspeção";
            botao.onclick = id === "manutencoes" ? () => abrirModalProtecao("manutencao") : id === "inspecoes" ? () => abrirModalProtecao("inspecao") : null;
        }
    });
    carregarDadosProtecao();
});
