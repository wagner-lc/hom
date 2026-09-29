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

                    <h2>
                        Leitura de Gás
                    </h2>

                    <p>
                        Histórico das leituras de gás registradas no GatMan.
                    </p>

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
                BUSCA / FILTROS
            ====================================================== -->

            <div class="toolbar">

                <div class="busca">

                    <span class="icone-busca">
                        🔍
                    </span>

                    <input
                        type="text"
                        id="campoBuscaGas"
                        placeholder="Buscar..."
                    >

                </div>


                <button
                    type="button"
                    class="btn-filtro"
                    id="btnFiltrosGas"
                >
                    ☷ Filtros
                </button>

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

        <div
            class="barra-contextual"
            id="barraContextual"
        >

            <div class="barra-contextual-info">

                <span id="contadorSelecionados">
                    0 selecionados
                </span>

            </div>


            <div class="barra-contextual-acoes">

                <button
                    type="button"
                    class="btn-contextual"
                    id="btnEditarSelecionados"
                >
                    ✎ Editar
                </button>


                <button
                    type="button"
                    class="btn-contextual"
                    id="btnExportarSelecionados"
                >
                    ↗ Exportar
                </button>


                <button
                    type="button"
                    class="btn-contextual btn-contextual-excluir"
                    id="btnExcluirSelecionados"
                >
                    🗑 Excluir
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
    </body>
</html>
