let tabelaRecadosHome = null;

function escaparRecadoHome(valor) {
    return escaparHTML(String(valor ?? ""));
}

function formatarDataRecadoHome(valor) {
    if (!valor || valor === "—") return "—";
    return formatarDataBR(String(valor).slice(0, 10));
}

function formatarHoraRecadoHome(valor) {
    if (!valor || valor === "—") return "—";
    const texto = String(valor).replace("T", " ");
    const partes = texto.match(/^(\d{4})-(\d{2})-(\d{2})\s+(\d{2}):(\d{2})/);
    if (!partes) return texto;
    return `${partes[3]}/${partes[2]}/${partes[1]} ${partes[4]}:${partes[5]}`;
}

function converterLembreteRecadoParaISO(valor) {
    const texto = String(valor ?? "").trim().replace("T", " ");
    if (!texto || texto === "—") return "";
    let partes = texto.match(/^(\d{4})-(\d{2})-(\d{2})\s+(\d{2}):(\d{2})/);
    if (partes) return `${partes[1]}-${partes[2]}-${partes[3]} ${partes[4]}:${partes[5]}`;
    partes = texto.match(/^(\d{2})[/-](\d{2})[/-](\d{4})\s+(\d{2}):(\d{2})$/);
    if (partes) return `${partes[3]}-${partes[2]}-${partes[1]} ${partes[4]}:${partes[5]}`;
    return texto;
}

async function obterRecadosHome() {
    const resposta = await fetch("php/exibir_fast.php", { headers: { Accept: "application/json" } });
    const dados = await resposta.json();
    if (!resposta.ok || !dados.sucesso) throw new Error(dados.erro || "Não foi possível carregar os recados.");
    const recados = Array.isArray(dados.dados) ? dados.dados : [];
    document.getElementById("contadorRecadosHome").textContent = String(recados.length);
    window.atualizarLembretesMenu?.(recados.map(item => ({ ...item, tipo_lembrete: "recado" })), "recado");
    return recados;
}

