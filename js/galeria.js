let registrosGaleria = [];
let fotosGaleria = [];
let tabelaGaleria = null;
let interacoesGaleriaInicializadas = false;
let eventoBuscaGaleria = null;

const configEdicaoGaleria = {
    tabela: "#tabelaGaleria",
    salvar: "php/editar_galeria_inline.php",
    colunas: {
        data: { tipo: "date" },
        titulo: { tipo: "text" },
        descricao: { tipo: "text" }
    }
};

function escaparGaleria(valor) {
    return String(valor ?? "").replace(/[&<>"']/g, caractere => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
    })[caractere]);
}

function caminhoFotoGaleria(nome) {
    return `php/arquivo_galeria.php?nome=${encodeURIComponent(String(nome || ""))}`;
}

function formatarDataGaleria(valor) {
    const data = String(valor || "").slice(0, 10);
    return /^\d{4}-\d{2}-\d{2}$/.test(data) ? data.split("-").reverse().join("/") : "—";
}

async function carregarGaleria() {
    const container = document.getElementById("cardsGaleria");
    if (!container) return;
    container.innerHTML = `<div class="galeria-estado"><i class="fa-solid fa-spinner fa-spin"></i> Carregando galeria...</div>`;

    try {
        const resposta = await fetch("php/exibir_galeria.php", { cache: "no-store", credentials: "same-origin" });
        const resultado = await resposta.json();
        if (!resposta.ok || resultado.status !== "sucesso") throw new Error(resultado.msg || "Não foi possível carregar a galeria.");
        registrosGaleria = Array.isArray(resultado.dados) ? resultado.dados : [];
        fotosGaleria = registrosGaleria.flatMap(item => [
            { id: item.id, campoFoto: "foto_antes", imagem: caminhoFotoGaleria(item.foto_antes), alt: `${item.titulo || "Item"} — antes` },
            { id: item.id, campoFoto: "foto_depois", imagem: caminhoFotoGaleria(item.foto_depois), alt: `${item.titulo || "Item"} — depois` }
        ]);
        renderizarGaleria();
        renderizarListaGaleria();
    } catch (erro) {
        container.innerHTML = `<div class="galeria-estado galeria-erro"><i class="fa-solid fa-circle-exclamation"></i> ${escaparGaleria(erro.message || "Erro ao carregar galeria.")}</div>`;
    }
}

function renderizarGaleria() {
    const container = document.getElementById("cardsGaleria");
    if (!container) return;
    if (!registrosGaleria.length) {
        container.innerHTML = `<div class="galeria-estado"><i class="fa-regular fa-images"></i> Ainda não há itens na galeria.</div>`;
        return;
    }

    container.innerHTML = registrosGaleria.map((item, indice) => {
        const antes = escaparGaleria(caminhoFotoGaleria(item.foto_antes));
        const depois = escaparGaleria(caminhoFotoGaleria(item.foto_depois));
        const titulo = escaparGaleria(item.titulo || "Sem título");
        const descricao = escaparGaleria(item.descricao || "");
        return `<article class="galeria-item" id="galeria-item-${Number(item.id)}">
            <div class="galeria-comparador" data-comparador>
                <div class="galeria-camada galeria-antes"><img src="${antes}" data-indice-foto="${indice * 2}" alt="${titulo} — antes" loading="lazy"></div>
                <div class="galeria-camada galeria-depois"><img src="${depois}" data-indice-foto="${indice * 2 + 1}" alt="${titulo} — depois" loading="lazy"></div>
                <input type="range" min="0" max="100" value="50" aria-label="Comparar as fotos antes e depois">
                <span class="galeria-etiqueta galeria-etiqueta-antes">Antes</span><span class="galeria-etiqueta galeria-etiqueta-depois">Depois</span>
                <span class="galeria-ampliar"><i class="fa-solid fa-magnifying-glass-plus" aria-hidden="true"></i> Clique na foto para ampliar</span>
            </div>
            <div class="galeria-item-info">
            <div class="galeria-item-cabecalho"><h3>${titulo}</h3><div class="galeria-item-meta"><time datetime="${escaparGaleria(String(item.data || "").slice(0, 10))}"><i class="fa-solid fa-calendar-day" aria-hidden="true"></i> ${formatarDataGaleria(item.data)}</time><span><i class="fa-solid fa-user" aria-hidden="true"></i> ${escaparGaleria(item.usuario || "—")}</span></div></div>
                ${descricao ? `<p>${descricao}</p>` : `<p class="galeria-sem-descricao">Sem descrição.</p>`}
            </div>
        </article>`;
    }).join("");

    container.querySelectorAll("[data-comparador]").forEach(comparador => {
        const controle = comparador.querySelector('input[type="range"]');
        const camadaDepois = comparador.querySelector(".galeria-depois");
        const atualizar = () => { camadaDepois.style.clipPath = `inset(0 0 0 ${controle.value}%)`; };
        controle.addEventListener("input", atualizar);
        atualizar();
    });

    container.querySelectorAll("img[data-indice-foto]").forEach(img => {
        img.addEventListener("error", () => {
            img.hidden = true;
            img.closest(".galeria-camada")?.classList.add("galeria-foto-ausente");
        }, { once: true });
    });
}

