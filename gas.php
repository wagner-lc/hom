<?php
require_once "php/verifica_login.php"; 
//session_start();
$nivel = $_SESSION['nivel_acesso'] ?? '';
$nome = $_SESSION['usuario_nome'] ?? '';
require_once "php/conexao.php";
/*
// Conecta ao banco de dados
try {
    $host = 'sql206.infinityfree.com';
    $dbname = 'if0_38735832_gatman';
    $username = 'if0_38735832';
    $password = 'Mclaren0000007'; 

    $pdo = new PDO("mysql:host=$host;dbname=$dbname;charset=utf8", $username, $password);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

} catch (PDOException $e) {
    die("Erro de conexão com o banco de dados: " . $e->getMessage());
}*/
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
            <div id="divisorH2">
                <h2>Leitura de Gás</h2>
            </div>

            <div class="top-bar">
                <?php if ($nivel === 'admin'): ?>
                <button class="active" title= "Cadastro de leituras" onclick="mostrarSecao('cadastro')">📝 Cadastro</button>
                <?php endif; ?>
                <button title= "Histórico de leituras" onclick="mostrarSecao('historico')">🗂️ Histórico</button>
            </div>

            <div id="cadastro">
                <?php if ($nivel === 'admin'): ?>
                <div id="divisorH3">
                    <h3>Gás</h3>
                </div>

                <div class="form-container">
                    <div class="linha-form">
                        <div class="campo-form">
							<label for="data">Data:</label>
                            <input type="date" id="data" name="data">
                        </div>
                        <div class="campo-form">
                            <label for="obs">Observações:</label>
                            <input type="text" id="obs" name="obs">
                        </div>
                        <div class="campo-form">
                            <label for="gas_Gat1">Gat 1</label>
                            <input type="number" name="gas_Gat1" id="gas_Gat1" placeholder="Leitura do GAT 1">
                        </div>
                        <div class="campo-form">
                            <label for="gas_Gat2">Gat 2</label>
                            <input type="number" name="gas_Gat2" id="gas_Gat2" placeholder="Leitura do GAT 2">
                        </div>
                </div>
                    <div class="botoes-form">
                        <button title= "Salvar medição" class="salvar-btn" onclick="salvarInspecao()">💾 Salvar</button>
                    </div>
                </div>
                <?php endif; ?>
            </div>
                <!--Edição-->
            <div class="editFormContainer" id="editFormContainer" style="display: none;">
                <h3 style="text-align:center; margin-top:0;"><i class="fas fa-tools"></i> Alterar leitura de gás</h3>
                <input type="hidden" id="editId" name="id">

                <div class="linha-form">
                    <div class="campo-form">
                        <label for="data">Data:</label>
                        <input type="date" id="editData" name="data">
                    </div>
                    <div class="campo-form">
                        <label for="obs">Observações:</label>
                        <input type="text" id="editObs" name="obs">
                    </div>
                    <div class="campo-form">
                        <label for="gas_Gat1">Gat 1</label>
                        <input type="number" name="gas_Gat1" id="editGasGat1" placeholder="Leitura do GAT 1">
                    </div>
                    <div class="campo-form">
                        <label for="gas_Gat2">Gat 2</label>
                        <input type="number" name="gas_Gat2" id="editGasGat2" placeholder="Leitura do GAT 2">
                    </div>
                </div>
                <div class="botoes-form">
                    <button title= "Cancelar edição" class="salvar-btn" onclick="cancelarEditGas()">❌ Cancelar</button>
                    <button title= "Salvar edição" class="salvar-btn" onclick="salvarEditGas()">💾 Salvar</button>
                </div>
            </div>
            <div id="historico" style="display: none;">
                <div id="historicoGas"></div>
            </div> 
            


        </section>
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
