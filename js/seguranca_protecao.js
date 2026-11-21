let registrosProtecaoEmergencia = [];
let tabelaInspecoesProtecao = null;
let tabelaManutencoesProtecao = null;
let imagensManutencoesProtecao = [];
let abaProtecaoAtiva = "inspecoes";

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
            const tipo = texto.includes("extração") || texto.includes("extracao") ? "Extração" : texto.includes("porta") ? "Porta" : texto.includes("coluna") || texto.includes("válvula") ? "Coluna seca" : texto.includes("mangueira") ? "Mangueira" : texto.includes("luz") || texto.includes("placa") ? "Luz / sinalização" : "Outro";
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
    inspecoes: [{ tipo: "periodo", coluna: 0 }, { tipo: "mes", coluna: 0 }, { tipo: "ano", coluna: 0 }, { tipo: "edificio", coluna: 1 }, { tipo: "andar", coluna: 2 }, { tipo: "status", coluna: 5 }],
    manutencoes: [{ tipo: "periodo", coluna: 0 }, { tipo: "mes", coluna: 0 }, { tipo: "ano", coluna: 0 }, { tipo: "edificio", coluna: 1 }, { tipo: "andar", coluna: 2 }, { tipo: "usuario", coluna: 8 }, { tipo: "anexo", coluna: 9 }]
};

function ativarFiltrosProtecao(aba) {
    const tabela = { inspecoes: tabelaInspecoesProtecao, manutencoes: tabelaManutencoesProtecao }[aba];
    const container = { inspecoes: "#filtrosInspecoesProtecao", manutencoes: "#filtrosManutencoesProtecao" }[aba];
    if (!tabela || !container || !document.querySelector(container)) return;
    filtrosGatman.iniciar({ container, tabela, filtros: configuracaoFiltrosProtecao[aba] });
    filtrosGatman.aberto = false;
}

function formatarDataProtecao(valor) {
    if (!valor) return "—";
    const texto = String(valor).slice(0, 10);
    return /^\d{4}-\d{2}-\d{2}$/.test(texto) ? texto.split("-").reverse().join("/") : texto;
}

function destruirTabelaProtecao(tabela) {
    if (tabela) tabela.destroy();
}

