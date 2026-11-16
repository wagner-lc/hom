<?php
require_once 'php/verifica_login.php';
$nivel = $_SESSION['nivel_acesso'] ?? '';
$nome = $_SESSION['usuario_nome'] ?? '';
?>
<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="Histórico de atividades do GatMan.">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css">
    <link rel="stylesheet" href="css/main.css">
    <link rel="stylesheet" href="css/diario.css">
    <link rel="icon" type="image/gif" href="favicon.gif">
    <title>GatMan - Diário de bordo</title>
</head>
<body class="pagina-diario">
    <header>
        <div id="infoLinha"><span id="dataAtual">Carregando data...</span><span id="clima" style="display:none">Carregando clima...</span></div>
        <div id="headerGat"></div>
    </header>
    <nav id="menuNav" class="menuNav"></nav>
    <main>
        <section id="diarioGatman" aria-labelledby="tituloDiario">
            <div class="breadcrumb-gatman"></div>
            <div class="cabecalho-pagina">
                <div class="titulo-pagina">
                    <i class="fa-solid fa-book-open icone-slide" aria-hidden="true"></i>
                    <div class="titulo-pagina-texto"><h2 id="tituloDiario">Diário de bordo</h2><p>Histórico das atividades registadas no GatMan.</p></div>
                </div>
            </div>
            <div class="diario-resumo"><span class="diario-resumo-icone"><i class="fa-solid fa-clock-rotate-left" aria-hidden="true"></i></span><div><strong id="totalRegistrosDiario">—</strong><span>atividades registadas</span></div></div>
            <section class="diario-painel" aria-label="Atividades">
                <div class="barra-tabela">
                    <label class="busca-tabela"><i class="fa-solid fa-magnifying-glass" aria-hidden="true"></i><input type="search" id="buscaDiario" placeholder="Pesquisar no diário..." aria-label="Pesquisar no diário"></label>
                    <div class="acoes-tabela">
                        <button type="button" id="alternarFiltrosDiario" class="dt-button diario-acao-icone" title="Filtrar registros" aria-label="Filtrar registros"><span class="icone-botao"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M7 12h10m-7 5h4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></span></button>
                        <button type="button" id="imprimirDiario" class="dt-button diario-acao-icone" title="Imprimir registros" aria-label="Imprimir registros"><span class="icone-botao"><i class="fa-solid fa-print" aria-hidden="true"></i></span></button>
                        <button type="button" id="exportarDiario" class="dt-button diario-acao-icone" title="Exportar para Excel" aria-label="Exportar para Excel"><span class="icone-botao"><i class="fa-solid fa-file-excel" aria-hidden="true"></i></span></button>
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
    <div id="mensagemStatus" class="toast"></div><div id="gatman-toast-container"></div>
    <script>const nivelAcesso = <?= json_encode($nivel, JSON_HEX_TAG | JSON_HEX_APOS | JSON_HEX_AMP | JSON_HEX_QUOT) ?>; const nomeUsuario = <?= json_encode($nome, JSON_HEX_TAG | JSON_HEX_APOS | JSON_HEX_AMP | JSON_HEX_QUOT) ?>;</script>
    <script src="js/common.js"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js"></script>
    <script src="js/diario.js"></script>
    <script src="js/config.js" defer></script>
</body>
</html>
