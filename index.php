<?php
require_once "php/verifica_login.php";

$nivel = $_SESSION['nivel_acesso'] ?? '';
$nome = $_SESSION['usuario_nome'] ?? '';
?>
<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="Página inicial do GatMan: visão geral da gestão e manutenção hoteleira.">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css">
    <link rel="stylesheet" href="css/main.css">
    <link rel="stylesheet" href="css/home.css">
    <link rel="icon" type="image/gif" href="favicon.gif">
    <title>GatMan - Início</title>
</head>
<body class="pagina-home">
    <header>
        <div id="headerGat"></div>
    </header>
    <nav id="menuNav" class="menuNav"></nav>

    <main>
        <section id="homeGatman" aria-labelledby="tituloHome">
            <div class="cabecalho-pagina home-cabecalho">
                <div class="titulo-pagina">
                    <i class="fa-solid fa-house icone-slide" aria-hidden="true"></i>
                    <div class="titulo-pagina-texto">
                        <h2 id="tituloHome">Início</h2>
                        <p>Visão geral da gestão e manutenção hoteleira.</p>
                    </div>
                </div>
            </div>

            <div class="home-cards">
                <article class="home-card home-card-boas-vindas">
                    <div class="home-card-icone" aria-hidden="true">
                        <i class="fa-solid fa-sun"></i>
                    </div>
                    <div class="home-card-conteudo">
                        <span class="home-card-etiqueta">GATMAN 2.0</span>
                        <h3>Bem-vindo ao GatMan!</h3>
                        <p>Este é o seu espaço de acompanhamento das rotinas do hotel.</p>
                        <div id="infoLinha" class="home-info-linha">
                            <i class="fa-regular fa-clock" aria-hidden="true"></i>
                            <span id="dataAtual">Carregando data e hora...</span>
                        </div>
                    </div>
                </article>
                <!-- Novos cartões de resumo podem ser adicionados aqui. -->
            </div>
        </section>
    </main>

    <div id="mensagemStatus" class="toast"></div>
    <div id="gatman-toast-container"></div>
    <script>
        const nivelAcesso = <?= json_encode($nivel, JSON_HEX_TAG | JSON_HEX_APOS | JSON_HEX_AMP | JSON_HEX_QUOT) ?>;
        const nomeUsuario = <?= json_encode($nome, JSON_HEX_TAG | JSON_HEX_APOS | JSON_HEX_AMP | JSON_HEX_QUOT) ?>;
    </script>
    <script src="js/common.js"></script>
    <script src="js/config.js" defer></script>
</body>
</html>
