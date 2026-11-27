<?php
require_once "php/verifica_login.php"; 
//require_once "php/verifica_admin.php";
session_start();
$nivel = $_SESSION['nivel_acesso'] ?? '';
$nome = $_SESSION['usuario_nome'] ?? '';

// Conecta ao banco MySQL
$host = 'sql206.infinityfree.com';
$dbname = 'if0_38735832_gatman';
$username = 'if0_38735832';
$password = 'Mclaren0000007'; // Substitua pela senha correta
$pdo = new PDO("mysql:host=$host;dbname=$dbname", $username, $password);
$pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

?>

<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="Descrição breve do site GatMan">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css">
    <link rel="stylesheet" href="css/main.css">
    <link rel="stylesheet" href="css/painel.css">
    <link rel="icon" type="image/png" href="favicon.png">
    <title>GatMan</title>
</head>
<body>
    
    <header>
        <div id="infoLinha">
            <span id="dataAtual">Carregando data...</span>
            <span id="clima" style="display: none;">Carregando clima...</span>
        </div>
        <div id="headerGat"><!--js --></div>
        <div id="menuNav"></div>
    </header>
    <main>
        <div id="divisorH2">
            <h2>Painel</h2>
            <button id="btnExportarTudo" class="btnExcel">📥 Exportar Tudo</button>

        </div>
        <div id="painelQuartos" class="painel-quartos"></div>

        <script>
            const nivelAcesso = "<?php echo $_SESSION['nivel_acesso'] ?? ''; ?>";
            const nomeUsuario = "<?php echo htmlspecialchars($_SESSION['usuario_nome'] ?? '', ENT_QUOTES); ?>";
        </script>
    </main>
    <?php require __DIR__ . '/includes/rodape.php'; ?>
    <div id="mensagemStatus" class="toast"></div>
    <script src="js/common.js"></script>
    <script src="js/painel.js"></script>
    <script src="js/quartos.js"></script>
    <script src="js/exportar_tudo.js"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js"></script>
    <script>headerGat();</script>
    <script>mostrarClimaComFrase();</script>
    <script>menuNav();</script>
</body>
</html>