async function carregarRecadosHome() {
    const container = document.getElementById("conteudoRecadosHome");
    try {
        const recados = await obterRecadosHome();
        const overlay = document.getElementById("homeRecadosOverlay");
        if (!container || !overlay || overlay.hidden) return;

        if (tabelaRecadosHome) {
            tabelaRecadosHome.destroy();
            tabelaRecadosHome = null;
        }

        const linhas = recados.map(item => {
            const data = String(item.data || "").slice(0, 10);
            const lembrete = item.lembrete ? formatarHoraRecadoHome(item.lembrete_proximo || item.lembrete) : "—";
            return `<tr data-id="${Number(item.id)}">
                <td class="editavel" data-coluna="data" data-order="${escaparRecadoHome(data)}" title="Duplo clique para editar">${escaparRecadoHome(formatarDataRecadoHome(data))}</td>
                <td class="editavel" data-coluna="local" title="Duplo clique para editar">${escaparRecadoHome(item.local)}</td>
                <td class="editavel" data-coluna="recado" title="Duplo clique para editar">${escaparRecadoHome(item.recado)}</td>
                <td class="editavel" data-coluna="checkout" data-order="${escaparRecadoHome(item.checkout || "")}" title="Duplo clique para editar">${escaparRecadoHome(formatarDataRecadoHome(item.checkout))}</td>
                <td class="editavel" data-coluna="lembrete" title="Duplo clique para editar">${escaparRecadoHome(lembrete)}</td>
            </tr>`;
        }).join("");

        container.innerHTML = `<div class="card-conteudo">
            <div class="barra-tabela">
                <div class="busca-tabela"><i class="fa-solid fa-magnifying-glass" aria-hidden="true"></i><input type="search" id="buscaRecadosHome" placeholder="Pesquisar recados..." aria-label="Pesquisar recados"></div>
                <div class="acoes-tabela" id="acoesRecadosHome"></div>
            </div>
            <div id="filtrosRecadosHome" class="filtros-gatman"></div>
            <div class="tabela-container"><table id="tabelaRecadosHome" class="tabela-gatman" data-titulo="Recados rápidos">
                <thead><tr><th>Data</th><th>Local</th><th>Recado</th><th>Checkout</th><th>Lembrete</th></tr></thead>
                <tbody>${linhas}</tbody>
            </table></div>
        </div>`;

        tabelaRecadosHome = tabelaGatman.iniciar({
            tabela: "#tabelaRecadosHome",
            barraBotoes: "#acoesRecadosHome",
            busca: "#buscaRecadosHome",
            titulo: "Recados rápidos",
            orientacao: "landscape",
            order: [[0, "desc"]],
            filtros: {
                container: "#filtrosRecadosHome",
                colunas: { mes: 0, ano: 0, local: 1 }
            }
        });

        dataGrid.init({
            tabela: "#tabelaRecadosHome",
            salvar: "php/editar_fast.php",
            colunas: {
                data: { tipo: "date" },
                local: { tipo: "text" },
                recado: { tipo: "text" },
                checkout: { tipo: "date" },
                lembrete: { tipo: "text" }
            },
            onCellSaved: (celula, valor, coluna) => {
                if (coluna === "lembrete") {
                    const iso = converterLembreteRecadoParaISO(valor);
                    celula.innerText = iso ? formatarHoraRecadoHome(iso) : "—";
                }
                tabelaRecadosHome?.cell(celula).data(celula.innerHTML);
            }
        });

        selecaoTabela.init({
            tabela: "#tabelaRecadosHome",
            barraContextual: "#barraContextualRecadosHome",
            contador: "#contadorSelecionadosRecadosHome",
            botaoExcluir: "#excluirRecadosSelecionadosHome",
            botaoFechar: "#fecharSelecaoRecadosHome",
            excluir: ids => excluirRegistros({
                ids,
                url: "php/excluir_fast.php",
                mensagem: ids.length === 1 ? "recado" : "recados",
                recarregar: carregarRecadosHome
            })
        });
    } catch (erro) {
        console.error("Erro ao carregar recados:", erro);
        if (container) container.innerHTML = `<p class="home-recados-carregando">${escaparRecadoHome(erro.message || "Erro ao carregar recados.")}</p>`;
    }
}
window.carregarRecadosHome = carregarRecadosHome;

function abrirModalNovoRecadoHome() {
    const hoje = new Date();
    const dataHoje = `${hoje.getFullYear()}-${String(hoje.getMonth() + 1).padStart(2, "0")}-${String(hoje.getDate()).padStart(2, "0")}`;
    modalGatman.abrir({
        titulo: "Novo recado rápido",
        campos: [
            { id: "data", nome: "data", label: "Data", tipo: "date", value: dataHoje, required: true },
            { id: "local", nome: "local", label: "Local", tipo: "text", placeholder: "Local", required: true },
            { id: "recado", nome: "recado", label: "Recado", tipo: "textarea", placeholder: "Escreva o recado", required: true },
            { id: "checkout", nome: "checkout", label: "Checkout (opcional)", tipo: "date" },
            { id: "lembrete", nome: "lembrete", label: "Lembrete (opcional)", tipo: "datetime-local" }
        ],
        salvar: async dados => {
            const resposta = await fetch("php/salvar_fast.php", {
                method: "POST",
                headers: { "Content-Type": "application/x-www-form-urlencoded; charset=UTF-8" },
                body: new URLSearchParams(dados)
            });
            const resultado = await resposta.json();
            if (!resposta.ok || !resultado.sucesso) throw new Error(resultado.erro || "Não foi possível salvar o recado.");
            modalGatman.fechar();
            mostrarMensagem("Recado salvo.", "success");
            await carregarRecadosHome();
        }
    });
}

