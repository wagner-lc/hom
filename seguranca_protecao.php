<?php
require_once 'php/verifica_login.php';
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
    <meta name="description" content="Inspeções dos equipamentos de proteção e emergência - HOM">
    <link rel="icon" type="image/png" href="favicon.png">
    <link rel="stylesheet" href="css/main.css">
    <link rel="stylesheet" href="css/apontamentos.css">
    <link rel="stylesheet" href="https://cdn.datatables.net/3.1.3/css/dataTables.dataTables.css">
    <link rel="stylesheet" href="https://cdn.datatables.net/buttons/4.1.2/css/buttons.dataTables.min.css">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css">
    <title>HOM - Proteção e emergência</title>
</head>
<body>
<header><div id="infoLinha"><span id="dataAtual">Carregando data...</span><span id="clima" style="display:none"></span></div><div id="headerHOM"></div></header>
<nav id="menuNav" class="menuNav"></nav>
<main>
    <section id="segurancaProtecao">
        <div class="breadcrumb-hom"></div>
        <div class="cabecalho-pagina">
            <div class="titulo-pagina">
                <i class="fa-solid fa-shield-halved icone-slide"></i>
                <div class="titulo-pagina-texto"><h2>Proteção e emergência</h2><p>Históricos de inspeção e manutenção dos equipamentos.</p></div>
            </div>
            <div class="barra-acoes barra-acoes-protecao"><?php if ($nivel === 'admin'): ?><button type="button" class="btn-novo" id="btnNovo" hidden><span>＋</span> Novo</button><?php endif; ?></div>
        </div>
        <div id="seletorProtecaoEmergencia"></div>
        <section id="paginaInspecoesProtecao" hidden><div id="conteudoInspecoesProtecao"></div></section>
        <section id="paginaManutencoesProtecao" hidden><div id="conteudoManutencoesProtecao"></div></section>
    </section>
</main>
    <?php require __DIR__ . '/includes/rodape.php'; ?>
<div id="mensagemStatus" class="toast"></div><div id="hom-toast-container"></div>
<script>const nivelAcesso = <?= json_encode($nivel) ?>; const nomeUsuario = <?= json_encode($nome) ?>;</script>
<script src="js/common.js"></script>
<script src="https://cdn.datatables.net/3.1.3/js/dataTables.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js"></script>
<script src="https://cdn.datatables.net/buttons/4.1.2/js/dataTables.buttons.min.js"></script>
<script src="https://cdn.datatables.net/buttons/4.1.2/js/buttons.html5.min.js"></script>
<script src="https://cdn.datatables.net/buttons/4.1.2/js/buttons.print.min.js"></script>
<script src="js/seguranca_protecao_itens.js"></script>
<script src="js/seguranca_protecao.js"></script>
<script src="js/config.js" defer></script>
</body>
</html>