function renderizarHistoricosProtecao() {
    destruirTabelaProtecao(tabelaInspecoesProtecao);
    destruirTabelaProtecao(tabelaManutencoesProtecao);
    const inspecoes = registrosProtecaoEmergencia.filter(item => item.tipo_registro === "inspecao");
    const manutencoes = registrosProtecaoEmergencia.filter(item => item.tipo_registro === "manutencao");
    imagensManutencoesProtecao = manutencoes.filter(item => item.imagem);
    const statusInspecao = item => ({ novo: "Novo", bom: "Bom", ruim: "Ruim", atencao: "Atenção" }[String(item.status || "").toLowerCase()] || "—");
    const linhasInspecoes = inspecoes.map(item => `<tr>
        <td>${escaparProtecao(formatarDataProtecao(item.data))}</td><td>${escaparProtecao(item.edificio)}</td><td>${escaparProtecao(item.andar)}</td>
        <td>${escaparProtecao(item.setor)}</td><td>${escaparProtecao(item.item)}</td><td>${escaparProtecao(statusInspecao(item))}</td>
        <td>${escaparProtecao(item.modelo || "—")}</td><td>${escaparProtecao(item.observacoes || "—")}</td><td>${escaparProtecao(item.usuario || "—")}</td>
    </tr>`).join("");
    const linhasManutencoes = manutencoes.map(item => {
        const indiceImagem = imagensManutencoesProtecao.findIndex(imagem => String(imagem.id) === String(item.id));
        const anexo = item.imagem ? `<img src="${escaparProtecao(item.imagem)}" class="thumb-img thumb-anexo-protecao" alt="Anexo da manutenção" title="Abrir imagem" onclick="abrirAnexoManutencaoProtecao(${indiceImagem})">` : "—";
        return `<tr><td>${escaparProtecao(formatarDataProtecao(item.data))}</td><td>${escaparProtecao(item.edificio)}</td><td>${escaparProtecao(item.andar)}</td>
            <td>${escaparProtecao(item.setor)}</td><td>${escaparProtecao(item.item)}</td><td>${escaparProtecao(item.manutencao || "—")}</td>
            <td>${escaparProtecao(item.tecnico || "—")}</td><td>${escaparProtecao(item.observacoes || "—")}</td><td>${escaparProtecao(item.usuario || "—")}</td><td>${anexo}</td></tr>`;
    }).join("");

    document.getElementById("conteudoInspecoesProtecao").innerHTML = `<div class="card-conteudo"><div class="barra-tabela"><div class="busca-tabela"><i class="fa-solid fa-magnifying-glass"></i><input type="search" id="buscaInspecoesProtecao" placeholder="Pesquisar inspeções..."></div><div class="acoes-tabela" id="acoesInspecoesProtecao"></div></div><div id="filtrosInspecoesProtecao" class="filtros-gatman"></div><div class="tabela-container"><table id="tabelaInspecoesProtecao" class="tabela-gatman" data-titulo="Inspeções de proteção e emergência"><thead><tr><th>Data</th><th>Edifício</th><th>Andar</th><th>Setor</th><th>Equipamento</th><th>Status</th><th>Modelo</th><th>Observações</th><th>Usuário</th></tr></thead><tbody>${linhasInspecoes}</tbody></table></div></div>`;
    document.getElementById("conteudoManutencoesProtecao").innerHTML = `<div class="card-conteudo"><div class="barra-tabela"><div class="busca-tabela"><i class="fa-solid fa-magnifying-glass"></i><input type="search" id="buscaManutencoesProtecao" placeholder="Pesquisar manutenções..."></div><div class="acoes-tabela" id="acoesManutencoesProtecao"></div></div><div id="filtrosManutencoesProtecao" class="filtros-gatman"></div><div class="tabela-container"><table id="tabelaManutencoesProtecao" class="tabela-gatman" data-titulo="Manutenções de proteção e emergência"><thead><tr><th>Data</th><th>Edifício</th><th>Andar</th><th>Setor</th><th>Equipamento</th><th>Serviço realizado</th><th>Técnico</th><th>Observações</th><th>Usuário</th><th>Anexo</th></tr></thead><tbody>${linhasManutencoes}</tbody></table></div></div>`;

    const filtros = aba => Object.fromEntries(configuracaoFiltrosProtecao[aba].map(item => [item.tipo, item.coluna]));
    tabelaInspecoesProtecao = tabelaGatman.iniciar({ tabela: "#tabelaInspecoesProtecao", barraBotoes: "#acoesInspecoesProtecao", busca: "#buscaInspecoesProtecao", titulo: "Inspeções de proteção e emergência", orientacao: "landscape", filtros: { container: "#filtrosInspecoesProtecao", colunas: filtros("inspecoes") } });
    tabelaManutencoesProtecao = tabelaGatman.iniciar({ tabela: "#tabelaManutencoesProtecao", barraBotoes: "#acoesManutencoesProtecao", busca: "#buscaManutencoesProtecao", titulo: "Manutenções de proteção e emergência", orientacao: "landscape", filtros: { container: "#filtrosManutencoesProtecao", colunas: filtros("manutencoes") } });
    ativarFiltrosProtecao(abaProtecaoAtiva);
}

function abrirAnexoManutencaoProtecao(indice) {
    abrirGaleriaGatman(imagensManutencoesProtecao, indice, { admin: false });
}

function iconeEquipamentoProtecao(item) {
    const texto = `${item.item} ${item.tipo}`.toLocaleLowerCase("pt-BR");
    if (texto.includes("luz") || texto.includes("placa")) return "fa-lightbulb";
    if (texto.includes("extração") || texto.includes("extracao")) return "fa-wind";
    if (texto.includes("porta")) return "fa-door-open";
    if (texto.includes("mangueira") || texto.includes("coluna seca")) return "fa-fire-extinguisher";
    if (texto.includes("válvula") || texto.includes("valvula")) return "fa-faucet";
    return "fa-shield-halved";
}

