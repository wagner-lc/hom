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
    <meta name="description" content="Inspeção de filtros HVAC - GatMan">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css">    
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/photoswipe@5.4.4/dist/photoswipe.css">
    <link rel="stylesheet" href="css/main.css">  
    <link rel="stylesheet" href="css/apontamentos.css">
    <link rel="icon" type="image/gif" href="favicon.gif">
    <link rel="stylesheet" href="https://cdn.datatables.net/3.1.3/css/dataTables.dataTables.css">
    <link rel="stylesheet" href="https://cdn.datatables.net/buttons/4.1.2/css/buttons.dataTables.min.css">
    <title>GatMan - Inspeção de filtros HVAC</title>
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

                    <i class="fa-solid fa-wind"></i>

                    <div class="titulo-pagina-texto">
                        <h2>Inspeção de filtros HVAC</h2>
                        <p>Histórico das inspeções e manutenções preventivas e corretivas registradas no GatMan.</p>
                    </div>

                </div>


                <!-- BARRA DE AÇÕES -->

                <div class="barra-acoes">

                    <?php if ($nivel === 'admin'): ?>

                        <button
                            type="button"
                            class="btn-novo"
                            title="Inspeção de máquinas"
                            onclick="abrirModalFiltros()"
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
                <div id="seletorFiltros"></div>


                <!-- TÍTULO -->
                <div class="historico-filtro-header"></div>


                <!-- CONTEÚDO DINÂMICO DA TABELA -->
                <div id="conteudoHistoricoFiltros"></div>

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

    <div id="mensagemStatus" class="toast"></div>
    <div id="gatman-toast-container">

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

<?php
require_once "php/verifica_login.php"; 
//require_once "php/verifica_admin.php";
session_start();
$nivel = $_SESSION['nivel_acesso'] ?? '';
$nome = $_SESSION['usuario_nome'] ?? '';


// Conecta ao banco de dados
require_once "php/conexao.php";

// Buscar preferências do usuário
$user_id = $_SESSION['usuario_id'] ?? null;

if ($user_id) {
    $stmt = $pdo->prepare("SELECT language, theme FROM user_preferences WHERE user_id = ?");
    $stmt->execute([$user_id]);
    $userPref = $stmt->fetch(PDO::FETCH_ASSOC);

    // Criar registro se não existir
    if (!$userPref) {
        $stmt = $pdo->prepare("INSERT INTO user_preferences (user_id, language, theme, updated_at) VALUES (?, 'pt', 'light', NOW())");
        $stmt->execute([$user_id]);
        $userPref = ["language" => "pt", "theme" => "light"];
    }
}
?>


<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="GatMan - Inspeção Filtros HVAC">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css">
    <link rel="stylesheet" href="css/config.css">
    <link rel="stylesheet" href="css/main.css">  
    <link rel="stylesheet" href="css/apontamentos.css">
    <link rel="icon" type="image/gif" href="favicon.gif">
    <title>GatMan - Filtros HVAC</title>
</head>
</head>
<body data-lang="<?php echo $userPref['language'] ?? 'pt'; ?>"
      data-theme="<?php echo $userPref['theme'] ?? 'light'; ?>">
    <header>
        <div id="infoLinha">
            <span id="dataAtual">Carregando data...</span>
            <span id="clima" style="display: none;">Carregando clima...</span>
        </div>
        <div id="headerGat"><!--js --></div>
    </header>
	<div id="google_translate_element" style="display: none;"></div>
    <main>
        <section id="filtros">
            <div id="divisorH2">
                <h2>Filtros HVAC</h2>
            </div>

            <div class="top-bar">
                <?php if ($nivel === 'admin'): ?>
                <button class="active" title= "Cadastro de inspeção"  onclick="mostrarSecao('cadastro')">📝 Cadastro</button>
				<?php endif; ?>
                <button title= "Histórico de inspeções"onclick="mostrarSecao('historico')">🗂️ Histórico</button>
                <button title= "Tabela de filtros A/C" onclick="mostrarSecao('tipos')">❄️ Filtros</button>
                <select id="filtroAno" onchange="carregarHistoricoFiltros()">
                    <?php
                        $anoAtual = date('Y');
                        for ($a = $anoAtual; $a >= $anoAtual - 5; $a--) {
                            echo "<option value='$a'>$a</option>";
                        }
                    ?>
                </select>
            </div>

            <div id="cadastro" style="display: none;">
                <?php if ($nivel === 'admin'): ?>
                <div id="divisorH3">
                    <h3>Troca de filtros</h3>
                </div>
                <div class="main-form">
                    <div class="main-data">
                    	<label for="data_pc">Data:</label>
                    	<input type="date" id="data_pc">
                    </div>
                    <div class="main-data">
                        <label for="obs">Observações:</label>
                    	<input type="text" id="obs">
                    </div>
                    <button title= "Inspeção realizada" class="modo-feito" onclick="setModo('feito')">✅ OK</button>
                    <button title= "Quarto com placa DND" class="modo-dnd" onclick="setModo('dnd')">❌ DND</button>
                    <button title= "Salvar inspeção" class="salvar-btn" onclick="salvarInspecao()">💾 Salvar</button>
                </div>    
                <div class="quartos-container" id="quartosContainer"></div>
                <?php endif; ?>
            </div>

            <div id="historico" style="display: none;">
                <div id="historicoConteudo">
                        <table class="historico-tabela" ></table>
                </div>
            </div>

            <div id="tipos" style="display: none;">
                <div id="divisorH3">
                    <h3>Filtros por Local</h3>
                </div>
                <div id="historicoConteudo">
                    <table class="tipos-tabela" data-titulo="Tipos de filtro">
                        <thead>
                            <tr>
                            <th>Quarto</th>
                            <th>Tipo de filtro</th>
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
                            <tr><td><b>GAT 2<b></b></b></td>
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
                            <tr><td>MALAGATA</td><td></td></tr>
                        </tbody>
                    </table>
                </div>
            </div>
            <div class="mini-form">
                <button title= "Data e observações" class="toggle-data" onclick="toggleCampos()">📅</button>
                <button title= "Inspeção realizada" class="modo-feito" onclick="setModo('feito')">✅ OK</button>
                <button title= "Quarto com placa DND" class="modo-dnd" onclick="setModo('dnd')">❌ DND</button>
                <button title= "Salvar inspeção" class="salvar-btn" onclick="salvarInspecao()">💾 Salvar</button>
            </div>
            <div id="camposExtras" class="campos-extras">
                <h4>Data:</h4>
                <input type="date" id="data_mobile">
                <textarea placeholder="Observações" id="obs"></textarea>
            </div>
            <button id="btnTopo" title="Voltar ao topo" class="btn-topo hidden">↑</button>
        </section>
    </main>

    <script>
        const nivelAcesso = "<?php echo $_SESSION['nivel_acesso'] ?? ''; ?>";
        const nomeUsuario = "<?php echo htmlspecialchars($_SESSION['usuario_nome'] ?? '', ENT_QUOTES); ?>";
    </script>
    <script src="js/common.js" defer=""></script>
    <script src="js/filtros_hvac.js" defer=""></script>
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