function renderizarListaGaleria() {
    const corpo = document.querySelector("#tabelaGaleria tbody");
    if (!corpo) return;
    if (tabelaGaleria) {
        tabelaGaleria.destroy();
        tabelaGaleria = null;
    }

    corpo.innerHTML = registrosGaleria.map((item, indice) => `
        <tr data-id="${Number(item.id)}">
            <td class="editavel" data-coluna="data">${formatarDataGaleria(item.data)}</td>
            <td>${escaparGaleria(item.usuario || "—")}</td>
            <td class="editavel" data-coluna="titulo">${escaparGaleria(item.titulo || "—")}</td>
            <td class="editavel galeria-descricao-celula" data-coluna="descricao">${escaparGaleria(item.descricao || "—")}</td>
            <td><img class="galeria-miniatura" src="${escaparGaleria(caminhoFotoGaleria(item.foto_antes))}" data-indice-foto="${indice * 2}" alt="Foto antes: ${escaparGaleria(item.titulo)}"></td>
            <td><img class="galeria-miniatura" src="${escaparGaleria(caminhoFotoGaleria(item.foto_depois))}" data-indice-foto="${indice * 2 + 1}" alt="Foto depois: ${escaparGaleria(item.titulo)}"></td>
        </tr>
    `).join("");

    corpo.querySelectorAll("img.galeria-miniatura").forEach(img => {
        img.addEventListener("error", () => {
            img.hidden = true;
            img.title = "Arquivo da foto não encontrado.";
        }, { once: true });
    });

    document.getElementById("acoesGaleria")?.replaceChildren();

    tabelaGaleria = tabelaGatman.iniciar({
        tabela: "#tabelaGaleria",
        barraBotoes: "#acoesGaleria",
        titulo: "Galeria GatMan",
        orientacao: "landscape",
        filtros: { container: "#filtrosGaleria", colunas: { mes: 0, ano: 0 } }
    });

    const busca = document.getElementById("buscaGaleria");
    if (busca) {
        if (eventoBuscaGaleria) busca.removeEventListener("input", eventoBuscaGaleria);
        eventoBuscaGaleria = () => tabelaGaleria?.search(busca.value).draw();
        busca.addEventListener("input", eventoBuscaGaleria);
    }

    if (!interacoesGaleriaInicializadas && nivelAcesso === "admin") {
        dataGrid.init(configEdicaoGaleria);
        selecaoTabela.init({
            tabela: "#tabelaGaleria",
            barraContextual: "#barraContextual",
            contador: "#contadorSelecionados",
            botaoExcluir: "#btnExcluirSelecionados",
            botaoFechar: "#btnFecharContextual",
            excluir: ids => excluirRegistros({
                ids,
                url: "php/excluir_galeria.php",
                mensagem: ids.length === 1 ? "item" : "itens",
                recarregar: carregarGaleria
            })
        });
        interacoesGaleriaInicializadas = true;
    }
}

function personalizarModalGaleria() {
    const modal = modalGatman.elemento;
    if (!modal) return;
    const linha = modal.querySelector(".linha-form");
    if (!linha) return;

    const arquivos = [...linha.querySelectorAll('input[type="file"]')];
    linha.querySelector('input[type="date"]')?.setAttribute("aria-label", "Data");
    const primeiroArquivo = arquivos[0]?.closest(".campo-form");
    if (primeiroArquivo) {
        const tituloFotos = document.createElement("h4");
        tituloFotos.className = "galeria-modal-titulo-fotos";
        tituloFotos.textContent = "Fotos";
        linha.insertBefore(tituloFotos, primeiroArquivo);
    }
}

