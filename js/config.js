
document.addEventListener("DOMContentLoaded", async () => {

    breadcrumbGatman.iniciar(configBreadcrumbConfig);

    try {
        const resposta = await fetch("php/carregar_config.php");
        const dados = await resposta.json();

        if (!resposta.ok || dados.status !== "ok") {
            throw new Error(dados.mensagem || "Erro ao carregar o tema.");
        }

        const temaEscuro = dados.theme === "dark";

        document.body.classList.toggle("dark-mode", temaEscuro);
        document.body.dataset.theme = temaEscuro ? "dark" : "light";

        // Atualizar o ícone do botão do header, se já existir
        const botao = document.getElementById("toggleTemaHeader");
        const icone = botao?.querySelector("i");

        if (icone) {
            icone.className = temaEscuro
                ? "fa-solid fa-sun"
                : "fa-solid fa-moon";
        }

        if (botao) {
            botao.title = temaEscuro
                ? "Ativar tema claro"
                : "Ativar tema escuro";

            botao.setAttribute("aria-label", botao.title);
        }

    } catch (erro) {
        console.error("Erro ao carregar o tema:", erro);
    }
});

// ========================================
// GATMAN 2.0 — SELETOR DE PALETA
// ========================================

document.addEventListener("DOMContentLoaded", async () => {
    const seletor = document.getElementById("paletaCores");

    if (!seletor) return;

    const paletasPermitidas = [
        "verde",
        "azul",
        "vermelho",
        "roxo",
        "laranja"
    ];

    try {
        const resposta = await fetch("php/carregar_config.php");
        const dados = await resposta.json();

        if (resposta.ok && dados.status === "ok") {
            const paleta = paletasPermitidas.includes(dados.color_palette)
                ? dados.color_palette
                : "verde";

            seletor.value = paleta;
            document.body.dataset.palette = paleta;
        }
    } catch (erro) {
        console.error("Erro ao carregar a paleta:", erro);
    }

    seletor.addEventListener("change", async () => {
        const paletaAnterior = document.body.dataset.palette || "verde";
        const novaPaleta = seletor.value;

        if (!paletasPermitidas.includes(novaPaleta)) {
            seletor.value = paletaAnterior;
            return;
        }

        // Aplicação imediata, sem recarregar a página.
        document.body.dataset.palette = novaPaleta;

        try {
            const resposta = await fetch("php/salvar_config.php", {
                method: "POST",
                headers: {
                    "Content-Type": "application/x-www-form-urlencoded"
                },
                body: new URLSearchParams({
                    color_palette: novaPaleta
                })
            });

            const resultado = await resposta.json();

            if (!resposta.ok || resultado.status !== "ok") {
                throw new Error(
                    resultado.mensagem || "Erro ao salvar a paleta."
                );
            }

        } catch (erro) {
            console.error("Erro ao salvar a paleta:", erro);

            // Reverte a escolha se o salvamento falhar.
            document.body.dataset.palette = paletaAnterior;
            seletor.value = paletaAnterior;

            if (typeof mostrarMensagem === "function") {
                mostrarMensagem(
                    "Não foi possível salvar a paleta de cores.",
                    "error"
                );
            }
        }
    });
});

// =====================================================
// BREADCRUMB
// =====================================================

const configBreadcrumbConfig = {

    container: ".breadcrumb-gatman",

    inicioUrl: "manutencoes.php",

    itens: [

        {
            nome: "Configurações"
        }

    ]

};
