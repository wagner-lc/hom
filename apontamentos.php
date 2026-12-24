<?php
require_once "php/verifica_login.php";

$nivel = $_SESSION['nivel_acesso'] ?? '';
$nome = $_SESSION['usuario_nome'] ?? '';

$cardsApontamentos = [
    ['id' => 'legionella', 'titulo' => 'Medidas de prevenção a Legionella', 'descricao' => 'Registos de prevenção e controlo de Legionella.', 'url' => 'legionella.php', 'icone' => 'fa-bacteria', 'cor' => '#00875a'],
    ['id' => 'gas', 'titulo' => 'Leitura de gás', 'descricao' => 'Leituras e acompanhamento do consumo de gás.', 'url' => 'gas.php', 'icone' => 'fa-fire-flame-curved', 'cor' => '#d97732'],
    ['id' => 'filtros', 'titulo' => 'Manutenção de filtros HVAC', 'descricao' => 'Trocas de filtros e manutenções de climatização.', 'url' => 'filtros_hvac.php', 'icone' => 'fa-wind', 'cor' => '#2585c5'],
    ['id' => 'elevadores', 'titulo' => 'Manutenção de elevadores', 'descricao' => 'Inspeções e manutenções dos elevadores.', 'url' => 'elevadores.php', 'icone' => 'fa-elevator', 'cor' => '#805ad5'],
    ['id' => 'pragas', 'titulo' => 'Controle de pragas', 'descricao' => 'Acompanhamento e registos de controlo de pragas.', 'url' => 'pragas.php', 'icone' => 'fa-bug', 'cor' => '#b7791f'],
    ['id' => 'maquinas', 'titulo' => 'Inspeção de máquinas', 'descricao' => 'Inspeção e acompanhamento das máquinas.', 'url' => 'maquinas.php', 'icone' => 'fa-gears', 'cor' => '#4b6b8a'],
    ['id' => 'seguranca', 'titulo' => 'Segurança', 'descricao' => 'Central de incêndio, extintores e proteção e emergência.', 'url' => 'seguranca.php', 'icone' => 'fa-shield-halved', 'cor' => '#2585c5'],
];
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
    <meta name="description" content="Acesso aos apontamentos e últimos registos do HOM.">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css">
    <link rel="stylesheet" href="css/main.css">
    <link rel="stylesheet" href="css/apontamentos.css">
    <link rel="icon" type="image/png" href="favicon.png">
    <title>HOM - Apontamentos</title>
</head>
<body>
    <header>
        <div id="infoLinha"><span id="dataAtual">Carregando data...</span><span id="clima" style="display:none">Carregando clima...</span></div>
        <div id="headerHOM"></div>
    </header>
    <nav id="menuNav" class="menuNav"></nav>
    <main>
        <section id="paginaApontamentos">
            <div class="breadcrumb-hom"></div>
            <div class="cabecalho-pagina">
                <div class="titulo-pagina">
                    <i class="fa-solid fa-clipboard-list icone-slide"></i>
                    <div class="titulo-pagina-texto">
                        <h2>Apontamentos</h2>
                        <p>Acesso rápido aos registos e acompanhamentos das áreas operacionais.</p>
                    </div>
                </div>
            </div>
            <div class="seguranca-grid apontamentos-dashboard-grid">
                <?php foreach ($cardsApontamentos as $card): ?>
                    <a href="<?= htmlspecialchars($card['url'], ENT_QUOTES, 'UTF-8') ?>"
                       class="seguranca-card apontamento-dashboard-card"
                       style="--cor-card: <?= htmlspecialchars($card['cor'], ENT_QUOTES, 'UTF-8') ?>"
                       aria-label="Acessar <?= htmlspecialchars($card['titulo'], ENT_QUOTES, 'UTF-8') ?>">
                        <div class="seguranca-card-topo">
                            <div class="seguranca-card-icone"><i class="fa-solid <?= htmlspecialchars($card['icone'], ENT_QUOTES, 'UTF-8') ?>"></i></div>
                            <span class="seguranca-card-seta"><i class="fa-solid fa-arrow-up-right-from-square"></i></span>
                        </div>
                        <div class="seguranca-card-titulo">
                            <h3><?= htmlspecialchars($card['titulo'], ENT_QUOTES, 'UTF-8') ?></h3>
                            <p><?= htmlspecialchars($card['descricao'], ENT_QUOTES, 'UTF-8') ?></p>
                        </div>
                        <div class="seguranca-card-detalhes">
                            <div class="seguranca-resumo" data-resumo-apontamento="<?= htmlspecialchars($card['id'], ENT_QUOTES, 'UTF-8') ?>">
                                <strong class="seguranca-resumo-titulo"><i class="fa-solid fa-clock-rotate-left" aria-hidden="true"></i> Último registro:</strong>
                                <span class="seguranca-resumo-info"><i class="fa-solid fa-calendar-day" aria-hidden="true"></i><span>Carregando...</span></span>
                                <span class="seguranca-resumo-info"><i class="fa-solid fa-user" aria-hidden="true"></i><span>—</span></span>
                            </div>
                        </div>
                        <div class="seguranca-card-rodape"><span>Abrir página</span><i class="fa-solid fa-arrow-right"></i></div>
                    </a>
                <?php endforeach; ?>
            </div>
        </section>
    </main>
    <?php require __DIR__ . '/includes/rodape.php'; ?>
    <div id="mensagemStatus" class="toast"></div>
    <div id="hom-toast-container"></div>
    <script>const nivelAcesso = "<?= htmlspecialchars($nivel, ENT_QUOTES, 'UTF-8') ?>"; const nomeUsuario = "<?= htmlspecialchars($nome, ENT_QUOTES, 'UTF-8') ?>";</script>
    <script src="js/common.js"></script>
    <script src="js/apontamentos_dashboard.js"></script>
    <script src="js/config.js" defer></script>
</body>
</html>
