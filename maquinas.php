<?php
require_once "php/verifica_login.php"; 
//session_start();
$nivel = $_SESSION['nivel_acesso'] ?? '';
$nome = $_SESSION['usuario_nome'] ?? '';
require_once "php/conexao.php";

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
    <meta name="description" content="Inspeção de máquinas - HOM">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css">    
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/photoswipe@5.4.4/dist/photoswipe.css">
    <link rel="stylesheet" href="css/main.css">  
    <link rel="stylesheet" href="css/apontamentos.css">
    <link rel="icon" type="image/png" href="favicon.png">
    <link rel="stylesheet" href="https://cdn.datatables.net/3.1.3/css/dataTables.dataTables.css">
    <link rel="stylesheet" href="https://cdn.datatables.net/buttons/4.1.2/css/buttons.dataTables.min.css">
    <title>HOM - Inspeção de máquinas</title>
</head>
<body>
    <header>
        <div id="infoLinha">
            <span id="dataAtual">Carregando data...</span>
            <span id="clima" style="display: none;">Carregando clima...</span>
        </div>
        <div id="headerHOM"></div>
    </header>
    <nav id="menuNav" class="menuNav"></nav>
    <main>

        <section id="apontamentos">

            <!-- =====================================================
                BREADCRUMB
            ====================================================== -->

            <div class="breadcrumb-hom"></div>


            <!-- =====================================================
                CABEÇALHO DA PÁGINA
            ====================================================== -->

            <div class="cabecalho-pagina">

                <!-- TÍTULO -->

                <div class="titulo-pagina">

                    <i class="fa-solid fa-gears"></i>

                    <div class="titulo-pagina-texto">
                        <h2>Inspeção de máquinas</h2>
                        <p>Histórico das inspeções e manutenções preventivas e corretivas registradas no HOM.</p>
                    </div>

                </div>


                <!-- BARRA DE AÇÕES -->

                <div class="barra-acoes">

                    <?php if ($nivel === 'admin'): ?>

                        <button
                            type="button"
                            class="btn-novo"
                            title="Inspeção de máquinas"
                            onclick="abrirModalMaquinas()"
                        >
                            <span>＋</span>
                            Novo
                        </button>

                    <?php endif; ?>

                </div>

            </div>


            <!-- =====================================================
                CONTEÚDO
            ====================================================== -->
            <div id="historico">

                <!-- SELETOR DE MÁQUINAS -->
                <div id="seletorMaquinas"></div>


                <!-- TÍTULO -->
                <div class="historico-maquina-header">
                    <h3 id="tituloMaquinaHistorico"></h3>
                </div>


                <!-- CONTEÚDO DINÂMICO DA TABELA -->
                <div id="conteudoHistoricoMaquinas"></div>

            </div>

        </section>


        <!-- =========================================================
            BARRA CONTEXTUAL
        ========================================================= -->

        <div id="barraContextual" class="barra-contextual">

            <div class="barra-contextual-info">

                <span id="contadorSelecionados">
                    0 selecionados
                </span>

            </div>

            <div class="barra-contextual-acoes">

                <?php if ($nivel === 'admin'): ?>

                    <button
                        type="button"
                        id="btnExcluirSelecionados"
                        class="btn-contextual btn-contextual-excluir"
                        title="Excluir selecionados"
                    >
                        🗑 Excluir
                    </button>

                <?php endif; ?>

                <button
                    type="button"
                    id="btnFecharContextual"
                    class="btn-contextual-fechar"
                    title="Cancelar seleção"
                >
                    ×
                </button>

            </div>

        </div>

    </main>
    <?php require __DIR__ . '/includes/rodape.php'; ?>

    <div id="mensagemStatus" class="toast"></div>
    <div id="hom-toast-container">

    <!-- Scripts -->
    <script>
        const nivelAcesso = "<?php echo $_SESSION['nivel_acesso'] ?? ''; ?>";
        const nomeUsuario = "<?php echo htmlspecialchars($_SESSION['usuario_nome'] ?? '', ENT_QUOTES); ?>";
    </script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js"></script>
    <script src="js/common.js"></script>
    <script src="js/maquinas.js"></script>  
    <script src="js/config.js" defer></script>
    <script>ativarOtimizacaoDeImagens({maxDim: 800, quality: 0.7, forceJpeg: true, onlyIfBiggerThanKB: 150});</script>    
 
    <script src="https://cdn.datatables.net/3.1.3/js/dataTables.js"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js"></script>

    <script src="https://cdn.datatables.net/buttons/4.1.2/js/dataTables.buttons.min.js"></script>

    <script src="https://cdn.datatables.net/buttons/4.1.2/js/buttons.html5.min.js"></script>

    <script src="https://cdn.datatables.net/buttons/4.1.2/js/buttons.print.min.js"></script>
</body>
</html>
