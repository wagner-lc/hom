
document.addEventListener("DOMContentLoaded", async () => {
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