function montarSeletorEquipamentoManutencao() {
    const modal = modalGatman.elemento;
    const select = modal?.querySelector('#formModalGatman select[name="equipamento"]');
    if (!select) return;
    select.required = false;
    select.setAttribute("aria-label", "Equipamento selecionado");
    select.style.display = "none";
    const campo = select.closest(".campo-form");
    const picker = document.createElement("div");
    picker.className = "protecao-equipment-picker";
    picker.innerHTML = `<label for="buscaEquipamentoManutencaoProtecao">Equipamento</label><input id="buscaEquipamentoManutencaoProtecao" type="search" placeholder="Buscar por equipamento, andar ou setor"><div class="protecao-equipment-picker-list" role="listbox" aria-label="Equipamentos disponíveis"></div><p class="protecao-equipment-selecionado" aria-live="polite">Nenhum equipamento selecionado</p>`;
    select.before(picker);
    const busca = picker.querySelector("input");
    const lista = picker.querySelector(".protecao-equipment-picker-list");
    const renderizar = () => {
        const termo = busca.value.trim().toLocaleLowerCase("pt-BR");
        const itens = equipamentosProtecao.filter(item => `${item.item} ${item.edificio} ${item.andar} ${item.setor}`.toLocaleLowerCase("pt-BR").includes(termo));
        const grupos = new Map();
        itens.forEach(item => {
            const grupo = `${item.edificio} · ${item.andar}`;
            if (!grupos.has(grupo)) grupos.set(grupo, []);
            grupos.get(grupo).push(item);
        });
        lista.innerHTML = grupos.size ? [...grupos].map(([grupo, equipamentos]) => `<section class="protecao-equipment-grupo"><h4>${escaparProtecao(grupo)}</h4><div>${equipamentos.map(item => `<button type="button" class="protecao-equipment-opcao${select.value === item.codigo ? " selecionado" : ""}" data-codigo="${escaparProtecao(item.codigo)}" role="option" aria-selected="${select.value === item.codigo}"><i class="fa-solid ${iconeEquipamentoProtecao(item)}" aria-hidden="true"></i><span>${escaparProtecao(item.item)}<small>${escaparProtecao(item.setor)}</small></span></button>`).join("")}</div></section>`).join("") : `<p class="protecao-equipment-vazio">Nenhum equipamento encontrado.</p>`;
    };
    lista.addEventListener("click", evento => {
        const opcao = evento.target.closest("button[data-codigo]");
        if (!opcao) return;
        select.value = opcao.dataset.codigo;
        const equipamento = equipamentosProtecao.find(item => item.codigo === select.value);
        picker.querySelector(".protecao-equipment-selecionado").textContent = equipamento ? `Selecionado: ${equipamento.item} · ${equipamento.edificio} · ${equipamento.andar} · ${equipamento.setor}` : "Nenhum equipamento selecionado";
        renderizar();
    });
    busca.addEventListener("input", renderizar);
    renderizar();
    campo?.classList.add("protecao-equipment-field");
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
        renderizarHistoricosProtecao();
    } catch (erro) {
        document.getElementById("conteudoInspecoesProtecao").innerHTML = `<p class="mensagem-erro">${escaparProtecao(erro.message)}</p>`;
    }
}

