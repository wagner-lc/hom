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
    <meta name="description" content="Histórico de atividades do HOM.">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css">
    <link rel="stylesheet" href="css/main.css">
    <link rel="stylesheet" href="css/diario.css">
    <link rel="icon" type="image/png" href="favicon.png">
    <title>HOM - Diário de bordo</title>
</head>
<body class="pagina-diario">
    <header>
        <div id="infoLinha"><span id="dataAtual">Carregando data...</span><span id="clima" style="display:none">Carregando clima...</span></div>
        <div id="headerHOM"></div>
    </header>
    <nav id="menuNav" class="menuNav"></nav>
    <main>
        <section id="diarioHOM" aria-labelledby="tituloDiario">
            <div class="breadcrumb-hom"></div>
            <div class="diario-cabecalho-impressao" aria-hidden="true"><div class="cabecalho-topo"><div class="logo-hom"><img src="favicon.png" alt="Logo do HOM"></div><div class="identificacao"><h1>HOM</h1><h2>Diário de bordo</h2><p>HOM · Manutenção</p></div></div><div class="cabecalho-info"><span id="dataImpressaoDiario">Gerado em</span><span>Documento interno</span></div></div>
            <div class="cabecalho-pagina">
                <div class="titulo-pagina">
                    <i class="fa-solid fa-book-open icone-slide" aria-hidden="true"></i>
                    <div class="titulo-pagina-texto"><h2 id="tituloDiario">Diário de bordo</h2><p>Histórico das atividades registadas no HOM.</p></div>
                </div>
            </div>
            <div class="diario-resumo"><span class="diario-resumo-icone"><i class="fa-solid fa-clock-rotate-left" aria-hidden="true"></i></span><div><strong id="totalRegistrosDiario">—</strong><span>atividades registadas</span></div></div>
            <section class="diario-painel" aria-label="Atividades">
                <div class="barra-tabela">
                    <label class="busca-tabela"><i class="fa-solid fa-magnifying-glass" aria-hidden="true"></i><input type="search" id="buscaDiario" placeholder="Pesquisar no diário..." aria-label="Pesquisar no diário"></label>
                    <div class="acoes-tabela">
                        <button type="button" id="alternarFiltrosDiario" class="dt-button diario-acao-icone" title="Filtrar registros" aria-label="Filtrar registros"><i class="fa-solid fa-filter" aria-hidden="true"></i></button>
                        <button type="button" id="imprimirDiario" class="dt-button diario-acao-icone" title="Imprimir registros" aria-label="Imprimir registros"><svg class="diario-icone-impressao" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9V3h12v6M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5h-2M6 14h12v7H6z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg></button>
                        <button type="button" id="exportarDiario" class="dt-button diario-acao-icone" title="Exportar para Excel" aria-label="Exportar para Excel"><i class="fa-solid fa-file-excel" aria-hidden="true"></i></button>
                    </div>
                </div>
                <div id="filtrosDiario" class="diario-filtros" hidden>
                    <label>Feito por<select id="filtroUsuarioDiario"><option value="">Todos</option></select></label>
                    <label>Módulo<select id="filtroModuloDiario"><option value="">Todos</option></select></label>
                    <label>De<input type="date" id="filtroInicioDiario"></label>
                    <label>Até<input type="date" id="filtroFimDiario"></label>
                    <button type="button" id="limparFiltrosDiario" class="diario-botao diario-botao-secundario">Limpar filtros</button>
                </div>
                <div id="estadoDiario" class="diario-estado" role="status">Carregando atividades...</div>
                <div id="linhaTempoDiario" class="diario-linha-tempo" aria-live="polite"></div>
            </section>
        </section>
    </main>
    <?php require __DIR__ . '/includes/rodape.php'; ?>
    <div id="mensagemStatus" class="toast"></div><div id="hom-toast-container"></div>
    <script>const nivelAcesso = <?= json_encode($nivel, JSON_HEX_TAG | JSON_HEX_APOS | JSON_HEX_AMP | JSON_HEX_QUOT) ?>; const nomeUsuario = <?= json_encode($nome, JSON_HEX_TAG | JSON_HEX_APOS | JSON_HEX_AMP | JSON_HEX_QUOT) ?>;</script>
    <script src="js/common.js"></script>
    <script src="js/diario.js"></script>
    <script src="js/config.js" defer></script>
</body>
</html>
