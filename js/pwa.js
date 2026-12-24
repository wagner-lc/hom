(() => {
    if ('serviceWorker' in navigator) {
        window.addEventListener('load', () => {
            navigator.serviceWorker.register('./sw.js').catch(() => {
                // O botão continua disponível para orientar a instalação manual.
            });
        });
    }

    let pedidoInstalacao = null;
    const modoAplicativo = window.matchMedia('(display-mode: standalone)');
    const ios = /iPad|iPhone|iPod/.test(navigator.userAgent)
        || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

    function atualizarBotoes() {
        const instalado = modoAplicativo.matches || navigator.standalone === true;
        document.querySelectorAll('[data-instalar-hom]').forEach(botao => {
            botao.hidden = instalado;
        });
    }

    window.addEventListener('beforeinstallprompt', evento => {
        evento.preventDefault();
        pedidoInstalacao = evento;
        atualizarBotoes();
    });

    window.addEventListener('appinstalled', () => {
        pedidoInstalacao = null;
        atualizarBotoes();
    });

    document.addEventListener('DOMContentLoaded', () => {
        atualizarBotoes();
        document.querySelectorAll('[data-instalar-hom]').forEach(botao => {
            botao.addEventListener('click', async () => {
                if (pedidoInstalacao) {
                    const pedido = pedidoInstalacao;
                    pedidoInstalacao = null;
                    try {
                        await pedido.prompt();
                        await pedido.userChoice;
                    } finally {
                        atualizarBotoes();
                    }
                    return;
                }
                const ajuda = document.querySelector('[data-ajuda-instalacao-hom]');
                if (!ajuda) return;
                ajuda.textContent = ios
                    ? 'No Safari, toque em Compartilhar e depois em Adicionar à Tela de Início.'
                    : 'No Chrome ou Edge, abra o menu do navegador e procure Instalar aplicativo ou Adicionar à tela inicial. Se a opção não aparecer, abra o site nesses navegadores e tente novamente.';
                ajuda.hidden = !ajuda.hidden;
            });
        });
    });
})();
