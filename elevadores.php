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
    <meta name="description" content="GatMan - Manutenção de elevadores">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css">
    <!--<link rel="stylesheet" href="css/config.css"> -->
    <link rel="stylesheet" href="css/main.css">  
    <link rel="stylesheet" href="css/apontamentos.css">
    <link rel="icon" type="image/gif" href="favicon.gif">
    <title>GatMan - Manutenção de elevadores</title>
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
        <section id="elevadores">
            <div id="divisorH2">
                <h2>Manutenção de elevadores</h2>
            </div>

            <div class="top-bar">
                <?php if ($nivel === 'admin'): ?>
                <button class="active" title="Cadastro de manutenção" onclick="mostrarSecao('cadastro')">📝 Cadastro</button>
				<?php endif; ?>
                <button title="Histórico de manutenções" onclick="mostrarSecao('historico')">🗂️ Histórico</button>
            </div>
            <div id="cadastro" style="display: block;">
                <?php if ($nivel === 'admin'): ?>
                <div id="divisorH3">
                    <h3>Cadastro de manutenção</h3>
                </div>

                <div class="form-container">

                    <!-- Linha principal -->
                    <div class="linha-form">
                        <div class="campo-form">
                            <label for="data">Data:</label>
                            <input type="date" id="data" name="data">
                        </div>

                        <div class="campo-form">
                            <label for="tipoElevadores">Tipo:</label>
                            <select id="tipoElevadores" onchange="mostrarCamposExtras()">
                                <option value="">Selecione o tipo</option>
                                <option value="preventiva">Preventiva</option>
                                <option value="corretiva">Corretiva</option>
                            </select>
                        </div>
                        <div class="campo-form">
                            <label for="obs">Observações:</label>
                            <input type="text" id="obs" name="obs">
                        </div>

                        <div class="campo-form">
                            <label for="fotoElevadores"><i class="fas fa-paperclip"></i> Anexos:</label>
                            <input type="file" id="fotoElevadores" name="fotoElevadores" onchange="previewImage(event, 'imageReview', 'removerImagemPreview')">
                            <img id="imageReview" src="default.jpg"><br>
                            <button type=button class="salvar-btn" style="display: none;" id="removerImagemPreview" onclick="removerPreview('fotoElevadores', 'imageReview', 'removerImagemPreview')">Remover imagem</button>
                        </div>
                        
                        <div class="botoes-form">
                            <button title="Salvar manutenção" class="salvar-btn" onclick="salvarInspecao()">💾 Salvar</button>
                        </div>
                    </div>
                    <div id="camposCorretiva" style="display: none;">
                        <div class="campo-form">
                            <label for="motivo">Motivo:</label>
                            <input type="text" id="motivo" name="motivo" placeholder="Descreva o motivo" required>
                        </div>

                        <div class="campo-form">
                            <label for="localElevadores">Local:</label>
                            <select id="localElevadores" name="localElevadores" required>
                                <option value="">Selecione o elevador</option>
                                <!-- Térreo -->
                                <option value="gat1Elevador">Elevador Gat 1</option>
                                <option value="gat2Elevador">Elevador Gat 2</option>
							</select>
                        </div>    
                    </div> <!-- fecha camposCorretiva -->
                </div> <!-- fecha form-container -->
			<?php endif; ?>
            </div> <!-- fecha cadastro -->
                <div class="editFormContainer" id="editFormContainer" style="display: none;">
                    <h3 style="text-align:center; margin-top:0;"><i class="fas fa-tools"></i> Alterar manutenção de elevadores</h3>
                    <input type="hidden" id="editId" name="id">
                    <!-- Linha principal -->
                    <div class="linha-form">
                        <div class="campo-form">
                            <label for="data">Data:</label>
                            <input type="date" id="editData" name="data">
                        </div>

                        <div class="campo-form">
                            <label for="tipoElevadores">Tipo:</label>
                            <select id="editTipoElevadores" onchange="mostrarCamposExtras()">
                                <option value="">Selecione o tipo</option>
                                <option value="preventiva">Preventiva</option>
                                <option value="corretiva">Corretiva</option>
                            </select>
                        </div>
                        <div class="campo-form">
                            <label for="obs">Observações:</label>
                            <input type="text" id="editObs" name="obs">
                        </div>

                        <div class="botoes-form">
                            <button title="Cancelar alterações" class="salvar-btn" onclick="fecharEditInspecao()">❌ Cancelar</button>
                            <button title="Salvar manutenção" class="salvar-btn" onclick="editSalvarInspecao()">💾 Salvar</button>
                        </div>
                    </div>
                    <div id="camposCorretiva">
                        <div class="campo-form">
                            <label for="motivo">Motivo:</label>
                            <input type="text" id="editMotivo" name="motivo" placeholder="Descreva o motivo" required>
                        </div>

                        <div class="campo-form">
                            <label for="localElevadores">Local:</label>
                            <select id="editLocalElevadores" name="localElevadores" required>
                                <option value="">Selecione o elevador</option>
                                <!-- Térreo -->
                                <option value="gat1Elevador">Elevador Gat 1</option>
                                <option value="gat2Elevador">Elevador Gat 2</option>
							</select>
                        </div>    
                        <div class="campo-form">
                            <label for="editFotoElevadores"><i class="fas fa-paperclip"></i> Anexos:</label>
                            <input type="file" id="editFotoElevadores" name="editFotoElevadores" onchange="previewImage(event, 'editImageReview')">
                            <img id="editImageReview" src="default.jpg">
                            <button type=button class="salvar-btn"  id="removerImagem" value="0" onclick="removerPreview('editFotoElevadores', 'editImageReview', 'removerImagem')">Remover imagem</button>
                        </div> 
                    </div>
                </div> 
            <!-- Histórico -->
            <div id="historico" style="display: none;"></div>
            <!-- Galeria -->
            <div id="modalGaleria" class="modalGaleria" onclick="fecharImagem(event)">
                <img id="imagemGaleria" class="imagemGaleria">
                <button id="fecharGaleria" class="fecharGaleria" onclick="fecharImagem()">✕</button>
                <button id="btnAnterior" class="btnGaleria esquerda" onclick="trocarImagem(-1)">❮</button>
                <button id="btnProximo" class="btnGaleria direita" onclick="trocarImagem(1)">❯</button>
                <div id="miniaturasGaleria" class="miniaturasGaleria"></div>
            </div>
        </section>
    </main>

    <div id="mensagemStatus" class="toast"></div>
	<div id="gatman-toast-container"></div>
    <!-- Scripts -->
    <script>
        const nivelAcesso = "<?php echo $_SESSION['nivel_acesso'] ?? ''; ?>";
        const nomeUsuario = "<?php echo htmlspecialchars($_SESSION['usuario_nome'] ?? '', ENT_QUOTES); ?>";
    </script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js"></script>
    <script src="js/common.js" defer></script>
    <script src="js/elevadores.js" defer></script>   
    <script src="js/config.js" defer></script>
	<!--Comentar linha abaixo 
    <script src="https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit"></script>-->
    <!--<script src="js/config.js"></script>-->
    <script>ativarOtimizacaoDeImagens({maxDim: 800, quality: 0.7, forceJpeg: true, onlyIfBiggerThanKB: 150});</script>    
 
            
</body>
</html>