function abrirModalInspecaoProtecao() {
    if (document.getElementById("modalInspecaoProtecao")) return;
    const hoje = new Date();
    const dataHoje = [hoje.getFullYear(), String(hoje.getMonth() + 1).padStart(2, "0"), String(hoje.getDate()).padStart(2, "0")].join("-");
    const grupos = new Map();
    equipamentosProtecao.forEach(item => {
        const grupo = `${item.edificio} · ${item.andar}`;
        if (!grupos.has(grupo)) grupos.set(grupo, []);
        grupos.get(grupo).push(item);
    });
    const modal = document.createElement("div");
    modal.id = "modalInspecaoProtecao";
    modal.className = "modal-gatman hvac-modal-gatman";
    modal.innerHTML = `<section class="modal-gatman-conteudo hvac-modal-conteudo" role="dialog" aria-modal="true" aria-labelledby="tituloModalInspecaoProtecao">
        <header class="modal-gatman-header"><h3 id="tituloModalInspecaoProtecao">Nova inspeção de proteção e emergência</h3><button type="button" class="modal-gatman-fechar" aria-label="Fechar modal" title="Fechar">×</button></header>
        <div class="modal-gatman-body"><p class="hvac-modal-instrucao">Selecione o estado de cada equipamento inspecionado.</p>
            <div class="hvac-modal-campos"><label>Data da inspeção<input id="dataInspecaoProtecao" type="date" value="${dataHoje}"></label><label>Observações<textarea id="obsInspecaoProtecao" rows="2" placeholder="Observações da inspeção"></textarea></label></div>
            <div class="protecao-inspecao-acoes"><p class="hvac-modal-legenda"><span class="protecao-legenda-novo">Novo</span><span class="protecao-legenda-bom">Bom</span><span class="protecao-legenda-ruim">Ruim</span><span>Clique para alternar: sem seleção → Novo → Bom → Ruim → sem seleção.</span></p><button type="button" class="protecao-marcar-todos"><i class="fa-solid fa-check-double" aria-hidden="true"></i> Marcar todos como Bom</button></div>
            <div class="hvac-locais-lista">${[...grupos].map(([grupo, itens]) => `<section class="hvac-andar"><h4>${escaparProtecao(grupo)}</h4><div class="hvac-locais-grid">${itens.map(item => `<button type="button" class="hvac-local-btn protecao-equipamento-btn" data-codigo="${escaparProtecao(item.codigo)}" data-status="" aria-pressed="false" title="${escaparProtecao(item.setor)}"><i class="fa-solid ${iconeEquipamentoProtecao(item)}" aria-hidden="true"></i><span>${escaparProtecao(item.item)}<small>${escaparProtecao(item.setor)}</small></span></button>`).join("")}</div></section>`).join("")}</div>
            <div class="botoes-form hvac-modal-footer"><button type="button" class="salvar-btn protecao-btn-cancelar" data-acao="cancelar">❌ Cancelar</button><button type="button" class="salvar-btn" id="btnSalvarInspecaoProtecao">💾 Salvar inspeção</button></div>
        </div></section>`;
    document.body.appendChild(modal);
    const fechar = () => modal.remove();
    const esc = evento => { if (evento.key === "Escape") fechar(); };
    document.addEventListener("keydown", esc);
    const remover = modal.remove.bind(modal);
    modal.remove = () => { document.removeEventListener("keydown", esc); remover(); };
    modal.querySelector(".modal-gatman-fechar").addEventListener("click", fechar);
    modal.querySelector('[data-acao="cancelar"]').addEventListener("click", fechar);
    modal.addEventListener("click", evento => { if (evento.target === modal) fechar(); });
    const ciclo = ["", "novo", "bom", "ruim"];
    const aplicarStatus = (botao, status) => {
        botao.dataset.status = status;
        botao.classList.remove("protecao-novo", "feito", "dnd");
        botao.classList.toggle("protecao-novo", status === "novo");
        botao.classList.toggle("feito", status === "bom");
        botao.classList.toggle("dnd", status === "ruim");
        botao.setAttribute("aria-pressed", String(Boolean(status)));
    };
    const botoesEquipamentos = [...modal.querySelectorAll(".protecao-equipamento-btn")];
    botoesEquipamentos.forEach(botao => botao.addEventListener("click", () => {
        const status = ciclo[(ciclo.indexOf(botao.dataset.status) + 1) % ciclo.length];
        aplicarStatus(botao, status);
    }));
    modal.querySelector(".protecao-marcar-todos").addEventListener("click", () => {
        botoesEquipamentos.forEach(botao => aplicarStatus(botao, "bom"));
    });
    modal.querySelector("#btnSalvarInspecaoProtecao").addEventListener("click", async evento => {
        const botao = evento.currentTarget;
        const selecionados = [...modal.querySelectorAll(".protecao-equipamento-btn[data-status]:not([data-status=''])")];
        if (!selecionados.length) { mostrarMensagem("Nenhum equipamento selecionado.", "error"); return; }
        botao.disabled = true;
        const registros = selecionados.map(btn => {
            const item = equipamentosProtecao.find(equipamento => equipamento.codigo === btn.dataset.codigo);
            return { equipamento_codigo: item.codigo, edificio: item.edificio, andar: item.andar, setor: item.setor, item: item.item, status: btn.dataset.status };
        });
        try {
            const resposta = await fetch("php/salvar_protecao_emergencia.php", { method: "POST", credentials: "same-origin", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ tipo_registro: "inspecao", data: modal.querySelector("#dataInspecaoProtecao").value, observacoes: modal.querySelector("#obsInspecaoProtecao").value, registros }) });
            const resultado = await resposta.json();
            if (!resposta.ok || !resultado.success) throw new Error(resultado.message || "Não foi possível salvar a inspeção.");
            fechar();
            mostrarMensagem("Inspeções salvas com sucesso.", "success");
            await carregarDadosProtecao();
        } catch (erro) { mostrarMensagem(erro.message || "Erro ao salvar inspeção.", "error"); botao.disabled = false; }
    });
}

