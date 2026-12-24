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
    <meta name="description" content="Inspeção de filtros HVAC - HOM">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css">    
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/photoswipe@5.4.4/dist/photoswipe.css">
    <link rel="stylesheet" href="css/main.css">  
    <link rel="stylesheet" href="css/apontamentos.css">
    <link rel="icon" type="image/png" href="favicon.png">
    <link rel="stylesheet" href="https://cdn.datatables.net/3.1.3/css/dataTables.dataTables.css">
    <link rel="stylesheet" href="https://cdn.datatables.net/buttons/4.1.2/css/buttons.dataTables.min.css">
    <title>HOM - Inspeção de filtros HVAC</title>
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

                    <i class="fa-solid fa-wind icone-slide"></i>

                    <div class="titulo-pagina-texto">
                        <h2>Inspeção de filtros HVAC</h2>
                        <p>Histórico das inspeções e manutenções preventivas e corretivas registradas no HOM.</p>
                    </div>

                </div>
                
                <!-- BARRA DE AÇÕES -->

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

            <div id="seletorHVAC"></div>

            <!-- =====================================================
                CONTEÚDO
            ====================================================== -->
            <section id="paginaInspecoes">
                <div id="historico">

                    <!-- SELETOR DE MÁQUINAS -->
                    <div id="seletorFiltros"></div>


                    <!-- TÍTULO -->
                    <div class="historico-filtro-header"></div>


                    <!-- CONTEÚDO DINÂMICO DA TABELA -->
                    <div id="conteudoHistoricoFiltros"></div>

                </div>
            </section>
        </section>

        <!-- =====================================================
            PÁGINA: MANUTENÇÕES
        ====================================================== -->
        <section id="paginaManutencoes" hidden>

            <div id="historicoManutencoes">

                <!-- TÍTULO -->
                <div class="historico-manutencoes-header"></div>

                <!-- CONTEÚDO DINÂMICO DA TABELA -->
                <div id="conteudoHistoricoManutencoes"></div>

            </div>

        </section>

        <!-- =====================================================
            PÁGINA: FILTROS
        ====================================================== -->
        <section id="paginaFiltros" hidden>

                <div class="card-conteudo">
                    <div class="barra-tabela">
                        <div class="busca-tabela">
                            <i class="fa-solid fa-magnifying-glass"></i>
                            <input type="search" id="buscaTiposFiltrosHVAC" placeholder="Pesquisar..." aria-label="Pesquisar tipos de filtros">
                        </div>
                        <div class="acoes-tabela" id="acoesTiposFiltrosHVAC"></div>
                    </div>

                    <p class="hvac-filtros-instrucao">Clique duas vezes no tipo de filtro para editar. As colunas DND e OK ficam em branco para preenchimento manual após a impressão.</p>
                    <div class="tabela-container">
                <table id="tabelaTiposFiltrosHVAC" class="tabela-hom" data-titulo="Tipos de filtro HVAC">
                    <thead>
                        <tr>
                            <th>Local</th>
                            <th>Tipo de filtro</th>
                            <th>DND</th>
                            <th>OK</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr><td>101</td><td>Retícula</td></tr>
                        <tr><td>102</td><td>300x</td></tr>
                        <tr><td>103</td><td>600x Especial</td></tr>
                        <tr><td>104</td><td>300x</td></tr>
                        <tr><td>105</td><td>600x Especial</td></tr>
                        <tr><td>201</td><td>Retícula</td></tr>
                        <tr><td>202</td><td>300x</td></tr>
                        <tr><td>203</td><td>300x</td></tr>
                        <tr><td>204</td><td>300x</td></tr>
                        <tr><td>205</td><td>300x</td></tr>
                        <tr><td>206</td><td>300x</td></tr>
                        <tr><td>207</td><td>Retícula</td></tr>
                        <tr><td>208</td><td>600x</td></tr>
                        <tr><td>209</td><td>Retícula</td></tr>
                        <tr><td>210</td><td>235x235</td></tr>
                        <tr><td>211</td><td>300x</td></tr>
                        <tr><td>212</td><td>600x</td></tr>
                        <tr><td>301</td><td>Retícula</td></tr>
                        <tr><td>302</td><td>300x</td></tr>
                        <tr><td>303</td><td>300x</td></tr>
                        <tr><td>304</td><td>300x</td></tr>
                        <tr><td>305</td><td>300x</td></tr>
                        <tr><td>306</td><td>300x</td></tr>
                        <tr><td>307</td><td>Retícula</td></tr>
                        <tr><td>308</td><td>600x</td></tr>
                        <tr><td>309</td><td>Retícula</td></tr>
                        <tr><td>310</td><td>Quadrado 240x240</td></tr>
                        <tr><td>311</td><td>300x</td></tr>
                        <tr><td>312</td><td>600x</td></tr>
                        <tr><td>401</td><td>Preto</td></tr>
                        <tr><td>402</td><td>300x</td></tr>
                        <tr><td>403</td><td>Quadrado 240x240</td></tr>
                        <tr><td>404</td><td>300x</td></tr>
                        <tr><td>405</td><td>250x</td></tr>
                        <tr><td>406</td><td>300x</td></tr>
                        <tr><td>407</td><td>Retícula</td></tr>
                        <tr><td>408</td><td>600x</td></tr>
                        <tr><td>409</td><td>Retícula</td></tr>
                        <tr><td>410</td><td>300x</td></tr>
                        <tr><td>411</td><td>300x</td></tr>
                        <tr><td>412</td><td>600x</td></tr>
                        <tr><td>501</td><td>Retícula</td></tr>
                        <tr><td>502</td><td>300x</td></tr>
                        <tr><td>503</td><td>300x</td></tr>
                        <tr><td>504</td><td>300x</td></tr>
                        <tr><td>505</td><td>300x</td></tr>
                        <tr><td>506</td><td>300x</td></tr>
                        <tr><td>507</td><td>Retícula</td></tr>
                        <tr><td>508</td><td>600x</td></tr>
                        <tr><td>509</td><td>Retícula</td></tr>
                        <tr><td>510</td><td>300x</td></tr>
                        <tr><td>511</td><td>300x</td></tr>
                        <tr><td>512</td><td>600x</td></tr>
                        <tr><td>601</td><td>Preto</td></tr>
                        <tr><td>602</td><td>Preto</td></tr>
                        <tr><td>603</td><td>Preto</td></tr>
                        <tr><td>604</td><td>Preto</td></tr>
                        <tr><td>605</td><td>300x</td></tr>
                        <tr><td>606</td><td>Preto</td></tr>
                        <tr><td>607</td><td>Preto</td></tr>
                        <tr><td>608</td><td>Preto</td></tr>
                        <tr><td><b>Edifício 2<b></b></b></td>
                        </tr><tr><td>113</td><td>Retícula</td></tr>
                        <tr><td>114</td><td>Retícula</td></tr>
                        <tr><td>115</td><td>Preto</td></tr>
                        <tr><td>116</td><td>Preto</td></tr>
                        <tr><td>117</td><td>Retícula</td></tr>
                        <tr><td>213</td><td>Preto</td></tr>
                        <tr><td>214</td><td>Retícula</td></tr>
                        <tr><td>215</td><td>Preto</td></tr>
                        <tr><td>216</td><td>Retícula</td></tr>
                        <tr><td>217</td><td>Retícula</td></tr>
                        <tr><td>LAREIRA</td><td>19.5x19.5</td></tr>
                        <tr><td>SNACKs</td><td>Lavável</td></tr>
                        <tr><td>SALA de PA</td><td></td></tr>
                        <tr><td>Sala 1</td><td></td></tr>
                        <tr><td>Sala 2</td><td>Lavável</td></tr>
                        <tr><td>COPA 1</td><td>Lavável</td></tr>
                        <tr><td>COPA 2</td><td>Lavável</td></tr>
                        <tr><td>RECECAO</td><td></td></tr>
                        <tr><td>Server 1</td><td>Lavável</td></tr>
                        <tr><td>Server 2</td><td>Lavável</td></tr>
                        <tr><td>Recepção 1</td><td></td></tr>
                        <tr><td>Recepção 2</td><td></td></tr>
                        <tr><td>ÁREA TÉCNICA</td><td></td></tr>
                    </tbody>
                </table>
                    </div>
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
    <script src="js/filtros_hvac.js"></script>  
    <script src="js/config.js" defer></script>
    <script>ativarOtimizacaoDeImagens({maxDim: 800, quality: 0.7, forceJpeg: true, onlyIfBiggerThanKB: 150});</script>    
 
    <script src="https://cdn.datatables.net/3.1.3/js/dataTables.js"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js"></script>

    <script src="https://cdn.datatables.net/buttons/4.1.2/js/dataTables.buttons.min.js"></script>

    <script src="https://cdn.datatables.net/buttons/4.1.2/js/buttons.html5.min.js"></script>

    <script src="https://cdn.datatables.net/buttons/4.1.2/js/buttons.print.min.js"></script>
</body>
</html>
                    