function abrirModalGaleria() {
    const campos = [
        { id: "titulo", nome: "titulo", tipo: "text", label: "", required: true, placeholder: "Título" },
        { id: "data", nome: "data", tipo: "date", label: "", required: true, value: new Date().toISOString().slice(0, 10) },
        { id: "descricao", nome: "descricao", tipo: "textarea", label: "", placeholder: "Descrição" },
        { id: "fotoAntes", nome: "fotoAntes", tipo: "file", label: "Foto Antes", accept: "image/jpeg,image/png,image/gif,image/webp", required: true },
        { id: "fotoDepois", nome: "fotoDepois", tipo: "file", label: "Foto Depois", accept: "image/jpeg,image/png,image/gif,image/webp", required: true }
    ];

    modalGatman.abrir({
        titulo: "Novo registro fotográfico",
        campos,
        salvar: async dados => {
            if (!dados.get("fotoAntes")?.size || !dados.get("fotoDepois")?.size) {
                throw new Error("Selecione as fotos Antes e Depois.");
            }
            const resposta = await fetch("php/editar_galeria.php", { method: "POST", body: dados, credentials: "same-origin" });
            const resultado = await resposta.json();
            if (!resposta.ok || resultado.status !== "sucesso") throw new Error(resultado.msg || "Não foi possível salvar o item.");
            modalGatman.fechar();
            mostrarMensagem(resultado.msg || "Registro salvo com sucesso.", "success");
            await carregarGaleria();
        }
    });
    personalizarModalGaleria();
}

async function abrirFotoGaleria(imagem) {
    if (!imagem || !fotosGaleria.length) return;
    const indice = Number(imagem.dataset.indiceFoto);
    const inicioRegistro = Math.floor(indice / 2) * 2;
    const par = fotosGaleria.slice(inicioRegistro, inicioRegistro + 2);
    const carregadas = await Promise.all(par.map(async foto => {
        const teste = new Image();
        try {
            await new Promise((resolve, reject) => {
                teste.onload = resolve;
                teste.onerror = reject;
                teste.src = foto.imagem;
                if (teste.complete && teste.naturalWidth) resolve();
            });
            return { ...foto, largura: teste.naturalWidth, altura: teste.naturalHeight };
        } catch {
            return null;
        }
    }));
    const disponiveis = carregadas.filter(Boolean);
    const fotoSelecionada = fotosGaleria[indice];
    const indiceDisponivel = disponiveis.findIndex(foto => foto.imagem === fotoSelecionada?.imagem);
    if (indiceDisponivel < 0) {
        mostrarMensagem("O arquivo desta foto não foi encontrado no servidor.", "error");
        return;
    }
    abrirComparadorGaleriaTelaCheia(fotoSelecionada.id);
}

function acoesImagemGaleria() {
    return criarAcoesGaleriaGatman({
        admin: nivelAcesso === "admin",
        prefixo: "galeria",
        substituir: "php/substituir_foto_galeria.php",
        atualizar: carregarGaleria
    });
}

function fecharComparadorGaleriaTelaCheia() {
    const modal = document.getElementById("galeriaComparadorFullscreen");
    if (!modal) return;
    modal.hidden = true;
    document.body.classList.remove("galeria-comparador-aberto");
}