document.addEventListener("DOMContentLoaded", () => {
    carregarPreviewDiarioHome();
    carregarManutencoesHome();
    const card = document.getElementById("cardRecadosHome");
    const overlay = document.getElementById("homeRecadosOverlay");
    const fechar = () => {
        overlay.hidden = true;
        overlay.setAttribute("aria-hidden", "true");
        document.body.classList.remove("home-recados-abertos");
        card?.focus();
    };

    card?.addEventListener("click", async () => {
        overlay.hidden = false;
        overlay.setAttribute("aria-hidden", "false");
        document.body.classList.add("home-recados-abertos");
        await carregarRecadosHome();
        document.getElementById("fecharRecadosHome")?.focus();
    });
    document.getElementById("fecharRecadosHome")?.addEventListener("click", fechar);
    document.getElementById("atualizarRecadosHome")?.addEventListener("click", carregarRecadosHome);
    document.getElementById("novoRecadoHome")?.addEventListener("click", abrirModalNovoRecadoHome);
    overlay?.addEventListener("click", evento => {
        if (evento.target === overlay) fechar();
    });
    document.addEventListener("keydown", evento => {
        if (evento.key === "Escape" && !overlay.hidden && !modalGatman.elemento) fechar();
    });

    carregarRecadosHome();
});

async function carregarPreviewDiarioHome() {
    const preview = document.getElementById("previewDiarioHome");
    if (!preview) return;
    try {
        const resposta = await fetch("php/exibir_diario.php?limite=8", { headers: { Accept: "application/json" } });
        const resultado = await resposta.json();
        if (!resposta.ok || !resultado.sucesso) throw new Error(resultado.erro || "Não foi possível carregar o diário.");
        const recentes = (Array.isArray(resultado.dados) ? resultado.dados : []).slice(0, 8);
        preview.innerHTML = recentes.length ? recentes.map(item => {
            const resumo = `${item.usuario_nome || ""} ${item.descricao || item.acao || ""}`.trim();
            return `<span class="home-diario-item"><i class="fa-solid fa-circle-dot" aria-hidden="true"></i><span>${escaparHTML(resumo)}</span></span>`;
        }).join("") : '<span class="home-diario-carregando">Nenhuma atividade registrada.</span>';
    } catch (erro) {
        preview.innerHTML = '<span class="home-diario-carregando">Últimas atividades indisponíveis.</span>';
        console.warn("Não foi possível carregar a prévia do Diário de bordo.", erro);
    }
}

function prioridadeManutencaoHome(valor) {
    return valor === true || ["1", "true", "sim", "yes"].includes(String(valor ?? "").trim().toLowerCase());
}

async function carregarManutencoesHome() {
    const listaPreview = document.getElementById("previewManutencoesHome");
    if (!listaPreview) return;
    try {
        const resposta = await fetch("php/exibir_manutencoes.php", { headers: { Accept: "application/json" } });
        const dados = await resposta.json();
        if (!resposta.ok || !dados.success) throw new Error(dados.erro || "Não foi possível carregar as manutenções.");
        const pendentes = Array.isArray(dados.pendentes) ? dados.pendentes.slice() : [];
        pendentes.sort((a, b) => Number(prioridadeManutencaoHome(b.prioridade)) - Number(prioridadeManutencaoHome(a.prioridade)) || String(b.data || "").localeCompare(String(a.data || "")));
        document.getElementById("totalManutencoesHome").textContent = String(pendentes.length).padStart(2, "0");
        document.getElementById("prioridadesManutencoesHome").textContent = String(pendentes.filter(item => prioridadeManutencaoHome(item.prioridade)).length).padStart(2, "0");
        const recentes = pendentes.slice(0, 3);
        listaPreview.innerHTML = recentes.length ? recentes.map(item => {
            const localizadores = [item.tipo, item.observacoes].filter(valor => String(valor || "").trim());
            const descricao = `${item.problema || "Manutenção"}${localizadores.length ? ` > ${localizadores.join(" > ")}` : ""}`;
            const linha = `${item.local ? `${item.local} - ` : ""}${descricao}`;
            return `<span class="home-manutencao-item${prioridadeManutencaoHome(item.prioridade) ? " home-manutencao-prioridade" : ""}"><i class="fa-solid fa-circle" aria-hidden="true"></i><span>${escaparHTML(linha)}</span></span>`;
        }).join("") : '<span class="home-diario-carregando">Nenhuma manutenção pendente.</span>';
    } catch (erro) {
        listaPreview.innerHTML = '<span class="home-diario-carregando">Manutenções indisponíveis.</span>';
        console.warn("Não foi possível carregar as manutenções pendentes na Home.", erro);
    }
}

