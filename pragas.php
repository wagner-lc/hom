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
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="Controle de pragas - GatMan">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css">    
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/photoswipe@5.4.4/dist/photoswipe.css">
    <link rel="stylesheet" href="css/main.css">  
    <link rel="stylesheet" href="css/apontamentos.css">
    <link rel="icon" type="image/gif" href="favicon.gif">
    <title>GatMan - Controle de pragas</title>
</head>
<body>
    <header>
        <div id="infoLinha">
            <span id="dataAtual">Carregando data...</span>
            <span id="clima" style="display: none;">Carregando clima...</span>
        </div>
        <div id="headerGat"></div>
    </header>
    <nav id="menuNav" class="menuNav"></nav>
    <main>

        <section id="apontamentos">

            <!-- =====================================================
                BREADCRUMB
            ====================================================== -->

            <div class="breadcrumb-gatman"></div>


            <!-- =====================================================
                CABEÇALHO DA PÁGINA
            ====================================================== -->

            <div class="cabecalho-pagina">

                <!-- TÍTULO -->

                <div class="titulo-pagina">

                    <i class="fa-solid fa-bug"></i>

                    <div class="titulo-pagina-texto">
                        <h2>Controle de pragas</h2>
                        <p>Histórico das inspeções preventivas e corretivas registradas no GatMan.</p>
                    </div>

                </div>


                <!-- BARRA DE AÇÕES -->

                <div class="barra-acoes">

                    <?php if ($nivel === 'admin'): ?>

                        <button
                            type="button"
                            class="btn-novo"
                            title="Controle de pragas"
                            onclick="abrirModalPragas()"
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

                <div id="historico"></div>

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

        <!-- Galeria global do GatMan -->
        <div id="modalGaleria" class="galeria-gatman" onclick="fecharImagem(event)">
            <div class="galeria-conteudo">

                <button
                    type="button"
                    class="galeria-fechar"
                    onclick="fecharImagem()"
                    aria-label="Fechar galeria"
                >&times;</button>

                <button
                    type="button"
                    id="btnAnterior"
                    class="galeria-seta galeria-anterior"
                    onclick="trocarImagem(-1)"
                    aria-label="Imagem anterior"
                >&#10094;</button>

                <img
                    id="imagemGaleria"
                    class="galeria-imagem-principal"
                    src=""
                    alt="Foto da manutenção"
                >

                <button
                    type="button"
                    id="btnProximo"
                    class="galeria-seta galeria-proximo"
                    onclick="trocarImagem(1)"
                    aria-label="Próxima imagem"
                >&#10095;</button>

                <div id="miniaturasGaleria" class="galeria-miniaturas"></div>

            </div>
        </div>

    </main>

    <div id="mensagemStatus" class="toast"></div>
    <div id="gatman-toast-container">Popup de Novidades GatMan

    <!-- Scripts -->
    <script>
        const nivelAcesso = "<?php echo $_SESSION['nivel_acesso'] ?? ''; ?>";
        const nomeUsuario = "<?php echo htmlspecialchars($_SESSION['usuario_nome'] ?? '', ENT_QUOTES); ?>";
    </script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js"></script>
    <script src="js/common.js"></script>
    <script src="js/pragas.js"></script>  
    <script src="js/config.js" defer></script>
	<!--Comentar linha abaixo 
    <script src="https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit"></script>-->
    <!--<script src="js/config.js"></script>-->
    <script>ativarOtimizacaoDeImagens({maxDim: 800, quality: 0.7, forceJpeg: true, onlyIfBiggerThanKB: 150});</script>    
 
    <script src="https://cdn.datatables.net/3.1.3/js/dataTables.js"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js"></script>

    <script src="https://cdn.datatables.net/buttons/4.1.2/js/dataTables.buttons.min.js"></script>

    <script src="https://cdn.datatables.net/buttons/4.1.2/js/buttons.html5.min.js"></script>

    <script src="https://cdn.datatables.net/buttons/4.1.2/js/buttons.print.min.js"></script>
                
</body>
</html>