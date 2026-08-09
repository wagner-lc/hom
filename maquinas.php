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
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="GatMan - Inspeção de máquinas">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css">
    <!--<link rel="stylesheet" href="css/config.css"> -->
    <link rel="stylesheet" href="css/main.css">  
    <link rel="stylesheet" href="css/apontamentos.css">
    <link rel="icon" type="image/gif" href="favicon.gif">
    <title>GatMan - Inspeção de máquinas</title>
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
		<section id="maquinas">
            <div id="divisorH2">
                <h2>Inspeção de máquinas</h2>
            </div>

            <div class="top-bar">
                <?php if ($nivel === 'admin'): ?>
                <button class="active" title="Cadastro de inspeção" onclick="mostrarSecao('cadastro')">📝 Cadastro</button>
                <?php endif; ?>
                <button title="Histórico de inspeções" onclick="mostrarSecao('historico')">🗂️ Histórico</button>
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
                                    <label for="maquina">Máquina:</label>
                                    <select name="maquina" id="maquina" onchange="mostrarCamposExtras()">>
                                        <option value="">Selecione</option>
                                        <option value="louca">Máquina de lavar louça</option>
                                        <option value="frigorifico1">Frigorífico da copa suja</option>
                                        <option value="frigorifico2">Frigorífico da copa limpa</option>
                                        <option value="fiambre">Máquina de cortar fiambre</option>
                                        <option value="sumo">Máquina de sumo</option>
                                        <option value="gelo">Máquina de gelo</option>
                                    	<option value="cafe">Máquina de café</option>
                                        <option value="pista">Pista de gelo</option>
                                        <option value="rechaud">Rechaud</option>
                                        <option value="lavar">Máquina de lavar roupa</option>
                                        <option value="secar">Máquina de secar roupa</option>
                                    </select>
                                </div>                 

                                <div class="campo-form">
                                    <label for="status">Status</label>
                                    <select name="status" id="status">
                                        <option value="">Selecione</option>
                                        <option value="novo">Novo</option>
                                        <option value="bom">Bom</option>
                                        <option value="ruim">Ruim</option>
                                        <option value="manutencao">Atenção necessária</option>
                        			</select>
                                </div>
                                <div class="campo-form">
                                    <label for="manutencao">Manutenção</label>
                                    <select name="manutencao" id="manutencao" onchange="mostrarOutroManutencao()">
                                        <option value="">Selecione</option>
                                        <option value="outro">📝 Outro</option>
                                        <option value="geral">Limpeza geral</option>
                                        <option value="condensadores">Limpeza de condesadores</option>
                                        <option value="tomada">Reparo na tomada</option>
                        			</select>
                                </div>
                        	</div>
                        	<div class="linha-form">                                
                                <div class="campo-form">
                                    <label for="obs">Observações:</label>
                                    <input type="text" id="obs" name="obs">
                                </div>

                                <div class="campo-form">
                                    <label for="fotoMaquinas"><i class="fas fa-paperclip"></i> Anexos:</label>
                                    <input type="file" id="fotoMaquinas" name="fotoMaquinas" onchange="previewImage(event, 'imageReview', 'removerImagemPreview')">
                                    <img id="imageReview" src="default.jpg"><br>
                                    <button type=button class="salvar-btn" style="display: none;"  value="0" id="removerImagemPreview" onclick="removerPreview('fotoMaquinas', 'imageReview', 'removerImagemPreview')">Remover imagem</button>
                                </div>

                                <div class="botoes-form">
                                    <button type="button" title="Salvar inspeção" class="salvar-btn" onclick="salvarInspecao()">💾 Salvar</button>
                                </div>
                        	</div>
                        	<div class="linha-form">
                            <!--Campo extra: temperatura-->
                                <div class="campo-form" id="campoTemperatura" style="display: none;">
                                    <label for="temperatura">Informe a temperatura:</label>
                                    <input type="number" id="temperatura" name="temperatura" placeholder="Digite a temperatura">
                                </div>
                                 <!--Campo extra: outro-->
                                <div class="campo-form" id="campoOutroManutencao" style="display: none;">
                                    <label for="outroManutencao">Descreva a manutenção:</label>
                                    <input type="text" id="outroManutencao" name="outroManutencao">
                                </div>

                            </div>
                            </div>
                      </div>
                	</form>
            	</div>
                    <!-- Campo edit -->
                <div class="editFormContainer" id="editFormContainer" style="display: none;">
                    <h3 style="text-align:center; margin-top:0;"><i class="fas fa-tools"></i> Alterar manutenção de máquinas</h3>
                    <input type="hidden" id="editId" name="id">
                    <div class="linha-form">
                        <div class="campo-form">
                            <label for="data">Data:</label>
                            <input type="date" id="editData" name="data">
                        </div>
                        <!--<div class="campo-form">
                            <label for="maquina">Máquina:</label>
                            <select name="maquina" id="maquina" onchange="mostrarCamposExtras()">>
                                <option value="">Selecione</option>
                                <option value="louca">Máquina de lavar louça</option>
                                <option value="frigorifico1">Frigorífico da copa suja</option>
                                <option value="frigorifico2">Frigorífico da copa limpa</option>
                                <option value="fiambre">Máquina de cortar fiambre</option>
                                <option value="sumo">Máquina de sumo</option>
                                <option value="gelo">Máquina de gelo</option>
                                <option value="cafe">Máquina de café</option>
                                <option value="pista">Pista de gelo</option>
                                <option value="rechaud">Rechaud</option>
                                <option value="lavar">Máquina de lavar roupa</option>
                                <option value="secar">Máquina de secar roupa</option>
                            </select>
                        </div>-->                 

                        <div class="campo-form">
                            <label for="status">Status</label>
                            <select name="status" id="editStatus">
                                <option value="">Selecione</option>
                                <option value="novo">Novo</option>
                                <option value="bom">Bom</option>
                                <option value="ruim">Ruim</option>
                                <option value="manutencao">Atenção necessária</option>
                            </select>
                        </div>
                        <div class="campo-form">
                            <label for="manutencao">Manutenção</label>
                            <select name="manutencao" id="editManutencao" onchange="mostrarOutroManutencao()">
                                <option value="">Selecione</option>
                                <option value="outro">📝 Outro</option>
                                <option value="geral">Limpeza geral</option>
                                <option value="condensadores">Limpeza de condesadores</option>
                                <option value="tomada">Reparo na tomada</option>
                            </select>
                        </div>
                    </div>
                    <div class="linha-form">                                
                        <div class="campo-form">
                            <label for="obs">Observações:</label>
                            <input type="text" id="editObs" name="obs">
                        </div>

                        <div class="campo-form">
                            <label for="editFotoMaquinas"><i class="fas fa-paperclip"></i> Anexos:</label>
                            <input type="file" id="editFotoMaquinas" name="editFotoMaquinas" onchange="previewImage(event, 'editImageReview')">
                            <img id="editImageReview" src="default.jpg">
                            <button type=button class="salvar-btn"  id="removerImagem" onclick="removerPreview('editFotoMaquinas', 'editImageReview', 'removerImagem')">Remover imagem</button>
                        </div>

                        <div class="botoes-form">
                            <button type="button" title="Cancelar alterações" class="salvar-btn" onclick="fecharEditInspecao()">❌ Cancelar</button>
                            <button type="button" title="Salvar inspeção" class="salvar-btn" onclick="editSalvarInspecao()">💾 Salvar</button>
                        </div>
                    </div>
                    <div class="linha-form">
                        <!--Campo extra: temperatura-->
                        <div class="campo-form" id="editCampoTemperatura">
                            <label for="temperatura">Informe a temperatura:</label>
                            <input type="number" id="editTemperatura" name="temperatura" placeholder="Digite a temperatura">
                        </div>
                            <!--Campo extra: outro-->
                        <div class="campo-form" id="editCampoOutroManutencao">
                            <label for="outroManutencao">Descreva a manutenção:</label>
                            <input type="text" id="editOutroManutencao" name="outroManutencao">
                        </div>
                    </div>
                </div>
            </div>
            <div id="historico" style="display: none;">
                <div class="tabela-wrapper">
                	<table class="tabela-maquinas" data-titulo="Tipos de filtro">
                        <thead>
                            <tr>
                                <th>Máquina de lavar louça</th>
                            </tr>
                            <tr>
                                <th>Data</th>
                                <th>Temperatura</th>
                                <th>Status</th>
                                <th>Manutenção</th>
                                <th>Usuário</th>
                                <th>Observações</th>
                                <th>Anexos</th>
                                <th>Ações</th>
                            </tr>
                        </thead>
                        <tbody id="historicoLouca"></tbody>
                    </table>
                    <table class="tabela-maquinas" data-titulo="Tipos de filtro">
                        <thead>
                            <tr>
                                <th>Frigorífico da copa suja</th>
                            </tr>
                            <tr>
                                <th>Data</th>
                                <th>Temperatura</th>
                                <th>Status</th>
                                <th>Manutenção</th>
                                <th>Usuário</th>
                                <th>Observações</th>
                                <th>Anexos</th>
                                <th>Ações</th>
                            </tr>
                        </thead>
                        <tbody id="historicoFrigorifico1"></tbody>
                    </table>
                    <table class="tabela-maquinas" data-titulo="Tipos de filtro">
                        <thead>
                            <tr>
                                <th>Frigorífico da copa limpa</th>
                            </tr>
                            <tr>
                                <th>Data</th>
                                <th>Temperatura</th>
                                <th>Status</th>
                                <th>Manutenção</th>
                                <th>Usuário</th>
                                <th>Observações</th>
                                <th>Anexos</th>
                                <th>Ações</th>
                            </tr>
                        </thead>
                        <tbody id="historicoFrigorifico2"></tbody>
                    </table>
                    <table class="tabela-maquinas" data-titulo="Tipos de filtro">
                        <thead>
                            <tr>
                                <th>Máquina de cortar fiambre</th>
                            </tr>
                            <tr>
                                <th>Data</th>
                                <th>Temperatura</th>
                                <th>Status</th>
                                <th>Manutenção</th>
                                <th>Usuário</th>
                                <th>Observações</th>
                                <th>Anexos</th>
                                <th>Ações</th>
                            </tr>
                        </thead>
                        <tbody id="historicoFiambre"></tbody>
                    </table>
                    <table class="tabela-maquinas" data-titulo="Tipos de filtro">
                        <thead>
                            <tr>
                                <th>Máquina de sumo</th>
                            </tr>
                            <tr>
                                <th>Data</th>
                                <th>Temperatura</th>
                                <th>Status</th>
                                <th>Manutenção</th>
                                <th>Usuário</th>
                                <th>Observações</th>
                                <th>Anexos</th>
                                <th>Ações</th>
                            </tr>
                        </thead>
                        <tbody id="historicoSumo"></tbody>
                    </table>
                    <table class="tabela-maquinas" data-titulo="Tipos de filtro">
                        <thead>
                            <tr>
                                <th>Máquina de gelo</th>
                            </tr>
                            <tr>
                                <th>Data</th>
                                <th>Temperatura</th>
                                <th>Status</th>
                                <th>Manutenção</th>
                                <th>Usuário</th>
                                <th>Observações</th>
                                <th>Anexos</th>
                                <th>Ações</th>
                            </tr>
                        </thead>
                        <tbody id="historicoGelo"></tbody>
                    </table>
                    <table class="tabela-maquinas" data-titulo="Tipos de filtro">
                        <thead>
                            <tr>
                                <th>Máquina de café</th>
                            </tr>
                            <tr>
                                <th>Data</th>
                                <th>Temperatura</th>
                                <th>Status</th>
                                <th>Manutenção</th>
                                <th>Usuário</th>
                                <th>Observações</th>
                                <th>Anexos</th>
                                <th>Ações</th>
                            </tr>
                        </thead>
                        <tbody id="historicoCafe"></tbody>
                    </table>
                    <table class="tabela-maquinas" data-titulo="Tipos de filtro">
                        <thead>
                            <tr>
                                <th>Pista de gelo</th>
                            </tr>
                            <tr>
                                <th>Data</th>
                                <th>Temperatura</th>
                                <th>Status</th>
                                <th>Manutenção</th>
                                <th>Usuário</th>
                                <th>Observações</th>
                                <th>Anexos</th>
                                <th>Ações</th>
                            </tr>
                        </thead>
                        <tbody id="historicoPista"></tbody>
                    </table>
                    <table class="tabela-maquinas" data-titulo="Tipos de filtro">
                        <thead>
                            <tr>
                                <th>Rechaud</th>
                            </tr>
                            <tr>
                                <th>Data</th>
                                <th>Temperatura</th>
                                <th>Status</th>
                                <th>Manutenção</th>
                                <th>Usuário</th>
                                <th>Observações</th>
                                <th>Anexos</th>
                                <th>Ações</th>
                            </tr>
                        </thead>
                        <tbody id="historicoRechaud"></tbody>
                    </table>
                    <table class="tabela-maquinas" data-titulo="Tipos de filtro">
                        <thead>
                            <tr>
                                <th>Máquina de lavar roupa</th>
                            </tr>
                            <tr>
                                <th>Data</th>
                                <th>Temperatura</th>
                                <th>Status</th>
                                <th>Manutenção</th>
                                <th>Usuário</th>
                                <th>Observações</th>
                                <th>Anexos</th>
                                <th>Ações</th>
                            </tr>
                        </thead>
                        <tbody id="historicoLavar"></tbody>
                    </table>
                    <table class="tabela-maquinas" data-titulo="Tipos de filtro">
                        <thead>
                            <tr>
                                <th>Máquina de secar roupa</th>
                            </tr>
                            <tr>
                                <th>Data</th>
                                <th>Temperatura</th>
                                <th>Status</th>
                                <th>Manutenção</th>
                                <th>Usuário</th>
                                <th>Observações</th>
                                <th>Anexos</th>
                                <th>Ações</th>
                            </tr>
                        </thead>
                        <tbody id="historicoSecar"></tbody>
                    </table>
                </div>
			</div>      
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

    <div id="mensagemStatus" class="toast">
      <div class="save-toast">
        <div class="save-icon">💾</div>
        <span class="save-text">Salvo!</span>
      </div>
    </div>

    <div id="gatman-toast-container"><!-- Popup de Novidades GatMan -->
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
    <script src="js/maquinas.js"></script>
    <script src="js/config.js" defer></script>
  
	<!--Comentar linha abaixo 
    <script src="https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit"></script>-->
    <!--<script src="js/config.js"></script>-->
    <script>ativarOtimizacaoDeImagens({maxDim: 800, quality: 0.7, forceJpeg: true, onlyIfBiggerThanKB: 150});</script>    


            
</body>
</html>