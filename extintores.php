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
$stmt = $pdo->query("SELECT * FROM extintores ORDER BY id ASC");
$extintores = $stmt->fetchAll(PDO::FETCH_ASSOC);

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
    <script src="js/manifesto-pwa.js"></script>
    <noscript><link rel="manifest" href="manifest.webmanifest"></noscript>
    <link rel="apple-touch-icon" sizes="180x180" href="imagens/pwa/hom-apple-180.png">
    <meta name="apple-mobile-web-app-capable" content="yes">
    <meta name="apple-mobile-web-app-title" content="HOM">
    <meta name="theme-color" content="#007c4c">
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <meta name="description" content="HOM - Controle de extintores de incêndio">
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css">
        <!--<link rel="stylesheet" href="css/config.css"> -->
        <link rel="stylesheet" href="css/main.css">  
        <link rel="stylesheet" href="css/apontamentos.css">
        <link rel="icon" type="image/png" href="favicon.png">
        <title>HOM - Controle de extintores de incêndio</title>
    </head>
    <body data-lang="<?php echo $userPref['language'] ?? 'pt'; ?>"
          data-theme="<?php echo $userPref['theme'] ?? 'light'; ?>">
        <header>
            <div id="infoLinha">
                <span id="dataAtual">Carregando data...</span>
                <span id="clima" style="display: none;">Carregando clima...</span>
            </div>
            <div id="headerHOM"><!--js --></div>
        </header>
        <div id="google_translate_element" style="display: none;"></div>

        <main>
            <section id="extintores">
                <div id="divisorH2">
                    <h2>Controle de extintores de incêndio</h2>
                </div>

                <div class="top-bar">
                    <?php if ($nivel === 'admin'): ?>
                    <button class="active" title="Cadastro de inspeção" onclick="mostrarSecao('cadastro')">📝 Cadastro</button>
                    <?php endif; ?>
                    <button title="Histórico de inspeções" onclick="mostrarSecao('historico')">🗂️ Histórico</button>
                    <button title="Histórico de inspeções" onclick="mostrarSecao('status')">🧯 Extintores</button>
                </div>

                <div id="cadastro" style="display: block;">
                    <div id="divisorH3">
                        <h3>Cadastro de visita</h3>
                    </div>

                    <div class="form-container">

                        <!-- Linha principal -->
                        <form id="formInspecao">
                                <div class="linha-form">
                                    <div class="campo-form">
                                        <label for="data">Data:</label>
                                        <input type="date" id="data" name="data">
                                    </div>
                                    <div class="campo-form">
                                        <label for="feitoPor">Feito por:</label>
                                        <select name="feitoPor" id="feitoPor" onchange="mostrarCamposExtras()">
                                            <option value="">Selecione</option>
                                            <option value="manutencao">Manutenção</option>
                                            <option value="100Fogo">100 Fogo</option>
                                            <option value="outra">📝 Outra</option>
                                        </select>
                                    </div>
                                    <div class="campo-form">
                                        <label for="obs">Observações:</label>
                                        <input type="text" id="obs" name="obs">
                                    </div>

                                    <div class="campo-form" id="campoOutraEmpresa" style="display: none;">
                                        <label for="outraEmpresa">Informe o nome da empresa:</label>
                                        <input type="text" id="outraEmpresa" name="outraEmpresa" placeholder="Digite o nome">
                                    </div>

                                    <div class="campo-form">
                                        <label for="mudancas">Houve alguma alteração?</label>
                                        <select id="mudancas" name="mudancas">
                                            <option value="nao">Não</option>
                                            <option value="sim">Sim</option>
                                        </select>
                                    </div>
                                    <div class="botoes-form">
                                        <button type="button" title="Salvar inspeção" class="salvar-btn" onclick="salvarInspecao()">💾 Salvar</button>
                                    </div>
                                </div>
                                </div>
                          </div>
                        </form>
                    </div>
                </div><!--verificar-->
                    <div class="editFormContainer" id="editFormContainer" style="display: none;">
                        <h3 style="text-align:center; margin-top:0;"><i class="fas fa-tools"></i> Alterar inspeção de extintores</h3>
                        <input type="hidden" id="editId" name="id">
                        <!-- Linha principal -->
                        <form id="formInspecao">
                                <div class="linha-form">
                                    <div class="campo-form">
                                        <label for="data">Data:</label>
                                        <input type="date" id="editData" name="data">
                                    </div>
                                    <div class="campo-form">
                                        <label for="feitoPor">Feito por:</label>
                                        <select name="feitoPor" id="editFeitoPor" onchange="mostrarCamposExtras()">
                                            <option value="">Selecione</option>
                                            <option value="manutencao">Manutenção</option>
                                            <option value="100Fogo">100 Fogo</option>
                                            <option value="outra">📝 Outra</option>
                                        </select>
                                    </div>
                                    <div class="campo-form">
                                        <label for="obs">Observações:</label>
                                        <input type="text" id="editObs" name="obs">
                                    </div>

                                    <div class="campo-form" id="campoOutraEmpresa">
                                        <label for="outraEmpresa">Informe o nome da empresa:</label>
                                        <input type="text" id="editOutraEmpresa" name="outraEmpresa" placeholder="Digite o nome">
                                    </div>

                                    <div class="campo-form">
                                        <label for="mudancas">Houve alguma alteração?</label>
                                        <select id="editMudancas" name="mudancas">
                                            <option value="nao">Não</option>
                                            <option value="sim">Sim</option>
                                        </select>
                                    </div>
                                    <div class="botoes-form">
                                        <button title="Cancelar alterações" class="salvar-btn" onclick="fecharEditInspecao()">❌ Cancelar</button>
                                        <button title="Salvar manutenção" class="salvar-btn" onclick="editSalvarInspecao()">💾 Salvar</button>
                                    </div>
                                </div>
                                </div>
                          </div>
                        </form>
                    </div>
                <div id="historico" style="display: none;">
                    <table class="tipos-tabela" data-titulo="Tipos de filtro">
                        <thead>
                            <tr>
                                <th>Data</th>
                                <th>Feito por:</th>
                                <th>Alteração</th>
                                <th>Observação</th>
                                <th>Ações</th>
                            </tr>
                        </thead>
                    <tbody id="corpoHistorico"></tbody>
                    </table>

                </div>
                <div id="status" style="display: none;">
					<div class="tabela-wrapper">
                    <table class="tabela-extintores">

                        <thead>
                            <tr>
                            <th>Local</th>
                            <th>Identificação</th>
                            <th>Tipo</th>
                            <th>Shaking</th>
                            <th>Cor do selo</th>
                            <th>Pressão</th>
                            <th>Recarga</th>
                            <th>Manutenção</th>
                            <th>Próxima</th>
                            </tr>
                        </thead>

                        <tbody>

                            <?php foreach($extintores as $e): ?>

                            <tr data-id="<?= $e['id'] ?>">

                                <td><?= $e['local'] ?></td>

                                <td class="editavel identificacao" data-coluna="identificacao"><?= $e['identificacao'] ?></td>

                                <td class="editavel tipo" data-coluna="tipo"><?= $e['tipo'] ?></td>

                                <td class="editavel shaking" data-coluna="shaking"><?= $e['shaking'] ?></td>

                                <td class="editavel selo" data-coluna="selo"><?= $e['selo'] ?></td>

                                <td class="editavel pressao" data-coluna="pressao"><?= $e['pressao'] ?></td>

                                <td class="editavel recarga" data-coluna="recarga"><?= $e['recarga'] ?></td>

                                <td class="editavel manutencao" data-coluna="manutencao"><?= $e['manutencao'] ?></td>

                                <td class="editavel proxima" data-coluna="proxima"><?= $e['proxima_manutencao'] ?></td>

                            </tr>

                            <?php endforeach; ?>

                        </tbody>

                </table>
      
                </div>
                </div>
            </section>
        </main>
    <?php require __DIR__ . '/includes/rodape.php'; ?>

        <div id="mensagemStatus" class="toast">
          <div class="save-toast">
            <div class="save-icon">💾</div>
            <span class="save-text">Salvo!</span>
          </div>
        </div>

        <div id="hom-toast-container"><!-- Popup de Novidades HOM -->
        </div>

        <!-- Scripts 
     <div id="historico" style="display: none;"></div>
    -->
        <script>
            const nivelAcesso = "<?php echo $_SESSION['nivel_acesso'] ?? ''; ?>";
            const nomeUsuario = "<?php echo htmlspecialchars($_SESSION['usuario_nome'] ?? '', ENT_QUOTES); ?>";
        </script>
        <script src="https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js"></script>
        <script src="js/common.js"></script>
	    <script src="js/extintores.js"></script>
        <script src="js/config.js" defer></script>

        <!--Comentar linha abaixo 
        <script src="https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit"></script>-->
        <!--<script src="js/config.js"></script>-->
        <script>ativarOtimizacaoDeImagens({maxDim: 800, quality: 0.7, forceJpeg: true, onlyIfBiggerThanKB: 150});</script>    
</body>
</html>