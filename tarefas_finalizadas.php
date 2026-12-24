<?php
require_once "php/verifica_login.php"; 
require_once "php/verifica_admin.php";
session_start();
$nivel = $_SESSION['nivel_acesso'] ?? '';
$nome = $_SESSION['usuario_nome'] ?? '';

// Conecta ao banco de dados
try {
    $host = 'localhost';
    $dbname = 'gatman';
    $username = 'root';
    $password = ''; // Troque para uma variável de ambiente em produção

    $pdo = new PDO("mysql:host=$host;dbname=$dbname;charset=utf8", $username, $password);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

} catch (PDOException $e) {
    die("Erro de conexão com o banco de dados: " . $e->getMessage());
}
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
    <meta name="description" content="Descrição breve do site HOM">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css">
    <link rel="stylesheet" href="css/main.css">
    <link rel="stylesheet" href="css/historico.css">
    <title>HOM - Manutenções Finalizadas</title>
</head>
<body>
    <header>
        <div id="infoLinha">
            <span id="dataAtual">Carregando data...</span>
            <span id="clima" style="display: none;">Carregando clima...</span>
        </div>
        <div id="headerHOM"><!--js --></div>
        <div id="menuNav"></div>
    </header>

    <main>
        <div id="containerAlertas"></div>
        <div id="divisorH2">
            <h2 class="divisor">Tarefas finalizadas</h2>
        </div>
        
        <div class="tabela-wrapped">
            <table id="tarefasFinalizadas">
                <colgroup>
                    <col style="width: 10%;">
                    <col style="width: 10%;">
                    <col style="width: 10%;">
                    <col style="width: 20%;">
                    <col style="width: 20%;">
                    <col style="width: 10%;">
                    <col style="width: 10%;">
                    <col style="width: 10%;">
                    <col style="width: 10%;">
                </colgroup>
                <thead>
                    <tr>
                        <th>Data</th>
                        <th>Local</th>
                        <th>Tarefa</th>
                        <th>Observações</th>
                        <th>Anexos</th>
                        <th>Usuário</th>
                        <th>Histórico</th>
                        <th>Ações</th>
                        <th>Excluir</th>
                    </tr>
                </thead>
                    <tbody>
                    </tbody>
            </table>
        </div>
        <!-- Modal de histórico -->
                <div id="modalHistorico" class="modal" style="display:none;">
                <div class="modal-conteudo">
                    <h3 id="tituloHistorico"><i class="fas fa-history"></i> Histórico</h3>
                    <div id="listaHistorico" style="max-height: 300px; overflow-y: auto;"></div>

                    <div class="botoes-modal">
                    <button class="botao-vermelho" onclick="fecharModalHistorico()">❌ Fechar</button>
                    </div>
                </div>
                </div>
    </main>
    <?php require __DIR__ . '/includes/rodape.php'; ?>
    <script>
        const nivelAcesso = "<?php echo $_SESSION['nivel_acesso'] ?? ''; ?>";
        const nomeUsuario = "<?php echo htmlspecialchars($_SESSION['usuario_nome'] ?? '', ENT_QUOTES); ?>";
    </script>
  
    
    <script src="js/common.js"></script>
    <script src="js/script.js"></script>
    <script>headerEye();</script>
    <script>mostrarClimaComFrase();</script>
    <script>menuNav();</script>
    <div id="mensagemStatus" class="toast"></div>
    <script src="js/tarefas_finalizadas.js"></script>
</body>
</html>