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
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
    <meta name="description" content="Leitura de gás - Gatman"/>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css">
    <link rel="stylesheet" href="css/main.css">  
    <link rel="stylesheet" href="css/apontamentos.css">
    <link rel="icon" type="image/gif" href="favicon.gif">
    <link rel="stylesheet" href="https://cdn.datatables.net/3.1.3/css/dataTables.dataTables.css">
    <link rel="stylesheet" href="https://cdn.datatables.net/buttons/4.1.2/css/buttons.dataTables.min.css">
    <title>GatMan - Leitura de gás</title>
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
                    <i class="fa-solid fa-fire-flame-simple"></i>

                    <div class="titulo-pagina-texto">
                        <h2>Leitura de Gás</h2>
                        <p>Histórico das leituras de gás registradas no GatMan.</p>
                    </div>
                </div>



                <!-- BARRA DE AÇÕES -->

                <div class="barra-acoes">

                    <?php if ($nivel === 'admin'): ?>

                        <button
                            type="button"
                            class="btn-novo"
                            title="Nova leitura de gás"
                            onclick="abrirModalGas()"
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

                <div id="historicoGas"></div>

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

    <script>
    const nivelAcesso = "<?php echo $_SESSION['nivel_acesso'] ?? ''; ?>";
    const nomeUsuario = "<?php echo htmlspecialchars($_SESSION['usuario_nome'] ?? '', ENT_QUOTES); ?>";
    </script>
    <script src="js/common.js" defer></script>
    <script src="js/gas.js" defer></script>
    <script src="js/config.js" defer></script>
    <div id="mensagemStatus" class="toast"></div>
    <div id="gatman-toast-container"><!-- Popup de Novidades GatMan -->
    <script>
        document.addEventListener("DOMContentLoaded", () => {
            criarBotaoFiltrosGlobal();
            // Adiciona botão de imprimir
            inserirBotaoNaTopBar({
            icone: "/imagens/upload/print.png",
            titulo: "Imprimir tabela",
            callback: imprimirTabelaVisivel,
            posicao: "fim"
            });
        });
    </script>
    <script src="https://cdn.datatables.net/3.1.3/js/dataTables.js"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js"></script>

    <script src="https://cdn.datatables.net/buttons/4.1.2/js/dataTables.buttons.min.js"></script>

    <script src="https://cdn.datatables.net/buttons/4.1.2/js/buttons.html5.min.js"></script>

    <script src="https://cdn.datatables.net/buttons/4.1.2/js/buttons.print.min.js"></script>
    </body>
</html>
