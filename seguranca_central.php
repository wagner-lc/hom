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
    <link rel="icon" type="image/png" href="favicon.png">

    <title>HOM - Central de incêndio</title>

    <link rel="stylesheet" href="css/main.css">
    <link rel="stylesheet" href="css/apontamentos.css">
    <link rel="stylesheet" href="https://cdn.datatables.net/3.1.3/css/dataTables.dataTables.css">
    <link rel="stylesheet" href="https://cdn.datatables.net/buttons/4.1.2/css/buttons.dataTables.min.css">

    <link rel="stylesheet"
        href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css">

</head>

<body>

<header>

    <div id="infoLinha">
        <span id="dataAtual">Carregando data...</span>
        <span id="clima" style="display:none;"></span>
    </div>

    <div id="headerHOM"></div>

</header>

<nav id="menuNav" class="menuNav"></nav>

<main>

    <section id="segurancaCentral">

        <!-- BREADCRUMB -->
        <div class="breadcrumb-hom"></div>


        <!-- CABEÇALHO -->

        <div class="cabecalho-pagina">

            <div class="titulo-pagina">

                <i class="fa-solid fa-tower-broadcast icone-slide"></i>

                <div class="titulo-pagina-texto">
                    <h2>Central de incêndio</h2>
                    <p>Inspeções, ocorrências e manutenções do sistema.</p>
                </div>

            </div>

            <div class="barra-acoes">

                <?php if ($nivel === 'admin'): ?>

                    <button
                        type="button"
                        class="btn-novo"
                        id="btnNovo"
                    >
                        <span>＋</span>
                        Novo
                    </button>

                <?php endif; ?>

            </div>

        </div>


        <!-- =====================================================
            SELETOR PRINCIPAL
        ====================================================== -->

        <div id="seletorCentral"></div>


        <!-- =====================================================
            PÁGINA: INSPEÇÕES
        ====================================================== -->

        <section id="paginaInspecoes">

            <div id="historicoSensores">

                <!-- SELETOR DE EQUIPAMENTOS / LOCAIS -->
                <div id="seletorSensores"></div>

                <!-- TÍTULO DINÂMICO -->
                <div class="historico-filtro-header"></div>

                <!-- CONTEÚDO DINÂMICO -->
                <div id="conteudoHistoricoSensores"></div>

            </div>

        </section>


        <!-- =====================================================
            PÁGINA: CENTRAL
        ====================================================== -->

        <section id="paginaCentral" hidden>

            <div id="historicoCentral">

                <div class="historico-central-header"></div>

                <div id="conteudoHistoricoCentral"></div>

            </div>

        </section>


        <!-- =====================================================
            PÁGINA: BOTOEIRAS
        ====================================================== -->

        <section id="paginaBotoeiras" hidden>

            <div id="historicoBotoeiras">

                <div id="seletorBotoeiras"></div>

                <div class="historico-filtro-header"></div>

                <div id="conteudoHistoricoBotoeiras"></div>

            </div>

        </section>


        <!-- =====================================================
            PÁGINA: MANUTENÇÕES
        ====================================================== -->

        <section id="paginaManutencoes" hidden>

            <div id="historicoManutencoes">

                <div class="historico-manutencoes-header"></div>

                <div id="conteudoHistoricoManutencoes"></div>

            </div>

        </section>


    </section>

</main>
    <?php require __DIR__ . '/includes/rodape.php'; ?>

<div id="barraContextualManutencoesCentral" class="barra-contextual">
    <div class="barra-contextual-info"><span id="contadorSelecionadosManutencoesCentral">0 selecionados</span></div>
    <div class="barra-contextual-acoes">
        <?php if ($nivel === 'admin'): ?>
            <button type="button" id="btnExcluirSelecionadosManutencoesCentral" class="btn-contextual btn-contextual-excluir" title="Excluir selecionados">🗑 Excluir</button>
        <?php endif; ?>
        <button type="button" id="btnFecharContextualManutencoesCentral" class="btn-contextual-fechar" title="Cancelar seleção">×</button>
    </div>
</div>

<div id="barraContextualAlarmesCentral" class="barra-contextual">
    <div class="barra-contextual-info"><span id="contadorSelecionadosAlarmesCentral">0 selecionados</span></div>
    <div class="barra-contextual-acoes">
        <?php if ($nivel === 'admin'): ?>
            <button type="button" id="btnExcluirSelecionadosAlarmesCentral" class="btn-contextual btn-contextual-excluir" title="Excluir selecionados">🗑 Excluir</button>
        <?php endif; ?>
        <button type="button" id="btnFecharContextualAlarmesCentral" class="btn-contextual-fechar" title="Cancelar seleção">×</button>
    </div>
</div>


<div id="mensagemStatus" class="toast"></div>
<div id="hom-toast-container"></div>


<script>
    const nivelAcesso = <?= json_encode($nivel) ?>;
    const nomeUsuario = <?= json_encode($nome) ?>;
</script>

<script src="js/common.js"></script>
<script src="https://cdn.datatables.net/3.1.3/js/dataTables.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js"></script>
<script src="https://cdn.datatables.net/buttons/4.1.2/js/dataTables.buttons.min.js"></script>
<script src="https://cdn.datatables.net/buttons/4.1.2/js/buttons.html5.min.js"></script>
<script src="https://cdn.datatables.net/buttons/4.1.2/js/buttons.print.min.js"></script>
<script src="js/seguranca_central.js"></script>
<script src="js/config.js" defer></script>
</body>
</html>