function abrirModalProtecao(tipo) {
    if (tipo === "inspecao") { abrirModalInspecaoProtecao(); return; }
    const equipamentoPorCodigo = new Map(equipamentosProtecao.map(item => [item.codigo, item]));
    const campos = [
        { id: "equipamento", nome: "equipamento", tipo: "select", label: "", required: true, placeholder: "Selecione o equipamento", opcoes: opcoesEquipamentosProtecao },
        { id: "data", nome: "data", tipo: "date", label: "", required: true, value: new Date().toISOString().slice(0, 10) },
        { id: "manutencao", nome: "manutencao", tipo: "textarea", label: "", required: true, placeholder: "Serviço realizado" },
        { id: "tecnico", nome: "tecnico", tipo: "text", label: "", placeholder: "Técnico responsável (opcional)" },
        { id: "observacoes", nome: "observacoes", tipo: "textarea", label: "", placeholder: "Observações" },
        { id: "imagem", nome: "imagem", tipo: "file", label: "Anexo da manutenção", accept: "image/*" }
    ];
    modalGatman.abrir({
        titulo: "Nova manutenção", campos,
        salvar: async dados => {
            const equipamento = equipamentoPorCodigo.get(dados.get("equipamento"));
            if (!equipamento) throw new Error("Selecione um equipamento da lista.");
            const formulario = new FormData();
            formulario.append("tipo_registro", "manutencao");
            formulario.append("equipamento_codigo", equipamento.codigo);
            formulario.append("edificio", equipamento.edificio);
            formulario.append("andar", equipamento.andar);
            formulario.append("setor", equipamento.setor);
            formulario.append("item", equipamento.item);
            formulario.append("data", dados.get("data") || "");
            formulario.append("manutencao", dados.get("manutencao") || "");
            formulario.append("tecnico", dados.get("tecnico") || "");
            formulario.append("observacoes", dados.get("observacoes") || "");
            const imagem = dados.get("imagem");
            if (imagem instanceof File && imagem.size) formulario.append("imagem", imagem);
            const resposta = await fetch("php/salvar_protecao_emergencia.php", {
                method: "POST", credentials: "same-origin", body: formulario
            });
            const resultado = await resposta.json();
            if (!resposta.ok || !resultado.success) throw new Error(resultado.message || "Não foi possível salvar o registro.");
            modalGatman.fechar();
            mostrarMensagem("Registro salvo com sucesso.", "success");
            await carregarDadosProtecao();
        }
    });
    modalGatman.elemento?.classList.add("modal-protecao-emergencia");
    montarSeletorEquipamentoManutencao();
}

const breadcrumbProtecaoEmergencia = { container: ".breadcrumb-gatman", inicioUrl: "index.php", itens: [{ nome: "Apontamentos" }, { nome: "Segurança", url: "seguranca.php" }, { nome: "Proteção e emergência" }] };

document.addEventListener("DOMContentLoaded", () => {
    breadcrumbGatman.iniciar(breadcrumbProtecaoEmergencia);
    seletorGatman.iniciar({
        container: "#seletorProtecaoEmergencia",
        selecionado: "inspecoes",
        opcoes: [
            { id: "inspecoes", label: "Inspeções", icone: "fa-solid fa-clipboard-check", alvo: "#paginaInspecoesProtecao" },
            { id: "manutencoes", label: "Manutenções", icone: "fa-solid fa-screwdriver-wrench", alvo: "#paginaManutencoesProtecao" }
        ],
        aoSelecionar(id) {
            abaProtecaoAtiva = id;
            ativarFiltrosProtecao(id);
            const tabela = { inspecoes: tabelaInspecoesProtecao, manutencoes: tabelaManutencoesProtecao }[id];
            if (tabela) requestAnimationFrame(() => tabela.columns.adjust().draw(false));
        },
        aoAtualizarAcoes(id) {
            const botao = document.getElementById("btnNovo");
            if (!botao) return;
            botao.hidden = nivelAcesso !== "admin";
            const acao = id === "manutencoes" ? "Nova manutenção" : "Nova inspeção";
            botao.innerHTML = `<span aria-hidden="true">＋</span> ${acao}`;
            botao.setAttribute("aria-label", acao);
            botao.title = acao;
            botao.onclick = id === "manutencoes" ? () => abrirModalProtecao("manutencao") : id === "inspecoes" ? () => abrirModalProtecao("inspecao") : null;
        }
    });
    carregarDadosProtecao();
});
