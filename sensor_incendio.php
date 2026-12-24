<?php
require_once "php/verifica_login.php"; 
//session_start();
$nivel = $_SESSION['nivel_acesso'] ?? '';
$nome = $_SESSION['usuario_nome'] ?? '';
require_once "php/conexao.php";
// Conecta ao banco de dados
/*try {
    $host = 'localhost';
    $dbname = 'gatman';
    $username = 'root';
    $password = ''; // Troque para uma variável de ambiente em produção

    $pdo = new PDO("mysql:host=$host;dbname=$dbname;charset=utf8", $username, $password);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

} catch (PDOException $e) {
    die("Erro de conexão com o banco de dados: " . $e->getMessage());
}*/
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
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
    <meta name="description" content="Inspeção de sensores de incêndio - HOM"/>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css">
    <link rel="stylesheet" href="css/main.css">  
    <link rel="stylesheet" href="css/apontamentos.css">
    <link rel="icon" type="image/png" href="favicon.png">
    <title>HOM - Sensores de incêndio</title>
</head>
<body>
    <header>
        <div id="infoLinha">
            <span id="dataAtual">Carregando data...</span>
            <span id="clima" style="display: none;">Carregando clima...</span>
        </div>
        <div id="headerHOM"></div>
    </header>

    <main>
        <section id="filtros">
            <div id="divisorH2">
                <h2>Sensores de incêndio</h2>
            </div>

            <div class="top-bar">
                <?php if ($nivel === 'admin'): ?>
                <button class="active" title= "Cadastro de inspeção"  onclick="mostrarSecao('cadastro')">📝 Cadastro</button>
                <?php endif; ?>
                <button title= "Histórico de inspeções"onclick="mostrarSecao('historico')">🗂️ Histórico</button>
                <select id="filtroAno" onchange="carregarHistoricoFiltros()">
                    <?php
                        $anoAtual = date('Y');
                        for ($a = $anoAtual; $a >= $anoAtual - 5; $a--) {
                            echo "<option value='$a'>$a</option>";
                        }
                    ?>
                </select>
            </div>

			<!-- Cadastro -->            

            <div id="cadastro">
                <?php if ($nivel === 'admin'): ?>
                <div id="divisorH3">
                    <h3>Teste de sensores</h3>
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

            <!-- Histórico -->
            
            <div id="historico" style="display: none;">
                <div id="historicoConteudo"></div>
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
    <?php require __DIR__ . '/includes/rodape.php'; ?>

    <script>
    const nivelAcesso = "<?php echo $_SESSION['nivel_acesso'] ?? ''; ?>";
    const nomeUsuario = "<?php echo htmlspecialchars($_SESSION['usuario_nome'] ?? '', ENT_QUOTES); ?>";
    </script>
    <script src="js/common.js" defer></script>
    <script src="js/sensor_incendio.js" defer></script>
    <script src="js/config.js" defer></script>
    <div id="mensagemStatus" class="toast"></div>
    <div id="hom-toast-container"><!-- Popup de Novidades HOM -->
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