async function carregarGraficoStatusQuartosHome() {
    const canvas = document.getElementById("graficoStatusQuartosHome");
    const legenda = document.getElementById("legendaStatusQuartosHome");
    if (!canvas || !legenda) return;
    const cores = { "Novo": "#3498db", "Bom": "#2ecc71", "Ruim": "#f1c40f", "Atenção necessária": "#dc3545", "N/A": "#9e9e9e" };
    const nomeStatus = valor => {
        const chave = String(valor || "n/a").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
        if (chave.includes("manutencao") || chave.includes("atencao")) return "Atenção necessária";
        if (chave === "novo") return "Novo";
        if (chave === "bom") return "Bom";
        if (chave === "ruim") return "Ruim";
        return "N/A";
    };
    let valores = null;
    const desenhar = linhas => {
        const contagem = Object.fromEntries(Object.keys(cores).map(k => [k, 0]));
        linhas.forEach(item => { contagem[nomeStatus(item.status)] += Number(item.quantidade ?? 1); });
        valores = contagem;
        legenda.innerHTML = Object.entries(contagem).map(([status, quantidade]) => `<span class="home-status-legenda-item"><i style="--status-cor:${cores[status]}"></i><span>${status}</span><b>${quantidade}</b></span>`).join("");
        const renderizarPizza = () => {
            const largura = canvas.clientWidth || 220, altura = canvas.clientHeight || 150, escala = window.devicePixelRatio || 1;
            canvas.width = Math.round(largura * escala); canvas.height = Math.round(altura * escala);
            const contexto = canvas.getContext("2d"); if (!contexto) return;
            contexto.setTransform(escala, 0, 0, escala, 0, 0); contexto.clearRect(0, 0, largura, altura);
            const total = Object.values(valores).reduce((soma, n) => soma + n, 0);
            if (!total) { contexto.fillStyle = cores["N/A"]; contexto.beginPath(); contexto.arc(largura/2, altura/2, Math.min(largura, altura)*.38, 0, Math.PI*2); contexto.fill(); return; }
            let inicio = -Math.PI/2; const raio = Math.min(largura, altura)*.42;
            Object.entries(valores).forEach(([status, quantidade]) => { if (!quantidade) return; const fim=inicio+Math.PI*2*(quantidade/total); contexto.beginPath(); contexto.moveTo(largura/2,altura/2); contexto.arc(largura/2,altura/2,raio,inicio,fim); contexto.closePath(); contexto.fillStyle=cores[status]; contexto.fill(); inicio=fim; });
        };
        renderizarPizza();
        if (!canvas.dataset.redimensionamento) { new ResizeObserver(renderizarPizza).observe(canvas); canvas.dataset.redimensionamento="1"; }
    };
    try {
        const resposta = await fetch("php/listar_quartos.php", { headers: { Accept: "application/json" } });
        const dados = await resposta.json();
        if (!resposta.ok || !dados.success) throw new Error(dados.message || "Falha na lista detalhada de status.");
        desenhar(dados.dados || []);
    } catch (erroDetalhado) {
        console.warn("A lista completa de status dos quartos falhou; a Home usará o resumo direto.", erroDetalhado);
        try {
            const resposta = await fetch("php/status_quartos_resumo.php", { headers: { Accept: "application/json" } });
            const dados = await resposta.json();
            if (!resposta.ok || !dados.success) throw new Error(dados.message || "Falha no resumo de status.");
            desenhar(dados.dados || []);
        } catch (erro) {
            canvas.parentElement.innerHTML = '<span class="home-diario-carregando">Status dos quartos indisponíveis.</span>';
            console.warn("Não foi possível carregar o gráfico de status dos quartos.", erro);
        }
    }
}
document.addEventListener("DOMContentLoaded", carregarGraficoStatusQuartosHome);
