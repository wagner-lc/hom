
document.addEventListener("DOMContentLoaded", async () => {

    try {
        const resposta = await fetch("php/carregar_config.php");
        const dados = await resposta.json();

        if (!resposta.ok || dados.status !== "ok") {
            throw new Error(dados.mensagem || "Erro ao carregar o tema.");
        }

        const temaEscuro = dados.theme === "dark";

        const controleSons = document.getElementById("somLembretesAtivo");
        const textoSons = document.getElementById("somLembretesTexto");
        const sonsAtivos = dados.sounds_enabled !== false && dados.sounds_enabled !== 0 && dados.sounds_enabled !== "0";
        if (typeof window.gatmanDefinirSomLembrete === "function") {
            window.gatmanDefinirSomLembrete(sonsAtivos);
        }
        if (controleSons) {
            controleSons.checked = sonsAtivos;
            controleSons.disabled = false;
            if (textoSons) textoSons.textContent = sonsAtivos ? "Som ativado" : "Som desativado";
            controleSons.addEventListener("change", async () => {
                const valorAnterior = !controleSons.checked;
                const novoValor = controleSons.checked;
                controleSons.disabled = true;
                if (textoSons) textoSons.textContent = "Salvando preferência…";
                if (typeof window.gatmanDefinirSomLembrete === "function") {
                    window.gatmanDefinirSomLembrete(novoValor);
                }
                try {
                    const resposta = await fetch("php/salvar_config.php", {
                        method: "POST",
                        headers: { "Content-Type": "application/x-www-form-urlencoded" },
                        body: new URLSearchParams({ sounds_enabled: novoValor ? "1" : "0" })
                    });
                    const resultado = await resposta.json();
                    if (!resposta.ok || resultado.status !== "ok") {
                        throw new Error(resultado.mensagem || "Não foi possível salvar a preferência.");
                    }
                    if (textoSons) textoSons.textContent = novoValor ? "Som ativado" : "Som desativado";
                } catch (erro) {
                    controleSons.checked = valorAnterior;
                    if (typeof window.gatmanDefinirSomLembrete === "function") {
                        window.gatmanDefinirSomLembrete(valorAnterior);
                    }
                    if (textoSons) textoSons.textContent = "Não foi possível salvar. Tente novamente.";
                    console.error("Erro ao salvar preferência de som:", erro);
                } finally {
                    controleSons.disabled = false;
                }
            });
        }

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


/* ========================================
   GATMAN 2.0 — SELETOR VISUAL DE PALETAS
======================================== */

document.addEventListener("DOMContentLoaded", async () => {
    const seletor = document.getElementById("paletaCores");

    if (!seletor) return;

    const opcoes = [...seletor.querySelectorAll("[data-palette]")];

    const paletasPermitidas = [
        "verde",
        "azul",
        "vermelho",
        "roxo",
        "laranja",
        "cinza",
        "amarelo"
    ];

    function selecionarPaleta(paleta) {
        document.body.dataset.palette = paleta;

        opcoes.forEach(botao => {
            const selecionado = botao.dataset.palette === paleta;

            botao.setAttribute("aria-pressed", String(selecionado));
        });
    }

    // Carregar a preferência salva
    try {
        const resposta = await fetch("php/carregar_config.php");
        const dados = await resposta.json();

        if (!resposta.ok || dados.status !== "ok") {
            throw new Error(
                dados.mensagem || "Erro ao carregar a paleta."
            );
        }

        const paleta = paletasPermitidas.includes(dados.color_palette)
            ? dados.color_palette
            : "verde";

        selecionarPaleta(paleta);

    } catch (erro) {
        console.error("Erro ao carregar a paleta:", erro);

        selecionarPaleta(
            paletasPermitidas.includes(document.body.dataset.palette)
                ? document.body.dataset.palette
                : "verde"
        );
    }

    // Escolher e salvar a paleta
    opcoes.forEach(botao => {
        botao.addEventListener("click", async () => {
            const novaPaleta = botao.dataset.palette;

            if (!paletasPermitidas.includes(novaPaleta)) return;

            const paletaAnterior = document.body.dataset.palette || "verde";

            selecionarPaleta(novaPaleta);

            opcoes.forEach(opcao => {
                opcao.disabled = true;
            });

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

                selecionarPaleta(paletaAnterior);

                if (typeof mostrarMensagem === "function") {
                    mostrarMensagem(
                        "Não foi possível salvar a paleta de cores.",
                        "error"
                    );
                }
            } finally {
                opcoes.forEach(opcao => {
                    opcao.disabled = false;
                });
            }
        });
    });
});


// =====================================================
// BREADCRUMB
// =====================================================

const configBreadcrumbConfig = {

    container: ".breadcrumb-gatman",

    inicioUrl: "index.php",

    itens: [

        {
            nome: "Configurações"
        }

    ]

};