function abrirComparadorGaleriaTelaCheia(id) {
    const item = registrosGaleria.find(registro => String(registro.id) === String(id));
    if (!item) return;

    let modal = document.getElementById("galeriaComparadorFullscreen");
    if (!modal) {
        modal = document.createElement("div");
        modal.id = "galeriaComparadorFullscreen";
        modal.className = "galeria-fullscreen-overlay";
        modal.setAttribute("role", "dialog");
        modal.setAttribute("aria-modal", "true");
        modal.setAttribute("aria-label", "Comparação de fotos antes e depois");
        document.body.appendChild(modal);
    }

    const indice = registrosGaleria.indexOf(item);
    const antes = fotosGaleria[indice * 2];
    const depois = fotosGaleria[indice * 2 + 1];
    const admin = nivelAcesso === "admin";
    modal.innerHTML = `
        <section class="galeria-fullscreen-painel">
            <header class="galeria-fullscreen-cabecalho">
                <div><h2>${escaparGaleria(item.titulo || "Sem título")}</h2><p><i class="fa-solid fa-calendar-day" aria-hidden="true"></i> ${formatarDataGaleria(item.data)} <span>·</span> <i class="fa-solid fa-user" aria-hidden="true"></i> ${escaparGaleria(item.usuario || "—")}</p></div>
                <button type="button" class="galeria-fullscreen-fechar" aria-label="Fechar comparação"><i class="fa-solid fa-xmark"></i></button>
            </header>
            <div class="galeria-fullscreen-comparador" data-comparador-fullscreen>
                <div class="galeria-fullscreen-camada galeria-fullscreen-antes"><img src="${escaparGaleria(caminhoFotoGaleria(item.foto_antes))}" alt="${escaparGaleria(item.titulo)} — antes"></div>
                <div class="galeria-fullscreen-camada galeria-fullscreen-depois"><img src="${escaparGaleria(caminhoFotoGaleria(item.foto_depois))}" alt="${escaparGaleria(item.titulo)} — depois"></div>
                <input type="range" min="0" max="100" value="50" aria-label="Deslize para comparar as fotos antes e depois">
                <span class="galeria-etiqueta galeria-etiqueta-antes">Antes</span><span class="galeria-etiqueta galeria-etiqueta-depois">Depois</span>
            </div>
            ${admin ? `<footer class="galeria-fullscreen-acoes">
                <div><strong>Foto Antes</strong><button type="button" data-acao-foto="editar" data-lado="antes"><i class="fa-solid fa-crop-simple"></i> Editar</button><button type="button" data-acao-foto="substituir" data-lado="antes"><i class="fa-solid fa-rotate"></i> Substituir</button></div>
                <div><strong>Foto Depois</strong><button type="button" data-acao-foto="editar" data-lado="depois"><i class="fa-solid fa-crop-simple"></i> Editar</button><button type="button" data-acao-foto="substituir" data-lado="depois"><i class="fa-solid fa-rotate"></i> Substituir</button></div>
            </footer>` : ""}
        </section>`;
    modal.hidden = false;
    document.body.classList.add("galeria-comparador-aberto");

    const comparador = modal.querySelector("[data-comparador-fullscreen]");
    const controle = comparador.querySelector('input[type="range"]');
    const camadaDepois = comparador.querySelector(".galeria-fullscreen-depois");
    const atualizar = () => { camadaDepois.style.clipPath = `inset(0 0 0 ${controle.value}%)`; };
    controle.addEventListener("input", atualizar);
    atualizar();

    modal.querySelector(".galeria-fullscreen-fechar").addEventListener("click", fecharComparadorGaleriaTelaCheia);
    modal.onclick = evento => {
        if (evento.target === modal) fecharComparadorGaleriaTelaCheia();
    };
    modal.querySelectorAll(".galeria-fullscreen-camada img").forEach(img => {
        img.addEventListener("error", () => {
            img.hidden = true;
            img.parentElement.classList.add("galeria-fullscreen-foto-ausente");
        }, { once: true });
    });
    modal.querySelectorAll("[data-acao-foto]").forEach(botao => {
        botao.addEventListener("click", () => {
            const registroFoto = botao.dataset.lado === "antes" ? antes : depois;
            const acoes = acoesImagemGaleria();
            fecharComparadorGaleriaTelaCheia();
            if (botao.dataset.acaoFoto === "editar") acoes.onEditar(registroFoto);
            else acoes.onSubstituir(registroFoto);
        });
    });
}

function configurarSeletorGaleria() {
    seletorGatman.iniciar({
        container: "#seletorGaleria",
        selecionado: "galeria",
        opcoes: [
            { id: "galeria", label: "Galeria", icone: "fa-solid fa-images", alvo: "#vistaGaleria" },
            { id: "lista", label: "Lista", icone: "fa-solid fa-list", alvo: "#vistaLista" }
        ],
        aoSelecionar(id) {
            if (id === "lista" && tabelaGaleria) requestAnimationFrame(() => tabelaGaleria.columns.adjust().draw(false));
        }
    });
}

document.addEventListener("DOMContentLoaded", () => {
    breadcrumbGatman.iniciar({ container: ".breadcrumb-gatman", inicioUrl: "index.php", itens: [{ nome: "Galeria" }] });
    configurarSeletorGaleria();
    document.getElementById("btnNovoGaleria")?.addEventListener("click", abrirModalGaleria);
    document.getElementById("cardsGaleria")?.addEventListener("click", evento => {
        abrirFotoGaleria(evento.target.closest("img[data-indice-foto]"));
    });
    document.getElementById("tabelaGaleria")?.addEventListener("click", evento => {
        const imagem = evento.target.closest("img[data-indice-foto]");
        if (!imagem) return;
        evento.preventDefault();
        evento.stopPropagation();
        abrirFotoGaleria(imagem);
    }, true);
    document.addEventListener("keydown", evento => {
        if (evento.key === "Escape") fecharComparadorGaleriaTelaCheia();
    });
    carregarGaleria();
});
