
<?php
require_once "php/verifica_login.php";

$nivel = $_SESSION['nivel_acesso'] ?? '';
$nome = $_SESSION['usuario_nome'] ?? '';

require_once "php/conexao.php";

/*
=========================================================
 DADOS DO DASHBOARD
=========================================================

 Inicialmente vazios.
 Posteriormente serão alimentados pelas consultas SQL.
*/

$seguranca = [

    'central' => [
        'ultimo_registro' => '--',
        'ultima_manutencao' => '--'
    ],

    'extintores' => [
        'ultimo_registro' => '--',
        'ultima_manutencao' => '--'
    ],

    'protecao' => [
        'ultima_inspecao' => '--',
        'itens_ruins' => '--'
    ]

];

// Indicadores gerais
$totalSistemas = 3;
$totalManutencoes = '--';
$totalPendencias = '--';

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

    <meta
        name="description"
        content="Gestão dos sistemas de segurança - HOM"
    >

    <link
        rel="stylesheet"
        href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css"
    >

    <link rel="stylesheet" href="css/main.css">
    <link rel="stylesheet" href="css/apontamentos.css">

    <link rel="icon" type="image/png" href="favicon.png">

    <title>HOM - Segurança</title>

</head>

<body>

    <!-- =====================================================
        HEADER
    ====================================================== -->

    <header>

        <div id="infoLinha">

            <span id="dataAtual">Carregando data...</span>

            <span id="clima" style="display: none;">
                Carregando clima...
            </span>

        </div>

        <div id="headerHOM"></div>

    </header>


    <!-- =====================================================
        MENU LATERAL
    ====================================================== -->

    <nav id="menuNav" class="menuNav"></nav>


    <!-- =====================================================
        CONTEÚDO PRINCIPAL
    ====================================================== -->

    <main>

        <section id="seguranca">


            <!-- =====================================================
                BREADCRUMB
            ====================================================== -->

            <div class="breadcrumb-hom"></div>


            <!-- =====================================================
                CABEÇALHO DA PÁGINA
            ====================================================== -->

            <div class="cabecalho-pagina">

                <div class="titulo-pagina">

                    <i class="fa-solid fa-shield-halved icone-slide"></i>

                    <div class="titulo-pagina-texto">

                        <h2>Segurança</h2>

                        <p>
                            Gestão e acompanhamento dos sistemas de
                            segurança e proteção das instalações.
                        </p>

                    </div>

                </div>

            </div>

            <div class="seguranca-grid">


                <!-- =================================================
                    CARD: CENTRAL DE INCÊNDIO
                ================================================== -->

                <a
                    href="seguranca_central.php"
                    class="seguranca-card seguranca-central"
                    aria-label="Acessar Central de incêndio"
                >

                    <div class="seguranca-card-topo">

                        <div class="seguranca-card-icone">

                            <i class="fa-solid fa-tower-broadcast"></i>

                        </div>

                        <span class="seguranca-card-seta">
                            <i class="fa-solid fa-arrow-up-right-from-square"></i>
                        </span>

                    </div>


                    <div class="seguranca-card-titulo">

                        <h3>Central de incêndio</h3>

                        <p>
                            Sensores, botoeiras e registros de ocorrências.
                        </p>

                    </div>


                    <div class="seguranca-card-detalhes">

                        <div class="seguranca-resumo" data-resumo="central-inspecao"></div>
                        <div class="seguranca-resumo" data-resumo="central-manutencao"></div>

                    </div>


                    <div class="seguranca-card-rodape">

                        <span>Inspeções e acompanhamento técnico</span>

                        <i class="fa-solid fa-arrow-right"></i>

                    </div>

                </a>


                <!-- =================================================
                    CARD: EXTINTORES
                ================================================== -->

                <a
                    href="seguranca_extintores.php"
                    class="seguranca-card seguranca-extintores"
                    aria-label="Acessar Extintores"
                >

                    <div class="seguranca-card-topo">

                        <div class="seguranca-card-icone">

                            <i class="fa-solid fa-fire-extinguisher"></i>

                        </div>

                        <span class="seguranca-card-seta">
                            <i class="fa-solid fa-arrow-up-right-from-square"></i>
                        </span>

                    </div>


                    <div class="seguranca-card-titulo">

                        <h3>Extintores</h3>

                        <p>
                            Inventário, identificação e manutenção
                            dos equipamentos.
                        </p>

                    </div>


                    <div class="seguranca-card-detalhes">

                        <div class="seguranca-resumo" data-resumo="extintores-inspecao"></div>
                        <div class="seguranca-resumo" data-resumo="extintores-manutencao"></div>

                    </div>


                    <div class="seguranca-card-rodape">

                        <span>Inventário e histórico de manutenção</span>

                        <i class="fa-solid fa-arrow-right"></i>

                    </div>

                </a>


                <!-- =================================================
                    CARD: PROTEÇÃO E EMERGÊNCIA
                ================================================== -->

                <a
                    href="seguranca_protecao.php"
                    class="seguranca-card seguranca-protecao"
                    aria-label="Acessar Proteção e emergência"
                >

                    <div class="seguranca-card-topo">

                        <div class="seguranca-card-icone">

                            <i class="fa-solid fa-shield-halved"></i>

                        </div>

                        <span class="seguranca-card-seta">
                            <i class="fa-solid fa-arrow-up-right-from-square"></i>
                        </span>

                    </div>


                    <div class="seguranca-card-titulo">

                        <h3>Proteção e emergência</h3>

                        <p>
                            Luzes, portas corta-fogo e colunas secas.
                        </p>

                    </div>


                    <div class="seguranca-card-detalhes">

                        <div class="seguranca-resumo" data-resumo="protecao-inspecao"></div>
                        <div class="seguranca-resumo" data-resumo="protecao-manutencao"></div>

                    </div>


                    <div class="seguranca-card-rodape">

                        <span>Inspeção dos equipamentos fixos</span>

                        <i class="fa-solid fa-arrow-right"></i>

                    </div>

                </a>


            </div>

        </section>

    </main>
    <?php require __DIR__ . '/includes/rodape.php'; ?>


    <!-- =====================================================
        TOAST
    ====================================================== -->

    <div id="mensagemStatus" class="toast"></div>

    <div id="hom-toast-container"></div>


    <!-- =====================================================
        SCRIPTS
    ====================================================== -->

    <script>

        const nivelAcesso = "<?= htmlspecialchars($nivel, ENT_QUOTES) ?>";

        const nomeUsuario = "<?= htmlspecialchars($nome, ENT_QUOTES) ?>";

    </script>

    <script src="js/common.js"></script>
    <script src="js/seguranca.js"></script>
    <script src="js/seguranca_dashboard.js"></script>
    <script src="js/config.js" defer></script>
</body>

</html>
