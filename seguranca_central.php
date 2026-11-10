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

    <title>GatMan - Central de incêndio</title>

    <link rel="stylesheet" href="css/main.css">
    <link rel="stylesheet" href="css/apontamentos.css">

    <link rel="stylesheet"
        href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css">

</head>

<body>

<header>

    <div id="infoLinha">
        <span id="dataAtual">Carregando data...</span>
        <span id="clima" style="display:none;"></span>
    </div>

    <div id="headerGat"></div>

</header>

<nav id="menuNav" class="menuNav"></nav>

<main>

    <section id="segurancaCentral">

        <!-- BREADCRUMB -->
        <div class="breadcrumb-gatman"></div>


        <!-- CABEÇALHO -->

        <div class="cabecalho-pagina">

            <div class="titulo-pagina">

                <i class="fa-solid fa-fire-flame-curved icone-slide"></i>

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


<div id="mensagemStatus" class="toast"></div>
<div id="gatman-toast-container"></div>


<script>
    const nivelAcesso = <?= json_encode($nivel) ?>;
    const nomeUsuario = <?= json_encode($nome) ?>;
</script>

<script src="js/common.js"></script>
<script src="js/config.js" defer></script>

<script>


document.addEventListener("DOMContentLoaded", () => {

    seletorGatman.iniciar({

        container: "#seletorCentral",

        selecionado: "sensores",

        opcoes: [

            {
                id: "sensores",
                label: "Sensores",
                icone: "fa-solid fa-satellite-dish",
                alvo: "#paginaInspecoes"
            },

            {
                id: "central",
                label: "Central",
                icone: "fa-solid fa-tower-broadcast",
                alvo: "#paginaCentral"
            },

            {
                id: "botoeiras",
                label: "Botoeiras",
                icone: "fa-solid fa-hand-pointer",
                alvo: "#paginaBotoeiras"
            },

            {
                id: "manutencoes",
                label: "Manutenções",
                icone: "fa-solid fa-screwdriver-wrench",
                alvo: "#paginaManutencoes"
            }

        ],

        aoSelecionar(id) {

            switch (id) {

                case "sensores":
                    carregarHistoricoSensores();
                    break;

                case "central":
                    carregarHistoricoCentral();
                    break;

                case "botoeiras":
                    carregarHistoricoBotoeiras();
                    break;

                case "manutencoes":
                    carregarHistoricoManutencoes();
                    break;

            }

        }

    });

});


</script>

</body>
</html>