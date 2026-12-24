<?php
require_once "php/verifica_login.php";

$nivel = $_SESSION['nivel_acesso'] ?? '';
$nome = $_SESSION['usuario_nome'] ?? '';
?>
<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <script src="js/manifesto-pwa.js"></script>
    <noscript><link rel="manifest" href="manifest.webmanifest"></noscript>
    <link rel="apple-touch-icon" sizes="180x180" href="imagens/pwa/hom-apple-180.png">
    <meta name="apple-mobile-web-app-capable" content="yes">
    <meta name="apple-mobile-web-app-title" content="HOM">
    <meta name="theme-color" content="#007c4c">
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="Página inicial do HOM: visão geral da gestão e manutenção.">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css">
    <link rel="stylesheet" href="https://cdn.datatables.net/3.1.3/css/dataTables.dataTables.css">
    <link rel="stylesheet" href="https://cdn.datatables.net/buttons/4.1.2/css/buttons.dataTables.min.css">
    <link rel="stylesheet" href="css/main.css">
    <link rel="stylesheet" href="css/home.css">
    <link rel="icon" type="image/png" href="favicon.png">
    <title>HOM - Início</title>
    <script defer src="js/pwa.js"></script>
</head>
<body class="pagina-home">
    <header>
        <div id="headerHOM"></div>
    </header>
    <nav id="menuNav" class="menuNav"></nav>

    <main>
        <section id="homeHOM" aria-label="Painel inicial do HOM">
            <div id="infoLinha" class="home-boas-vindas">
                <h1 id="saudacaoHome">Bom dia! 👋</h1>
                <p id="dataAtual" class="home-data">Carregando data...</p>
                <p class="home-mensagem-dia">Bem-vindo ao HOM. Confira as informações e atividades do dia.</p>
                <div class="home-tempo"><i id="iconeTempoHome" class="fa-solid fa-cloud-sun" aria-hidden="true"></i><span id="fraseTempoHome">A preparar a mensagem do tempo...</span></div>
                <button type="button" class="hom-instalar-app" data-instalar-hom hidden>Instalar HOM</button>
                <span class="hom-ajuda-instalacao" data-ajuda-instalacao-hom hidden>No Safari, toque em Compartilhar e depois em Adicionar à Tela de Início.</span>
            </div>
            <div class="home-cards">
                <button type="button" id="cardRecadosHome" class="home-card home-card-recados" aria-haspopup="dialog" aria-controls="homeRecadosOverlay">
                    <span class="home-card-topo"><span class="home-card-icone" aria-hidden="true"><i class="fa-solid fa-message"></i></span><span class="home-card-link" aria-hidden="true"><i class="fa-solid fa-arrow-up-right-from-square"></i></span></span>
                    <span class="home-card-conteudo">
                        <span class="home-card-etiqueta">COMUNICAÇÃO</span>
                        <span class="home-card-titulo">Recados rápidos</span>
                        <span class="home-card-contagem"><strong id="contadorRecadosHome">…</strong><span>recados ativos</span></span>
                        <span class="home-card-descricao">Mensagens com data, local, checkout e lembretes.</span>
                        <span class="home-card-abrir">Abrir recados <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></span>
                    </span>
                </button>

                <a href="manutencoes.php?aba=pendentes" class="home-card home-card-recados home-card-manutencoes">
                    <span class="home-card-topo"><span class="home-card-icone" aria-hidden="true"><i class="fa-solid fa-screwdriver-wrench"></i></span><span class="home-card-link" aria-hidden="true"><i class="fa-solid fa-arrow-up-right-from-square"></i></span></span>
                    <span class="home-card-conteudo">
                        <span class="home-card-etiqueta">ROTINA</span>
                        <span class="home-card-titulo">Manutenções pendentes</span>
                        <span class="home-manutencoes-numeros"><strong id="totalManutencoesHome">—</strong><span><strong id="prioridadesManutencoesHome">—</strong> prioridades</span></span>
                        <span class="home-manutencoes-rotulo">Últimas:</span>
                        <span id="previewManutencoesHome" class="home-manutencoes-preview"><span class="home-diario-carregando">Carregando...</span></span>
                        <span class="home-card-abrir">Ver todas <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></span>
                    </span>
                </a>

                <a href="quartos.php" class="home-card home-card-recados home-card-status-quartos">
                    <span class="home-card-topo"><span class="home-card-icone" aria-hidden="true"><i class="fa-solid fa-chart-pie"></i></span><span class="home-card-link" aria-hidden="true"><i class="fa-solid fa-arrow-up-right-from-square"></i></span></span>
                    <span class="home-card-conteudo"><span class="home-card-etiqueta">ALOJAMENTO</span><span class="home-card-titulo">Status dos quartos</span><span class="home-card-descricao">Distribuição dos itens registados por status.</span><span class="home-status-quartos-grafico"><canvas id="graficoStatusQuartosHome" aria-label="Gráfico de status dos quartos"></canvas><span id="legendaStatusQuartosHome" class="home-status-quartos-legenda"></span></span><span class="home-card-abrir">Ver quartos <i class="fa-solid fa-arrow-right"></i></span></span>
                </a>

                <a href="diario.php" class="home-card home-card-recados home-card-diario">
                    <span class="home-card-topo"><span class="home-card-icone" aria-hidden="true"><i class="fa-solid fa-book-open"></i></span><span class="home-card-link" aria-hidden="true"><i class="fa-solid fa-arrow-up-right-from-square"></i></span></span>
                    <span class="home-card-conteudo">
                        <span class="home-card-etiqueta">SISTEMA</span>
                        <span class="home-card-titulo">Diário de bordo</span>
                        <span class="home-card-descricao">Consulte as atividades registradas no HOM.</span>
                        <span id="previewDiarioHome" class="home-diario-preview"><span class="home-diario-carregando">Carregando últimas atividades...</span></span>
                        <span class="home-card-abrir">Abrir diário <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></span>
                    </span>
                </a>
            </div>
        </section>
    </main>
    <?php require __DIR__ . '/includes/rodape.php'; ?>

    <div id="homeRecadosOverlay" class="home-recados-overlay" hidden aria-hidden="true">
        <section class="home-recados-dialog" role="dialog" aria-modal="true" aria-labelledby="tituloRecadosHome">
            <header class="home-recados-cabecalho">
                <div>
                    <span class="home-card-etiqueta">COMUNICAÇÃO</span>
                    <h2 id="tituloRecadosHome"><i class="fa-solid fa-message" aria-hidden="true"></i> Recados rápidos</h2>
                </div>
                <button type="button" id="fecharRecadosHome" class="home-recados-fechar" aria-label="Fechar recados">×</button>
            </header>
            <div class="home-recados-toolbar">
                <button type="button" id="novoRecadoHome" class="btn-novo"><span>＋</span> Novo recado</button>
                <button type="button" id="atualizarRecadosHome" class="home-recados-atualizar"><i class="fa-solid fa-rotate" aria-hidden="true"></i> Atualizar</button>
            </div>
            <div id="conteudoRecadosHome" class="home-recados-conteudo"><p class="home-recados-carregando">Carregando recados...</p></div>
            <div id="barraContextualRecadosHome" class="barra-contextual">
                <div class="barra-contextual-info"><span id="contadorSelecionadosRecadosHome">0 selecionados</span></div>
                <div class="barra-contextual-acoes">
                    <button type="button" id="excluirRecadosSelecionadosHome" class="btn-contextual btn-contextual-excluir"><i class="fa-solid fa-trash-can" aria-hidden="true"></i> Excluir</button>
                    <button type="button" id="fecharSelecaoRecadosHome" class="btn-contextual-fechar" aria-label="Cancelar seleção">×</button>
                </div>
            </div>
        </section>
    </div>

    <div id="mensagemStatus" class="toast"></div>
    <div id="hom-toast-container"></div>
    <script>
        const nivelAcesso = <?= json_encode($nivel, JSON_HEX_TAG | JSON_HEX_APOS | JSON_HEX_AMP | JSON_HEX_QUOT) ?>;
        const nomeUsuario = <?= json_encode($nome, JSON_HEX_TAG | JSON_HEX_APOS | JSON_HEX_AMP | JSON_HEX_QUOT) ?>;
    </script>
    <script src="js/common.js"></script>
    <script src="https://cdn.datatables.net/3.1.3/js/dataTables.js"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js"></script>
    <script src="https://cdn.datatables.net/buttons/4.1.2/js/dataTables.buttons.min.js"></script>
    <script src="https://cdn.datatables.net/buttons/4.1.2/js/buttons.html5.min.js"></script>
    <script src="https://cdn.datatables.net/buttons/4.1.2/js/buttons.print.min.js"></script>
        <script src="js/home.js"></script>
    <script src="js/config.js" defer></script>
</body>
</html>
