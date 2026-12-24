<?php
require_once "php/verifica_login.php"; 
//require_once "php/verifica_admin.php";
$nivel = $_SESSION['nivel_acesso'] ?? '';
$nome = $_SESSION['usuario_nome'] ?? '';
$quartoSelecionado = max(0, (int)($_GET['quarto'] ?? $_GET['quarto_id'] ?? 0));
$mapaLocaisNaoQuartos = require __DIR__ . '/php/mapa_locais_status.php';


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
<html lang="pt-br">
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
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <link rel="stylesheet" href="css/config.css">
    <link rel="stylesheet" href="css/main.css">
    <link rel="stylesheet" href="css/quartos.css">  
    <link rel="stylesheet" href="https://cdn.datatables.net/3.1.3/css/dataTables.dataTables.css">
    <link rel="stylesheet" href="https://cdn.datatables.net/buttons/4.1.2/css/buttons.dataTables.min.css">
    <link rel="icon" type="image/png" href="favicon.png">
    <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/chartjs-plugin-datalabels"></script>


	<title>HOM - <?php echo $quartoSelecionado ? 'Locais' : 'Status'; ?></title>
</head>
<body class="pagina-quartos-page" data-lang="<?php echo $userPref['language'] ?? 'pt'; ?>"
      data-theme="<?php echo $userPref['theme'] ?? 'light'; ?>">
    <header>
        <div id="infoLinha">
            <span id="dataAtual">Carregando data...</span>
            <span id="clima" style="display: none;">Carregando clima...</span>
        </div>
        <div id="headerHOM"><!--js --></div>
    </header>
	<div id="google_translate_element" style="display: none;"></div>
	<nav id="menuNav" class="menuNav"></nav>
	<main>
        <section id="paginaQuartos" class="pagina-quartos">
            <div class="breadcrumb-hom"></div>
            <div class="cabecalho-pagina">
                <div class="titulo-pagina">
                    <i class="fa-solid fa-bed icone-slide" aria-hidden="true"></i>
                    <div class="titulo-pagina-texto">
                        <h2><?php echo $quartoSelecionado ? 'Locais' : 'Status'; ?></h2>
                        <p><?php echo $quartoSelecionado ? 'Consulte e atualize as condições do local selecionado.' : 'Consulte e acompanhe quartos, casas de banho e outros locais.'; ?></p>
                    </div>
                </div>
                <div class="barra-acoes quartos-acoes-cabecalho">
                    <?php if (!$quartoSelecionado): ?>
                    <a class="btn-novo" id="btnAbrirLocais" href="quartos.php?quarto=101" title="Abrir o quarto 101"><span class="quartos-locais-icone-desktop" aria-hidden="true">＋</span><i class="fa-solid fa-door-open quartos-locais-icone-mobile" aria-hidden="true"></i> Locais</a>
                    <?php endif; ?>
                <?php if ($nivel === 'admin'): ?>
                    <?php if ($quartoSelecionado >= 100): ?>
                    <button type="button" class="btn-novo" id="btnAbrirEdicaoGrupo" title="Alterar o status de vários quartos"><span aria-hidden="true">＋</span> Edição grupo</button>
                    <?php endif; ?>
                <?php endif; ?>
                </div>
            </div>
            <div class="seletor quartos-seletor-local" id="seletor" style="display: <?php echo $quartoSelecionado ? 'flex' : 'none'; ?>">
                <label for="quartoSelect">Local:</label>
	            <select id="quartoSelect">
                <option value="">Selecione o quarto</option>
                <!-- 1º Andar -->
                <option value="101" <?php echo $quartoSelecionado === 101 ? 'selected' : ''; ?>>101</option>
                <option value="102">102</option>
                <option value="103">103</option>
                <option value="104">104</option>
                <option value="105">105</option>
                <option value="113">113</option>
                <option value="114">114</option>
                <option value="115">115</option>
                <option value="116">116</option>
                <option value="117">117</option>
                
                <!-- 2º Andar -->
                <option value="201">201</option>
                <option value="202">202</option>
                <option value="203">203</option>
                <option value="204">204</option>
                <option value="205">205</option>
                <option value="206">206</option>
                <option value="207">207</option>
                <option value="208">208</option>
                <option value="209">209</option>
                <option value="210">210</option>
                <option value="211">211</option>
                <option value="212">212</option>
                <option value="213">213</option>
                <option value="214">214</option>
                <option value="215">215</option>
                <option value="216">216</option>
                <option value="217">217</option>
                
                <!-- 3º Andar -->
                <option value="301">301</option>
                <option value="302">302</option>
                <option value="303">303</option>
                <option value="304">304</option>
                <option value="305">305</option>
                <option value="306">306</option>
                <option value="307">307</option>
                <option value="308">308</option>
                <option value="309">309</option>
                <option value="310">310</option>
                <option value="311">311</option>
                <option value="312">312</option>
                
                <!-- 4º Andar -->
                <option value="401">401</option>
                <option value="402">402</option>
                <option value="403">403</option>
                <option value="404">404</option>
                <option value="405">405</option>
                <option value="406">406</option>
                <option value="407">407</option>
                <option value="408">408</option>
                <option value="409">409</option>
                <option value="410">410</option>
                <option value="411">411</option>
                <option value="412">412</option>
                
                <!-- 5º Andar -->
                <option value="501">501</option>
                <option value="502">502</option>
                <option value="503">503</option>
                <option value="504">504</option>
                <option value="505">505</option>
                <option value="506">506</option>
                <option value="507">507</option>
                <option value="508">508</option>
                <option value="509">509</option>
                <option value="510">510</option>
                <option value="511">511</option>
                <option value="512">512</option>
                
                <!-- 6º Andar -->
                <option value="601">601</option>
                <option value="602">602</option>
                <option value="603">603</option>
                <option value="604">604</option>
                <option value="605">605</option>
                <option value="606">606</option>
                <option value="607">607</option>
                <option value="608">608</option>
                <?php for ($andarLocal = 0; $andarLocal <= 6; $andarLocal++): ?>
                    <optgroup label="Outros locais — <?php echo $andarLocal === 0 ? 'Térreo' : $andarLocal . 'º piso'; ?>">
                        <?php foreach ($mapaLocaisNaoQuartos as $codigoLocal => $dadosLocal): ?>
                            <?php if ($dadosLocal['andar'] === $andarLocal): ?>
                                <option value="<?php echo $codigoLocal; ?>" <?php echo $quartoSelecionado === $codigoLocal ? 'selected' : ''; ?>><?php echo htmlspecialchars($dadosLocal['nome'], ENT_QUOTES, 'UTF-8'); ?></option>
                            <?php endif; ?>
                        <?php endforeach; ?>
                    </optgroup>
                <?php endfor; ?>
            </select>
            </div>
            <?php if ($nivel === 'admin'): ?>
            <div id="modalEdicaoGrupo" class="modal-hom quartos-modal-edicao-grupo" hidden aria-hidden="true">
                <section class="modal-hom-conteudo" role="dialog" aria-modal="true" aria-labelledby="tituloModalEdicaoGrupo">
                    <header class="modal-hom-header"><div><h3 id="tituloModalEdicaoGrupo">Edição grupo</h3><p>Selecione o status, o item e os quartos que deseja atualizar.</p></div><button type="button" class="modal-hom-fechar" data-fechar-edicao-grupo aria-label="Fechar">×</button></header>
                    <div class="modal-hom-body">
                        <div id="formStatus" class="secao-manutencao">
                            <div class="mini-form">
                                <button type="button" class="btn-status" data-status="novo" style="background:#3498db; color:#fff;">Novo</button>
                                <button type="button" class="btn-status" data-status="bom" style="background:#2ecc71; color:#fff;">Bom</button>
                                <button type="button" class="btn-status" data-status="ruim" style="background:#f1c40f; color:#000;">Ruim</button>
                                <select id="selectSubitem"><option value="">-- Escolher subitem --</option></select>
                                <button type="button" id="salvarStatus" class="btn-novo"><i class="fa-solid fa-floppy-disk" aria-hidden="true"></i> Salvar alterações</button>
                            </div>
                            <div id="edicaoStatus" class="quartos-edicao-grade"></div>
                        </div>
                    </div>
                </section>
            </div>
            <?php endif; ?>
        <!-- Modo exibição -->
            <div id="formExibicao" class="secao-manutencao" style="display: <?php echo $quartoSelecionado ? 'block' : 'none'; ?>;" >
                <div id="cabecalhoQuarto" class="cabecalho-quarto"></div>

                <div id="visualizacaoQuarto"></div>
            </div>
        <!-- Modo lista de status -->
            <div id="listaStatus" class="secao-manutencao" style="display: <?php echo $quartoSelecionado ? 'none' : 'block'; ?>;">
            </div>
        <!-- Modo edição -->
            <div id="formEdicao" class="secao-manutencao" style="display:none;">
                <div id="edicaoTemplate" style="margin-top: 50px;">

                    <h3 id= "divisor-edicao"class="divisor">Formulário de Edição</h3><br>
                </div>

                <!-- quartos-->
                <section>
                    <form id="formularioInspecao" method="post" enctype="multipart/form-data" action="seu_script.php" style="display:none;">
                        <div class="controle-quarto">
                            <label for="room_edit"></label>
                            <select id="room_edit" name="room_edit" required>
                                <option value="">Selecione o quarto</option>
                                <!-- 1º Andar -->
                                <option value="101">101</option>
                                <option value="102">102</option>
                                <option value="103">103</option>
                                <option value="104">104</option>
                                <option value="105">105</option>
                                <option value="113">113</option>
                                <option value="114">114</option>
                                <option value="115">115</option>
                                <option value="116">116</option>
                                <option value="117">117</option>
                                
                                <!-- 2º Andar -->
                                <option value="201">201</option>
                                <option value="202">202</option>
                                <option value="203">203</option>
                                <option value="204">204</option>
                                <option value="205">205</option>
                                <option value="206">206</option>
                                <option value="207">207</option>
                                <option value="208">208</option>
                                <option value="209">209</option>
                                <option value="210">210</option>
                                <option value="211">211</option>
                                <option value="212">212</option>
                                <option value="213">213</option>
                                <option value="214">214</option>
                                <option value="215">215</option>
                                <option value="216">216</option>
                                <option value="217">217</option>
                                
                                <!-- 3º Andar -->
                                <option value="301">301</option>
                                <option value="302">302</option>
                                <option value="303">303</option>
                                <option value="304">304</option>
                                <option value="305">305</option>
                                <option value="306">306</option>
                                <option value="307">307</option>
                                <option value="308">308</option>
                                <option value="309">309</option>
                                <option value="310">310</option>
                                <option value="311">311</option>
                                <option value="312">312</option>
                                
                                <!-- 4º Andar -->
                                <option value="401">401</option>
                                <option value="402">402</option>
                                <option value="403">403</option>
                                <option value="404">404</option>
                                <option value="405">405</option>
                                <option value="406">406</option>
                                <option value="407">407</option>
                                <option value="408">408</option>
                                <option value="409">409</option>
                                <option value="410">410</option>
                                <option value="411">411</option>
                                <option value="412">412</option>
                                
                                <!-- 5º Andar -->
                                <option value="501">501</option>
                                <option value="502">502</option>
                                <option value="503">503</option>
                                <option value="504">504</option>
                                <option value="505">505</option>
                                <option value="506">506</option>
                                <option value="507">507</option>
                                <option value="508">508</option>
                                <option value="509">509</option>
                                <option value="510">510</option>
                                <option value="511">511</option>
                                <option value="512">512</option>
                                
                                <!-- 6º Andar -->
                                <option value="601">601</option>
                                <option value="602">602</option>
                                <option value="603">603</option>
                                <option value="604">604</option>
                                <option value="605">605</option>
                                <option value="606">606</option>
                                <option value="607">607</option>
                                <option value="608">608</option>
                            </select>
                        </div>
                    </form>

                    <figure></figure>
                        <div id="reformaBloqueio">
                            <label for="reformaSelect"><strong><i class="fa-solid fa-paint-roller"></i>Reforma:</strong></label>
                                <select id="reformaSelect" name="reforma" required onchange="toggleDataReforma(this.value)">
                                    <option value="nao">Não</option>
                                    <option value="sim">Sim</option>
                                </select>

                                <div id="containerDataReforma" style="display:none;">
                                    <input type="date" id="dataReforma" name="data_reforma">
                                    <button type="button" onclick="salvarReforma()">Salvar</button>
                                </div>

                            <label for="bloqueioSelect"><strong>🔒 Bloqueio:</strong></label>
                            <select id="bloqueioSelect" onchange="toggleDataBloqueio(this.value)">
                                <option value="">Selecione</option>
                                <option value="sim">Sim</option>
                                <option value="nao">Não</option>
                                </select>

                                <div id="containerDataBloqueio" style="display: none;">
                                <label for="dataBloqueio"><strong>Data do desbloqueio:</strong></label>
                                <input type="date" id="dataBloqueio">

                                <label for="bloqueioTextArea"><strong>Motivo:</strong></label>
                                <textarea id="bloqueioTextArea" placeholder="Descreva o motivo do bloqueio..."></textarea>
                                </div>

                                <button id="btnSalvarBloqueio" onclick="salvarBloqueio()" style="display: none;">Salvar</button>
                        </div>

                    	<h2>📸 Foto Geral do Quarto</h2>
                            <form id="formFotoCapa" enctype="multipart/form-data">
                                <input type="hidden" name="quarto_id" value="room_edit">

                                <input type="file" name="foto1" onchange="previewImage(event, 'img-capa')">
                                <img id="img-capa" src="default.jpg" style="max-width:150px; border:1px solid #ccc; border-radius:8px;"><br>

                                <button type="button" onclick="salvarItem('formFotoCapa', 'foto', 'cabecalho', 'capa')">Salvar</button>
                            </form>

                        <h2 class="quarto-cb-titulo">Quarto</h2>
                            <fieldset>
                                <legend>Porta</legend>
                                    <form id="formPortaQuarto" enctype="multipart/form-data">
                                        <input type="hidden" name="quarto_id" value="room_edit">
                                        
                                        <fieldset>
                                            <legend>Condições gerais</legend>
                                            
                                            <!-- Fotos -->



                                            
                                            <!-- Campos -->

                                            <label for="pinturaPorta">Pintura:</label>
                                                <select id="pinturaPorta" name="pintura" required>
                                                    <option value="sim">Sim</option>
                                                    <option value="nao">Não</option>
                                                </select>
                                            
                                            <label for="observacoesPorta">Observações:</label>
                                            <textarea id="observacoesPorta" name="observacoes" rows="3"></textarea>

                                            <button type="button" onclick="salvarItem('formPortaQuarto', 'quarto', 'porta', 'condicoes')">Salvar</button>
                                        </fieldset>
                                    </form>

                                    <form id="formGuarnicoesQuarto" enctype="multipart/form-data">
                                        <input type="hidden" name="quarto_id" value="room_edit">

                                        <fieldset>
                                            <legend>Guarnições</legend>

                                            <label for="statusGuarnicoes">Status:</label>
                                            <select id="statusGuarnicoes" name="status">
                                                <option value="novo">Novo</option>
                                                <option value="bom">Bom</option>
                                                <option value="ruim">Ruim</option>
                                                <option value="manutencao">Atenção necessária</option>
                                            </select>

                                            <label for="pinturaGuarnicoes">Pintura:</label>
                                            <select id="pinturaGuarnicoes" name="pintura">
                                                <option value="sim">Sim</option>
                                                <option value="não">Não</option>
                                            </select>

                                            <label for="obsGuarnicoes">Observações:</label>
                                            <textarea id="obsGuarnicoes" name="observacoes"></textarea>

                                            <button type="button" onclick="salvarItem('formGuarnicoesQuarto', 'quarto', 'porta', 'guarnicoes')">Salvar</button>
                                        </fieldset>
                                    </form>

                                    <form id="formFechaduraQuarto" enctype="multipart/form-data">
                                        <input type="hidden" name="quarto_id" value="room_edit">

                                        <fieldset>
                                            <legend>Fechadura</legend>

                                            <label for="statusFechadura">Status:</label>
                                            <select id="statusFechadura" name="status">
                                                <option value="novo">Novo</option>
                                                <option value="bom">Bom</option>
                                                <option value="ruim">Ruim</option>
                                                <option value="manutencao">Atenção necessária</option>
                                            </select>

                                            <label for="obsFechadura">Observações:</label>
                                            <textarea id="obsFechadura" name="observacoes"></textarea>

                                            <button type="button" onclick="salvarItem('formFechaduraQuarto', 'quarto', 'porta', 'fechadura')">Salvar</button>
                                        </fieldset>
                                    </form>

                                    <form id="formMacanetasQuarto" enctype="multipart/form-data">
                                        <input type="hidden" name="quarto_id" value="room_edit">

                                        <fieldset>
                                            <legend>Maçanetas</legend>

                                            <label for="statusMacanetas">Status:</label>
                                            <select id="statusMacanetas" name="status">
                                                <option value="novo">Novo</option>
                                                <option value="bom">Bom</option>
                                                <option value="ruim">Ruim</option>
                                                <option value="manutencao">Atenção necessária</option>
                                            </select>

                                            <label for="obsMacanetas">Observações:</label>
                                            <textarea id="obsMacanetas" name="observacoes"></textarea>

                                            <button type="button" onclick="salvarItem('formMacanetasQuarto', 'quarto', 'porta', 'macanetas')">Salvar</button>
                                        </fieldset>
                                    </form>

                                    <form id="formDobradicasQuarto" enctype="multipart/form-data">
                                        <input type="hidden" name="quarto_id" value="room_edit">
                                        <fieldset><legend>Dobradiças</legend>
                                            <label>Status:</label><select name="status"><option value="novo">Novo</option><option value="bom">Bom</option><option value="ruim">Ruim</option><option value="manutencao">Atenção necessária</option></select>
                                            <label>Observações:</label><textarea name="observacoes"></textarea>
                                            <button type="button" onclick="salvarItem('formDobradicasQuarto', 'quarto', 'porta', 'dobradicas')">Salvar</button>
                                        </fieldset>
                                    </form>

                                    <form id="formPilhasQuarto" enctype="multipart/form-data">
                                        <input type="hidden" name="quarto_id" value="room_edit">

                                        <fieldset>
                                            <legend>Pilhas (AA)</legend>

                                            <label for="statusPilhas">Status:</label>
                                            <select id="statusPilhas" name="status">
                                                <option value="novo">Novo</option>
                                                <option value="bom">Bom</option>
                                                <option value="ruim">Ruim</option>
                                                <option value="manutencao">Atenção necessária</option>
                                            </select>

                                            <label for="obsPilhas">Observações:</label>
                                            <textarea id="obsPilhas" name="observacoes"></textarea>

                                            <button type="button" onclick="salvarItem('formPilhasQuarto', 'quarto', 'porta', 'pilhas')">Salvar</button>
                                        </fieldset>
                                    </form>
                            </fieldset>
                            <fieldset>
                                <legend>Parede</legend>    
                                    <form id="formParedeQuarto" enctype="multipart/form-data">
                                        <input type="hidden" name="quarto_id" value="room_edit">
                                        
                                        <fieldset>
                                            <legend>Condições gerais</legend>
                                            
                                            <!-- Fotos -->



                                            
                                            <!-- Campos -->
                                            
                                            <label for="pinturaParede">Pintura:</label>
                                            <select id="pinturaParede" name="pintura" required>
                                                <option value="sim">Sim</option>
                                                <option value="nao">Não</option>
                                            </select>
                                            
                                            <label for="observacoesParede">Observações:</label>
                                            <textarea id="observacoesParede" name="observacoes" rows="3"></textarea>

                                            <button type="button" onclick="salvarItem('formParedeQuarto', 'quarto', 'parede', 'condicoes')">Salvar</button>
                                        </fieldset>
                                    </form>

                                    <form id="formInterruptoresQuarto" enctype="multipart/form-data">
                                        <input type="hidden" name="quarto_id" value="room_edit">

                                        <fieldset>
                                            <legend>Interruptores</legend>

                                            <label for="statusInterruptores">Status:</label>
                                            <select id="statusInterruptores" name="status">
                                                <option value="novo">Novo</option>
                                                <option value="bom">Bom</option>
                                                <option value="ruim">Ruim</option>
                                                <option value="manutencao">Atenção necessária</option>
                                            </select>

                                            <label for="obsInterruptores">Observações:</label>
                                            <textarea id="obsInterruptores" name="observacoes"></textarea>

                                            <button type="button" onclick="salvarItem('formInterruptoresQuarto', 'quarto', 'parede', 'interruptores')">Salvar</button>
                                        </fieldset>
                                    </form>

                                    <form id="formCabidesQuarto" enctype="multipart/form-data">
                                        <input type="hidden" name="quarto_id" value="room_edit">

                                        <fieldset>
                                            <legend>Cabides</legend>

                                            <input type="file" name="foto1" onchange="previewImage(event, 'img-cabides')">
                                            <img id="img-cabides" src="default.jpg" style="max-width:100px;"><br>

                                            <label for="statusCabides">Status:</label>
                                            <select id="statusCabides" name="status">
                                                <option value="novo">Novo</option>
                                                <option value="bom">Bom</option>
                                                <option value="ruim">Ruim</option>
                                                <option value="manutencao">Atenção necessária</option>
                                            </select>

                                            <label for="obsCabides">Observações:</label>
                                            <textarea id="obsCabides" name="observacoes"></textarea>

                                            <button type="button" onclick="salvarItem('formCabidesQuarto', 'quarto', 'parede', 'cabides')">Salvar</button>
                                        </fieldset>
                                    </form>

                                    <form id="formEspelhoQuarto" enctype="multipart/form-data">
                                        <input type="hidden" name="quarto_id" value="room_edit">

                                        <fieldset>
                                            <legend>Espelho</legend>

                                            <input type="file" name="foto1" onchange="previewImage(event, 'img-espelho')">
                                            <img id="img-espelho" src="default.jpg" style="max-width:100px;"><br>

                                            <label for="statusEspelho">Status:</label>
                                            <select id="statusEspelho" name="status">
                                                <option value="novo">Novo</option>
                                                <option value="bom">Bom</option>
                                                <option value="ruim">Ruim</option>
                                                <option value="manutencao">Atenção necessária</option>
                                            </select>

                                            <label for="obsEspelho">Observações:</label>
                                            <textarea id="obsEspelho" name="observacoes"></textarea>

                                            <button type="button" onclick="salvarItem('formEspelhoQuarto', 'quarto', 'parede', 'espelho')">Salvar</button>
                                        </fieldset>
                                    </form>

                                    <form id="formArCondicionadoQuarto" enctype="multipart/form-data">
                                        <input type="hidden" name="quarto_id" value="room_edit">

                                        <fieldset>
                                            <legend>Ar Condicionado</legend>

                                            <label for="statusArCondicionado">Status:</label>
                                            <select id="statusArCondicionado" name="status">
                                                <option value="novo">Novo</option>
                                                <option value="bom">Bom</option>
                                                <option value="ruim">Ruim</option>
                                                <option value="manutencao">Atenção necessária</option>
                                            </select>

                                            <label for="obsArCondicionado">Observações:</label>
                                            <textarea id="obsArCondicionado" name="observacoes"></textarea>

                                            <button type="button" onclick="salvarItem('formArCondicionadoQuarto', 'quarto', 'parede', 'ar_condicionado')">Salvar</button>
                                        </fieldset>
                                    </form>

                                    <form id="formGrelhaArCondicionadoQuarto" enctype="multipart/form-data">
                                        <input type="hidden" name="quarto_id" value="room_edit">

                                        <fieldset>
                                            <legend>Grelha A/C</legend>

                                            <input type="file" name="foto1" onchange="previewImage(event, 'img-grelhaAr')">
                                            <img id="img-grelhaAr" src="default.jpg" style="max-width:100px;"><br>

                                            <input type="file" name="foto1" onchange="previewImage(event, 'img-grelhaAr2')">
                                            <img id="img-grelhaAr2" src="default.jpg" style="max-width:100px;"><br>

                                            <label for="statusGrelhaAr">Status:</label>
                                            <select id="statusGrelhaAr" name="status">
                                                <option value="novo">Novo</option>
                                                <option value="bom">Bom</option>
                                                <option value="ruim">Ruim</option>
                                                <option value="manutencao">Atenção necessária</option>
                                            </select>

                                            <label for="obsGrelhaAr">Observações:</label>
                                            <textarea id="obsGrelhaAr" name="observacoes"></textarea>
                                            
                                            <button type="button" onclick="salvarItem('formGrelhaArCondicionadoQuarto', 'quarto', 'parede', 'grelha')">Salvar</button>
                                        </fieldset>
                                    </form>

                                    <form id="formTampasQuarto" enctype="multipart/form-data">
                                        <input type="hidden" name="quarto_id" value="room_edit">

                                        <fieldset>
                                            <legend>Tampas</legend>

                                            <label for="statusTampas">Status:</label>
                                            <select id="statusTampas" name="status">
                                                <option value="novo">Novo</option>
                                                <option value="bom">Bom</option>
                                                <option value="ruim">Ruim</option>
                                                <option value="manutencao">Atenção necessária</option>
                                            </select>

                                            <label for="pinturaTampas">Pintura:</label>
                                            <select id="pinturaTampas" name="pintura" required>
                                                <option value="sim">Sim</option>
                                                <option value="nao">Não</option>
                                            </select>

                                            <label for="obsTampas">Observações:</label>
                                            <textarea id="obsTampas" name="observacoes"></textarea>

                                            <button type="button" onclick="salvarItem('formTampasQuarto', 'quarto', 'parede', 'tampas')">Salvar</button>
                                        </fieldset>
                                    </form>

                                    <form id="formVaraoCortinasQuarto" enctype="multipart/form-data">
                                        <input type="hidden" name="quarto_id" value="room_edit">

                                        <fieldset>
                                            <legend>Varão e Cortinas</legend>

                                            <input type="file" name="foto1" onchange="previewImage(event, 'img-varao')">
                                            <img id="img-varao" src="default.jpg" style="max-width:100px;"><br>

                                            <label for="statusVaraoCortinas">Status:</label>
                                            <select id="statusVaraoCortinas" name="status">
                                                <option value="novo">Novo</option>
                                                <option value="bom">Bom</option>
                                                <option value="ruim">Ruim</option>
                                                <option value="manutencao">Atenção necessária</option>
                                            </select>

                                            <label for="obsVaraoCortinas">Observações:</label>
                                            <textarea id="obsVaraoCortinas" name="observacoes"></textarea>

                                            <button type="button" onclick="salvarItem('formVaraoCortinasQuarto', 'quarto', 'parede', 'varao_cortinas')">Salvar</button>
                                        </fieldset>
                                    </form>

                                    <form id="formTomadasQuarto" enctype="multipart/form-data">
                                        <input type="hidden" name="quarto_id" value="room_edit">

                                        <fieldset>
                                            <legend>Tomadas</legend>

                                            <label for="fotoTomadas">Foto:</label>
                                            <input type="file" id="fotoTomadas" name="foto1">

                                            <label for="statusTomadas">Status:</label>
                                            <select id="statusTomadas" name="status">
                                                <option value="novo">Novo</option>
                                                <option value="bom">Bom</option>
                                                <option value="ruim">Ruim</option>
                                                <option value="manutencao">Atenção necessária</option>
                                            </select>

                                            <label for="obsTomadas">Observações:</label>
                                            <textarea id="obsTomadas" name="observacoes"></textarea>

                                            <button type="button" onclick="salvarItem('formTomadasQuarto', 'quarto', 'parede', 'tomadas')">Salvar</button>
                                        </fieldset>
                                    </form>

                                    <form id="formQuadroLuzQuarto" enctype="multipart/form-data">
                                        <input type="hidden" name="quarto_id" value="room_edit">

                                        <fieldset>
                                            <legend>Quadro de Luz</legend>
                                                    
                                            <input type="file" name="foto1" onchange="previewImage(event, 'img-quadro_luz')">
                                            <img id="img-quadro_luz" src="default.jpg" style="max-width:100px;"><br>

                                            <label for="statusQuadroLuz">Status:</label>
                                            <select id="statusQuadroLuz" name="status">
                                                <option value="novo">Novo</option>
                                                <option value="bom">Bom</option>
                                                <option value="ruim">Ruim</option>
                                                <option value="manutencao">Atenção necessária</option>
                                            </select>

                                            <label for="obsQuadroLuz">Observações:</label>
                                            <textarea id="obsQuadroLuz" name="observacoes"></textarea>

                                            <button type="button" onclick="salvarItem('formQuadroLuzQuarto', 'quarto', 'parede', 'quadro_luz')">Salvar</button>
                                        </fieldset>
                                    </form>

                                
                            
                            </fieldset>
                            <fieldset>
                                <legend>Janelas</legend>
                                    <form id="formJanelasQuarto" enctype="multipart/form-data">
                                        <input type="hidden" name="quarto_id" value="room_edit">

                                        <fieldset>
                                            <legend>Condições gerais</legend>
                                            






                                            <label for="pinturaJanelas">Pintura:</label>
                                                <select id="pinturaJanelas" name="pintura" required>
                                                    <option value="sim">Sim</option>
                                                    <option value="nao">Não</option>
                                                </select>
                                            
                                            <label for="obsJanelas">Observações:</label>
                                            <textarea id="obsJanelas" name="observacoes"></textarea>

                                            <button type="button" onclick="salvarItem('formJanelasQuarto', 'quarto','janelas','condicoes')">Salvar</button>
                                        </fieldset>
                                    </form>

                                    <form id="formTravasQuarto" enctype="multipart/form-data">
                                        <input type="hidden" name="quarto_id" value="room_edit">

                                        <fieldset>
                                            <legend>Travas</legend>

                                            <label for="statusTravas">Status:</label>
                                            <select id="statusTravas" name="status">
                                                <option value="novo">Novo</option>
                                                <option value="bom">Bom</option>
                                                <option value="ruim">Ruim</option>
                                                <option value="manutencao">Atenção necessária</option>
                                            </select>

                                            <label for="obsTravas">Observações:</label>
                                            <textarea id="obsTravas" name="observacoes"></textarea>

                                            <button type="button" onclick="salvarItem('formTravasQuarto', 'quarto', 'janelas', 'travas')">Salvar</button>
                                        </fieldset>
                                    </form>
                                            
                                    <form id="formVedacaoQuarto" enctype="multipart/form-data">
                                        <input type="hidden" name="quarto_id" value="room_edit">

                                        <fieldset>
                                            <legend>Vedação/Silicone</legend>

                                            <label for="statusVedacao">Status:</label>
                                            <select id="statusVedacao" name="status">
                                                <option value="novo">Novo</option>
                                                <option value="bom">Bom</option>
                                                <option value="ruim">Ruim</option>
                                                <option value="manutencao">Atenção necessária</option>
                                            </select>

                                            <label for="obsVedacao">Observações:</label>
                                            <textarea id="obsVedacao" name="observacoes"></textarea>

                                            <button type="button" onclick="salvarItem('formVedacaoQuarto', 'quarto', 'janelas', 'vedacao')">Salvar</button>
                                        </fieldset>
                                    </form>

                                    <form id="formVarandaQuarto" enctype="multipart/form-data">
                                        <input type="hidden" name="quarto_id" value="room_edit">

                                        <fieldset>
                                            <legend>Varanda</legend>

                                            <label for="statusVaranda">Status:</label>
                                            <select id="statusVaranda" name="status">
                                                <option value="na">N/A</option>
                                                <option value="bom">Bom</option>
                                                <option value="ruim">Ruim</option>
                                                <option value="manutencao">Atenção necessária</option>
                                            </select>

                                            <label for="obsVaranda">Observações:</label>
                                            <textarea id="obsVaranda" name="observacoes"></textarea>

                                            <button type="button" onclick="salvarItem('formVarandaQuarto', 'quarto', 'janelas', 'varanda')">Salvar</button>
                                        </fieldset>
                                    </form>

                                    <form id="formCorrimaoVerdeQuarto" enctype="multipart/form-data">
                                        <input type="hidden" name="quarto_id" value="room_edit">

                                        <fieldset>
                                            <legend>Corrimão Verde</legend>

                                            <label for="statusCorrimaoVerde">Status:</label>
                                            <select id="statusCorrimaoVerde" name="status">
                                                <option value="na">N/A</option>
                                                <option value="bom">Bom</option>
                                                <option value="ruim">Ruim</option>
                                                <option value="manutencao">Atenção necessária</option>
                                            </select>

                                            <label for="obsCorrimaoVerde">Observações:</label>
                                            <textarea id="obsCorrimaoVerde" name="observacoes"></textarea>

                                            <button type="button" onclick="salvarItem('formCorrimaoVerdeQuarto', 'quarto', 'janelas', 'corrimao_verde')">Salvar</button>
                                        </fieldset>
                                    </form>
                            </fieldset>
                            <fieldset>
                                <legend>Luzes</legend>
                                    <form id="formLuzesQuarto" enctype="multipart/form-data">
                                        <input type="hidden" name="quarto_id" value="room_edit">

                                        <fieldset>
                                            <legend>Condições gerais</legend>

                                            <input type="file" name="foto1" onchange="previewImage(event, 'img-luzes')">
                                            <img id="img-luzes" src="default.jpg" style="max-width:100px;"><br>

                                            <label for="obsLuzes">Observações:</label>
                                            <textarea id="obsLuzes" name="observacoes"></textarea>

                                            <button type="button" onclick="salvarItem('formLuzesQuarto', 'quarto', 'luzes','condicoes')">Salvar</button>
                                        </fieldset>
                                    </form>

                                    <form id="formFotoLuzQuarto" enctype="multipart/form-data">
                                        <input type="hidden" name="quarto_id" value="room_edit">

                                        <fieldset>
                                            <legend>Foto</legend>

                                            <label for="statusFotoLuz">Status:</label>
                                            <select id="statusFotoLuz" name="status">
                                                <option value="novo">Novo</option>
                                                <option value="bom">Bom</option>
                                                <option value="ruim">Ruim</option>
                                                <option value="manutencao">Atenção necessária</option>
                                            </select>
                                            
                                            <label for="qtdeFoto">Quantidade de luzes funcionando:</label>
                                            <select id="qtdeFoto" name= "quantidade_funcionando">
                                                <option value= "0">0</option>
                                                <option value= "1">1</option>
                                                <option value= "2">2</option>
                                                <option value= "3">3</option>
                                                <option value= "4">4</option>
                                                <option value= "5">5</option>
                                                <option value= "6">6</option>
                                                <option value= "7">7</option>
                                                <option value= "8">8</option>
                                            </select>
                                            
                                            <label for="obsFotoLuz">Observações:</label>
                                            <textarea id="obsFotoLuz" name="observacoes"></textarea>

                                            <button type="button" onclick="salvarItem('formFotoLuzQuarto', 'quarto', 'luzes', 'foto_Luz')">Salvar</button>
                                        </fieldset>
                                    </form>

                                    <form id="formTopoQuarto" enctype="multipart/form-data">
                                        <input type="hidden" name="quarto_id" value="room_edit">

                                        <fieldset>
                                            <legend>Topo</legend>

                                            <label for="statusTopo">Status:</label>
                                            <select id="statusTopo" name="status">
                                                <option value="novo">Novo</option>
                                                <option value="bom">Bom</option>
                                                <option value="ruim">Ruim</option>
                                                <option value="manutencao">Atenção necessária</option>
                                            </select>
                                            
                                            <label for="qtdeTopo">Quantidade de luzes funcionando:</label>
                                            <select id="qtdeTopo" name= "quantidade_funcionando">
                                                <option value= "0">0</option>
                                                <option value= "1">1</option>
                                                <option value= "2">2</option>
                                                <option value= "3">3</option>
                                            </select>

                                            <label for="obsTopo">Observações:</label>
                                            <textarea id="obsTopo" name="observacoes"></textarea>

                                            <button type="button" onclick="salvarItem('formTopoQuarto', 'quarto', 'luzes', 'topo')">Salvar</button>
                                        </fieldset>
                                    </form>

                                    <form id="formLeituraQuarto" enctype="multipart/form-data">
                                        <input type="hidden" name="quarto_id" value="room_edit">

                                        <fieldset>
                                            <legend>Leitura</legend>

                                            <label for="statusLeitura">Status:</label>
                                            <select id="statusLeitura" name="status">
                                                <option value="novo">Novo</option>
                                                <option value="bom">Bom</option>
                                                <option value="ruim">Ruim</option>
                                                <option value="manutencao">Atenção necessária</option>
                                            </select>
                                            
                                            <label for="qtdeLeitura">Quantidade de luzes funcionando:</label>
                                            <select id="qtdeLeitura" name= "quantidade_funcionando">
                                                <option value= "0">0</option>
                                                <option value= "1">1</option>
                                                <option value= "2">2</option>
                                            </select>

                                            <label for="obsLeitura">Observações:</label>
                                            <textarea id="obsLeitura" name="observacoes"></textarea>

                                            <label for="fotoLeitura">Foto:</label>
                                            <input type="file" id="fotoLeitura" name="foto1">

                                            <button type="button" onclick="salvarItem('formLeituraQuarto', 'quarto', 'luzes', 'leitura')">Salvar</button>
                                        </fieldset>
                                    </form>

                                    <form id="formNoturnaQuarto" enctype="multipart/form-data">
                                        <input type="hidden" name="quarto_id" value="room_edit">

                                        <fieldset>
                                            <legend>Noturna</legend>

                                            <input type="file" name="foto1" onchange="previewImage(event, 'img-noturna')">
                                            <img id="img-noturna" src="default.jpg" style="max-width:100px;"><br>

                                            <label for="statusNoturna">Status:</label>
                                            <select id="statusNoturna" name="status">
                                                <option value="novo">Novo</option>
                                                <option value="bom">Bom</option>
                                                <option value="ruim">Ruim</option>
                                                <option value="manutencao">Atenção necessária</option>
                                            </select>

                                            <label for="obsNoturna">Observações:</label>
                                            <textarea id="obsNoturna" name="observacoes"></textarea>

                                            <button type="button" onclick="salvarItem('formNoturnaQuarto', 'quarto', 'luzes', 'noturna')">Salvar</button>
                                        </fieldset>
                                    </form>

                                    <form id="formMesaQuarto" enctype="multipart/form-data">
                                        <input type="hidden" name="quarto_id" value="room_edit">

                                        <fieldset>
                                            <legend>Mesa</legend>

                                            <input type="file" name="foto1" onchange="previewImage(event, 'img-mesa')">
                                            <img id="img-mesa" src="default.jpg" style="max-width:100px;"><br>

                                            <label for="statusMesa">Status:</label>
                                            <select id="statusMesa" name="status">
                                                <option value="novo">Novo</option>
                                                <option value="bom">Bom</option>
                                                <option value="ruim">Ruim</option>
                                                <option value="manutencao">Atenção necessária</option>
                                            </select>

                                            <label for="obsMesa">Observações:</label>
                                            <textarea id="obsMesa" name="observacoes"></textarea>

                                            <button type="button" onclick="salvarItem('formMesaQuarto', 'quarto', 'luzes', 'mesa')">Salvar</button>
                                        </fieldset>
                                    </form>

                                    <form id="formVerdeQuarto" enctype="multipart/form-data">
                                        <input type="hidden" name="quarto_id" value="room_edit">

                                        <fieldset>
                                            <legend>Verde</legend>

                                            <input type="file" name="foto1" onchange="previewImage(event, 'img-verde')">    
                                            <img id="img-verde" src="default.jpg" style="max-width:100px;"><br>

                                            <label for="statusVerde">Status:</label>
                                            <select id="statusVerde" name="status">
                                                <option value="novo">Novo</option>
                                                <option value="bom">Bom</option>
                                                <option value="ruim">Ruim</option>
                                                <option value="manutencao">Atenção necessária</option>
                                            </select>
                                            
                                            <label for="qtdeVerde">Quantidade de luzes funcionando:</label>
                                            <select id="qtdeVerde" name= "quantidade_funcionando">
                                                <option value= "0">0</option>
                                                <option value= "1">1</option>
                                                <option value= "2">2</option>
                                                <option value= "3">3</option>
                                            </select>

                                            <label for="obsVerde">Observações:</label>
                                            <textarea id="obsVerde" name="observacoes"></textarea>

                                            <button type="button" onclick="salvarItem('formVerdeQuarto', 'quarto', 'luzes', 'verde')">Salvar</button>
                                        </fieldset>
                                    </form>

                            </fieldset>
                            <fieldset>
                                <legend>Piso</legend>
                                    <form id="formPisoQuarto" enctype="multipart/form-data">
                                        <input type="hidden" name="quarto_id" value="room_edit">

                                        <fieldset>
                                            <legend>Condições gerais</legend>

                                            <input type="file" name="foto1" onchange="previewImage(event, 'img-piso')">    
                                            <img id="img-piso" src="default.jpg" style="max-width:100px;"><br>

                                            <label for="obsPiso">Observações:</label>
                                            <textarea id="obsPiso" name="observacoes"></textarea>

                                            <button type="button" onclick="salvarItem('formPisoQuarto', 'quarto', 'piso','condicoes')">Salvar</button>
                                        </fieldset>
                                    </form>

                                    <form id="formRodapeQuarto" enctype="multipart/form-data">
                                        <input type="hidden" name="quarto_id" value="room_edit">

                                        <fieldset>
                                            <legend>Rodapé</legend>

                                            <label for="statusRodape">Status:</label>
                                            <select id="statusRodape" name="status">
                                                <option value="novo">Novo</option>
                                                <option value="bom">Bom</option>
                                                <option value="ruim">Ruim</option>
                                                <option value="manutencao">Atenção necessária</option>
                                            </select>

                                            <label for="obsRodape">Observações:</label>
                                            <textarea id="obsRodape" name="observacoes"></textarea>

                                            <button type="button" onclick="salvarItem('formRodapeQuarto', 'quarto', 'piso', 'rodape')">Salvar</button>
                                        </fieldset>
                                    </form>

                                    <form id="formStopperQuarto" enctype="multipart/form-data">
                                        <input type="hidden" name="quarto_id" value="room_edit">

                                        <fieldset>
                                            <legend>Stopper</legend>

                                            <input type="file" name="foto1" onchange="previewImage(event, 'img-stopper')">    
                                            <img id="img-stopper" src="default.jpg" style="max-width:100px;"><br>

                                            <label for="statusStopper">Status:</label>
                                            <select id="statusStopper" name="status">
                                                <option value="novo">Novo</option>
                                                <option value="bom">Bom</option>
                                                <option value="ruim">Ruim</option>
                                                <option value="manutencao">Atenção necessária</option>
                                            </select>

                                            <label for="obsStopper">Observações:</label>
                                            <textarea id="obsStopper" name="observacoes"></textarea>

                                            <button type="button" onclick="salvarItem('formStopperQuarto', 'quarto', 'piso', 'stopper')">Salvar</button>
                                        </fieldset>
                                    </form>

                            </fieldset>
                            <fieldset>
                                <legend>Teto</legend>
                                    <form id="formTetoQuarto" enctype="multipart/form-data">
                                        <input type="hidden" name="quarto_id" value="room_edit">

                                        <fieldset>
                                            <legend>Condições gerais</legend>

                                            <label for="pinturaTeto">Pintura:</label>
                                            <select id="pinturaTeto" name="pintura">
                                                <option value="sim">Sim</option>
                                                <option value="nao">Não</option>
                                            </select>

                                            <label for="obsTeto">Observações:</label>
                                            <textarea id="obsTeto" name="observacoes"></textarea>

                                            <button type="button" onclick="salvarItem('formTetoQuarto', 'quarto', 'teto','condicoes')">Salvar</button>
                                        </fieldset>
                                    </form>

                                    <form id="formSensorIncendioQuarto" enctype="multipart/form-data">
                                        <input type="hidden" name="quarto_id" value="room_edit">

                                        <fieldset>
                                            <legend>Sensor de Incêndio</legend>

                                            <input type="file" name="foto1" onchange="previewImage(event, 'img-sensor')">    
                                            <img id="img-sensor" src="default.jpg" style="max-width:100px;"><br>

                                            <label for="statusSensorIncendio">Status:</label>
                                            <select id="statusSensorIncendio" name="status">
                                                <option value="novo">Novo</option>
                                                <option value="bom">Bom</option>
                                                <option value="ruim">Ruim</option>
                                                <option value="manutencao">Atenção necessária</option>
                                            </select>

                                            <label for="obsSensorIncendio">Observações:</label>
                                            <textarea id="obsSensorIncendio" name="observacoes"></textarea>

                                            <button type="button" onclick="salvarItem('formSensorIncendioQuarto', 'quarto', 'teto', 'sensor_incendio')">Salvar</button>
                                        </fieldset>
                                    </form>

                            </fieldset>
                            <fieldset>
                                <legend>Móveis</legend>
                                    <form id="formMoveisQuarto" enctype="multipart/form-data">
                                        <input type="hidden" name="quarto_id" value="room_edit">

                                        <fieldset>
                                            <legend>Condições gerais</legend>
                                            
                                            <input type="file" name="foto1" onchange="previewImage(event, 'img-moveis')">    
                                            <img id="img-moveis" src="default.jpg" style="max-width:100px;"><br>

                                            <label for="obsMoveis">Observações:</label>
                                            <textarea id="obsMoveis" name="observacoes"></textarea>

                                            <button type="button" onclick="salvarItem('formMoveisQuarto', 'quarto', 'moveis','condicoes')">Salvar</button>
                                        </fieldset>
                                    </form>

                                    <form id="formCabidesQuarto" enctype="multipart/form-data">
                                        <input type="hidden" name="quarto_id" value="room_edit">

                                        <fieldset>
                                            <legend>Cabides</legend>

                                            <label for="statusCabides">Status:</label>
                                            <select id="statusCabides" name="status">
                                                <option value="novo">Novo</option>
                                                <option value="bom">Bom</option>
                                                <option value="ruim">Ruim</option>
                                                <option value="manutencao">Atenção necessária</option>
                                            </select>

                                            <label for="qtdeCabide">Quantidade de cabides:</label>
                                            <select id="qtdeCabide" name= "quantidade_funcionando">
                                                <option value= "0">0</option>
                                                <option value= "1">1</option>
                                                <option value= "2">2</option>
                                                <option value= "3">3</option>
                                                <option value= "4">4</option>
                                                <option value= "5">5</option>
                                                <option value= "6">6</option>
                                            </select>

                                            <label for="obsCabides">Observações:</label>
                                            <textarea id="obsCabides" name="observacoes"></textarea>

                                            <button type="button" onclick="salvarItem('formCabidesQuarto', 'quarto', 'moveis', 'cabides')">Salvar</button>
                                        </fieldset>
                                    </form>

                                    <form id="formCofreQuarto" enctype="multipart/form-data">
                                        <input type="hidden" name="quarto_id" value="room_edit">

                                        <fieldset>
                                            <legend>Cofre</legend>

                                            <input type="file" name="foto1" onchange="previewImage(event, 'img-cofre')">    
                                            <img id="img-cofre" src="default.jpg" style="max-width:100px;"><br>

                                            <label for="statusCofre">Status:</label>
                                            <select id="statusCofre" name="status">
                                                <option value="novo">Novo</option>
                                                <option value="bom">Bom</option>
                                                <option value="ruim">Ruim</option>
                                                <option value="manutencao">Atenção necessária</option>
                                            </select>

                                            <label for="obsCofre">Observações:</label>
                                            <textarea id="obsCofre" name="observacoes"></textarea>

                                            <button type="button" onclick="salvarItem('formCofreQuarto', 'quarto', 'moveis', 'cofre')">Salvar</button>
                                        </fieldset>
                                    </form>

                                    <form id="formTvQuarto" enctype="multipart/form-data">
                                        <input type="hidden" name="quarto_id" value="room_edit">

                                        <fieldset>
                                            <legend>TV</legend>
                                        
                                        <input type="file" name="foto1" onchange="previewImage(event, 'img-tv')">    
                                        <img id="img-tv" src="default.jpg" style="max-width:100px;"><br>

                                            <label for="statusTv">Status:</label>
                                            <select id="statusTv" name="status">
                                                <option value="novo">Novo</option>
                                                <option value="bom">Bom</option>
                                                <option value="ruim">Ruim</option>
                                                <option value="manutencao">Atenção necessária</option>
                                            </select>

                                            <label for="obsTv">Observações:</label>
                                            <textarea id="obsTv" name="observacoes"></textarea>

                                            <p><b>Controle remoto:</p></b>

                                            <input type="file" name="foto2" onchange="previewImage(event, 'img-controle')">    
                                            <img id="img-controle" src="default.jpg" style="max-width:100px;"><br>

                                            <button type="button" onclick="salvarItem('formTvQuarto', 'quarto', 'moveis', 'tv')">Salvar</button>
                                        </fieldset>
                                    </form>

                                    <form id="formTelefoneQuarto" enctype="multipart/form-data">
                                        <input type="hidden" name="quarto_id" value="room_edit">

                                        <fieldset>
                                            <legend>Telefone</legend>

                                        <input type="file" name="foto1" onchange="previewImage(event, 'img-telefone')">    
                                        <img id="img-telefone" src="default.jpg" style="max-width:100px;"><br>

                                            <label for="statusTelefone">Status:</label>
                                            <select id="statusTelefone" name="status">
                                                <option value="novo">Novo</option>
                                                <option value="bom">Bom</option>
                                                <option value="ruim">Ruim</option>
                                                <option value="manutencao">Atenção necessária</option>
                                            </select>

                                            <label for="obsTelefone">Observações:</label>
                                            <textarea id="obsTelefones" name="observacoes"></textarea>

                                            <button type="button" onclick="salvarItem('formTelefoneQuarto', 'quarto', 'moveis', 'telefone')">Salvar</button>
                                        </fieldset>
                                    </form>

                                    <form id="formCamaQuarto" enctype="multipart/form-data">
                                        <input type="hidden" name="quarto_id" value="room_edit">

                                        <fieldset>
                                            <legend>Cama</legend>

                                        <input type="file" name="foto1" onchange="previewImage(event, 'img-cama')">    
                                        <img id="img-cama" src="default.jpg" style="max-width:100px;"><br>

                                            <label for="statusCama">Status:</label>
                                            <select id="statusCama" name="status">
                                                <option value="novo">Novo</option>
                                                <option value="bom">Bom</option>
                                                <option value="ruim">Ruim</option>
                                                <option value="manutencao">Atenção necessária</option>
                                            </select>

                                            <label for="obsCama">Observações:</label>
                                            <textarea id="obsCama" name="observacoes"></textarea>

                                            <p><b>Colchão/Estrado:</p></b>

                                            <label for="qtdeCama">Quantidade de camas:</label>
                                            <select id="qtdeCama" name="unidades">
                                                <option value="1">1</option>
                                                <option value="2">2</option>
                                                <option value="3">3</option>
                                            </select>
                                            <!--Falta medida------------------------------------------------------>
                                            <button type="button" onclick="salvarItem('formCamaQuarto', 'quarto', 'moveis', 'cama')">Salvar</button>
                                        </fieldset>
                                    </form>

                            </fieldset>
                        
                        <h2 class="quarto-cb-titulo">Casa de banho</h2>
                            
                            <fieldset>
                                <legend>Porta</legend>
                                    <form id="formPortaCasaBanho" enctype="multipart/form-data">
                                        <input type="hidden" name="quarto_id" value="room_edit">

                                        <fieldset>
                                        
                                            <legend>Condições gerais</legend>

                                            



                                            <label for="pinturaCbPorta">Pintura:</label>
                                            <select id="pinturaCbPorta" name="pintura">
                                                <option value="sim">Sim</option>
                                                <option value="nao">Não</option>
                                            </select>

                                            <label for="obsPortaCB">Observações:</label>
                                            <textarea id="obsPortaCB" name="observacoes"></textarea>

                                            <button type="button" onclick="salvarItem('formPortaCasaBanho', 'casa_banho', 'porta','condicoes')">Salvar</button>
                                        </fieldset>
                                    </form>

                                    <form id="formGuarnicoesCasaBanho" enctype="multipart/form-data">
                                        <input type="hidden" name="quarto_id" value="room_edit">

                                        <fieldset>
                                            <legend>Guarnições</legend>

                                            <label for="statusGuarnicoesCB">Status:</label>
                                            <select id="statusGuarnicoesCB" name="status">
                                                <option value="novo">Novo</option>
                                                <option value="bom">Bom</option>
                                                <option value="ruim">Ruim</option>
                                                <option value="manutencao">Atenção necessária</option>
                                            </select>

                                            <label for="pinturaCbGuarnicoes">Pintura:</label>
                                            <select id="pinturaCbGuarnicoes" name="pintura">
                                                <option value="sim">Sim</option>
                                                <option value="nao">Não</option>
                                            </select>

                                            <label for="obsGuarnicoesCB">Observações:</label>
                                            <textarea id="obsGuarnicoesCB" name="observacoes"></textarea>

                                            <button type="button" onclick="salvarItem('formGuarnicoesCasaBanho', 'casa_banho', 'porta', 'guarnicoes')">Salvar</button>
                                        </fieldset>
                                    </form>

                                    <form id="formFechaduraCasaBanho" enctype="multipart/form-data">
                                        <input type="hidden" name="quarto_id" value="room_edit">

                                        <fieldset>
                                            <legend>Fechadura</legend>

                                            <label for="statusCbFechadura">Status:</label>
                                            <select id="statusCbFechadura" name="status">
                                                <option value="novo">Novo</option>
                                                <option value="bom">Bom</option>
                                                <option value="ruim">Ruim</option>
                                                <option value="manutencao">Atenção necessária</option>
                                            </select>

                                            <label for="obsCbFechadura">Observações:</label>
                                            <textarea id="obsCbFechadura" name="observacoes"></textarea>

                                            <button type="button" onclick="salvarItem('formFechaduraCasaBanho', 'casa_banho', 'porta', 'fechadura')">Salvar</button>
                                        </fieldset>
                                    </form>

                                    <form id="formMacanetasCasaBanho" enctype="multipart/form-data">
                                        <input type="hidden" name="quarto_id" value="room_edit">

                                        <fieldset>
                                            <legend>Maçanetas</legend>

                                            <label for="statusCbMacanetas">Status:</label>
                                            <select id="statusCbMacanetas" name="status">
                                                <option value="novo">Novo</option>
                                                <option value="bom">Bom</option>
                                                <option value="ruim">Ruim</option>
                                                <option value="manutencao">Atenção necessária</option>
                                            </select>

                                            <label for="obsCbMacanetas">Observações:</label>
                                            <textarea id="obsCbMacanetas" name="observacoes"></textarea>

                                            <button type="button" onclick="salvarItem('formMacanetasCasaBanho', 'casa_banho', 'porta', 'macanetas')">Salvar</button>
                                        </fieldset>
                                    </form>

                                    <form id="formDobradicasCasaBanho" enctype="multipart/form-data">
                                        <input type="hidden" name="quarto_id" value="room_edit">
                                        <fieldset><legend>Dobradiças</legend>
                                            <label>Status:</label><select name="status"><option value="novo">Novo</option><option value="bom">Bom</option><option value="ruim">Ruim</option><option value="manutencao">Atenção necessária</option></select>
                                            <label>Observações:</label><textarea name="observacoes"></textarea>
                                            <button type="button" onclick="salvarItem('formDobradicasCasaBanho', 'casa_banho', 'porta', 'dobradicas')">Salvar</button>
                                        </fieldset>
                                    </form>

                            </fieldset>
                            <fieldset>
                                <legend>Paredes</legend> 
                                    <form id="formParedesCasaBanho" enctype="multipart/form-data">
                                        <input type="hidden" name="quarto_id" value="room_edit">

                                        <fieldset>
                                            <legend>Condições gerais</legend>



                                            <label for="pinturaCbParedes">Pintura:</label>
                                            <select id="pinturaCbParedes" name="pintura">
                                                <option value="sim">Sim</option>
                                                <option value="nao">Não</option>
                                            </select>

                                            <label for="obsCbParedes">Observações:</label>
                                            <textarea id="obsCbParedes" name="observacoes"></textarea>

                                            <button type="button" onclick="salvarItem('formParedesCasaBanho', 'casa_banho', 'paredes','condicoes')">Salvar</button>
                                        </fieldset>
                                    </form>

                                    <form id="formSanitaCasaBanho" enctype="multipart/form-data">
                                        <input type="hidden" name="quarto_id" value="room_edit">

                                        <fieldset>
                                            <legend>Sanita</legend>

                                            <input type="file" name="foto1" onchange="previewImage(event, 'img-sanita')">    
                                            <img id="img-sanita" src="default.jpg" style="max-width:100px;"><br>

                                            <label for="statusSanita">Status:</label>
                                            <select id="statusSanita" name="status">
                                                <option value="novo">Novo</option>
                                                <option value="bom">Bom</option>
                                                <option value="ruim">Ruim</option>
                                                <option value="manutencao">Atenção necessária</option>
                                            </select>

                                            <label for="obsSanita">Observações:</label>
                                            <textarea id="obsSanita" name="observacoes"></textarea>

                                            <button type="button" onclick="salvarItem('formSanitaCasaBanho', 'casa_banho', 'paredes', 'sanita')">Salvar</button>
                                        </fieldset>
                                    </form>

                                    <form id="formPiacabaCasaBanho" enctype="multipart/form-data">
                                        <input type="hidden" name="quarto_id" value="room_edit">

                                        <fieldset>
                                            <legend>Piaçaba</legend>

                                            <input type="file" name="foto1" onchange="previewImage(event, 'img-piacaba')">    
                                            <img id="img-piacaba" src="default.jpg" style="max-width:100px;"><br>

                                            <label for="statusPiacaba">Status:</label>
                                            <select id="statusPiacaba" name="status">
                                                <option value="novo">Novo</option>
                                                <option value="bom">Bom</option>
                                                <option value="ruim">Ruim</option>
                                                <option value="manutencao">Atenção necessária</option>
                                            </select>

                                            <label for="obsPiacaba">Observações:</label>
                                            <textarea id="obsPiacaba" name="observacoes"></textarea>

                                            <button type="button" onclick="salvarItem('formPiacabaCasaBanho', 'casa_banho', 'paredes', 'piacaba')">Salvar</button>
                                        </fieldset>
                                    </form>

                                    <form id="formAutoclismoCasaBanho" enctype="multipart/form-data">
                                        <input type="hidden" name="quarto_id" value="room_edit">

                                        <fieldset>
                                            <legend>Autoclismo</legend>

                                            <label for="statusAutoclismo">Status:</label>
                                            <select id="statusAutoclismo" name="status">
                                                <option value="novo">Novo</option>
                                                <option value="bom">Bom</option>
                                                <option value="ruim">Ruim</option>
                                                <option value="manutencao">Atenção necessária</option>
                                            </select>

                                            <label for="obsAutoclismo">Observações:</label>
                                            <textarea id="obsAutoclismo" name="observacoes"></textarea>

                                            <button type="button" onclick="salvarItem('formAutoclismoCasaBanho', 'casa_banho', 'paredes','autoclismo')">Salvar</button>
                                        </fieldset>
                                    </form>

                                    <form id="formValvulasCasaBanho" enctype="multipart/form-data">
                                        <input type="hidden" name="quarto_id" value="room_edit">

                                        <fieldset>
                                            <legend>Válvulas</legend>

                                            <label for="statusValvulas">Status:</label>
                                            <select id="statusValvulas" name="status">
                                                <option value="novo">Novo</option>
                                                <option value="bom">Bom</option>
                                                <option value="ruim">Ruim</option>
                                                <option value="manutencao">Atenção necessária</option>
                                            </select>

                                            <label for="obsValvulas">Observações:</label>
                                            <textarea id="obsValvulas" name="observacoes"></textarea>

                                            <button type="button" onclick="salvarItem('formValvulasCasaBanho', 'casa_banho', 'paredes', 'valvulas')">Salvar</button>
                                        </fieldset>
                                    </form>

                                    <form id="formSuporteToalhasCasaBanho" enctype="multipart/form-data">
                                        <input type="hidden" name="quarto_id" value="room_edit">

                                        <fieldset>
                                            <legend>Suporte de Toalhas</legend>

                                            <label for="fotoSuporteToalhas">Foto:</label>
                                            <input type="file" id="fotoSuporteToalhas" name="foto1">

                                            <label for="statusSuporteToalhas">Status:</label>
                                            <select id="statusSuporteToalhas" name="status">
                                                <option value="novo">Novo</option>
                                                <option value="bom">Bom</option>
                                                <option value="ruim">Ruim</option>
                                                <option value="manutencao">Atenção necessária</option>
                                            </select>

                                            <label for="obsSuporteToalhas">Observações:</label>
                                            <textarea id="obsSuporteToalhas" name="observacoes"></textarea>

                                            <button type="button" onclick="salvarItem('formSuporteToalhasCasaBanho', 'casa_banho', 'paredes', 'suporte_toalhas')">Salvar</button>
                                        </fieldset>
                                    </form>

                                    <form id="formSuportePapelCasaBanho" enctype="multipart/form-data">
                                        <input type="hidden" name="quarto_id" value="room_edit">

                                        <fieldset>
                                            <legend>Suporte de Papel Higiênico</legend>

                                            <label for="fotoSuportePapel">Foto:</label>
                                            <input type="file" id="fotoSuportePapel" name="foto1">

                                            <label for="statusSuportePapel">Status:</label>
                                            <select id="statusSuportePapel" name="status">
                                                <option value="novo">Novo</option>
                                                <option value="bom">Bom</option>
                                                <option value="ruim">Ruim</option>
                                                <option value="manutencao">Atenção necessária</option>
                                            </select>

                                            <label for="obsSuportePapel">Observações:</label>
                                            <textarea id="obsSuportePapel" name="observacoes"></textarea>

                                            <button type="button" onclick="salvarItem('formSuportePapelCasaBanho', 'casa_banho', 'paredes', 'suporte_papel')">Salvar</button>
                                        </fieldset>
                                    </form>

                                    <form id="formSecadorCasaBanho" enctype="multipart/form-data">
                                        <input type="hidden" name="quarto_id" value="room_edit">

                                        <fieldset>
                                            <legend>Secador de Cabelo</legend>

                                            <label for="statusSecador">Status:</label>
                                            <select id="statusSecador" name="status">
                                                <option value="novo">Novo</option>
                                                <option value="bom">Bom</option>
                                                <option value="ruim">Ruim</option>
                                                <option value="manutencao">Atenção necessária</option>
                                            </select>

                                            <label for="obsSecador">Observações:</label>
                                            <textarea id="obsSecador" name="observacoes"></textarea>

                                            <button type="button" onclick="salvarItem('formSecadorCasaBanho', 'casa_banho', 'paredes', 'secador')">Salvar</button>
                                        </fieldset>
                                    </form>

                                    <form id="formCabideCasaBanho" enctype="multipart/form-data">
                                        <input type="hidden" name="quarto_id" value="room_edit">

                                        <fieldset>
                                            <legend>Cabide</legend>

                                            <label for="statusCbCabide">Status:</label>
                                            <select id="statusCbCabide" name="status">
                                                <option value="novo">Novo</option>
                                                <option value="bom">Bom</option>
                                                <option value="ruim">Ruim</option>
                                                <option value="manutencao">Atenção necessária</option>
                                            </select>

                                            <label for="obsCbCabide">Observações:</label>
                                            <textarea id="obsCbCabide" name="observacoes"></textarea>

                                            <button type="button" onclick="salvarItem('formCabideCasaBanho', 'casa_banho', 'paredes', 'cabide')">Salvar</button>
                                        </fieldset>
                                    </form>


                            </fieldset>
                            <fieldset>
                                <legend>Janela</legend>
                                    <form id="formJanelaCasaBanho" enctype="multipart/form-data">
                                        <input type="hidden" name="quarto_id" value="room_edit">

                                        <fieldset>
                                            <legend>Condições gerais</legend>



                                            <label for="pinturaCbJanela">Pintura:</label>
                                            <select id="pinturaCbJanela" name="pintura"><option value="sim">Sim</option><option value="nao">Não</option></select>
                                            <label for="obsCbJanela">Observações:</label>
                                            <textarea id="obsCbJanela" name="observacoes"></textarea>

                                            <button type="button" onclick="salvarItem('formJanelaCasaBanho', 'casa_banho', 'janela','condicoes')">Salvar</button>
                                        </fieldset>
                                    </form>

                                    <form id="formTravasCasaBanho" enctype="multipart/form-data">
                                        <input type="hidden" name="quarto_id" value="room_edit">

                                        <fieldset>
                                            <legend>Travas</legend>

                                            <label for="statusCbTravas">Status:</label>
                                            <select id="statusCbTravas" name="status">
                                                <option value="novo">Novo</option>
                                                <option value="bom">Bom</option>
                                                <option value="ruim">Ruim</option>
                                                <option value="manutencao">Atenção necessária</option>
                                            </select>

                                            <label for="obsCbTravas">Observações:</label>
                                            <textarea id="obsCbTravas" name="observacoes"></textarea>

                                            <button type="button" onclick="salvarItem('formTravasCasaBanho', 'casa_banho', 'janela', 'travas')">Salvar</button>
                                        </fieldset>
                                    </form>

                                    <form id="formVedacaoCasaBanho" enctype="multipart/form-data">
                                        <input type="hidden" name="quarto_id" value="room_edit">

                                        <fieldset>
                                            <legend>Vedação/Silicone</legend>

                                            <label for="statusCbVedacao">Status:</label>
                                            <select id="statusCbVedacao" name="status">
                                                <option value="novo">Novo</option>
                                                <option value="bom">Bom</option>
                                                <option value="ruim">Ruim</option>
                                                <option value="manutencao">Atenção necessária</option>
                                            </select>

                                            <label for="obsCbVedacao">Observações:</label>
                                            <textarea id="obsCbVedacao" name="observacoes"></textarea>

                                            <button type="button" onclick="salvarItem('formVedacaoCasaBanho', 'casa_banho', 'janela', 'vedacao')">Salvar</button>
                                        </fieldset>
                                    </form>

                                    <form id="formVarandaCasaBanho" enctype="multipart/form-data">
                                        <input type="hidden" name="quarto_id" value="room_edit">

                                        <fieldset>
                                            <legend>Varanda</legend>

                                            <input type="file" name="foto1" onchange="previewImage(event, 'img-cb-varanda')">    
                                            <img id="img-cb-varanda" src="default.jpg" style="max-width:100px;"><br>

                                            <label for="statusCbVaranda">Status:</label>
                                            <select id="statusCbVaranda" name="status">
                                                <option value="novo">Novo</option>
                                                <option value="bom">Bom</option>
                                                <option value="ruim">Ruim</option>
                                                <option value="manutencao">Atenção necessária</option>
                                            </select>

                                            <label for="obsCbVaranda">Observações:</label>
                                            <textarea id="obsCbVaranda" name="observacoes"></textarea>

                                            <button type="button" onclick="salvarItem('formVarandaCasaBanho', 'casa_banho', 'janela', 'varanda')">Salvar</button>
                                        </fieldset>
                                    </form>

                                    <form id="formCorrimaoVerdeCasaBanho" enctype="multipart/form-data">
                                        <input type="hidden" name="quarto_id" value="room_edit">

                                        <fieldset>
                                            <legend>Corrimão Verde</legend>

                                            <label for="statusCbCorrimaoVerde">Status:</label>
                                            <select id="statusCbCorrimaoVerde" name="status">
                                                <option value="novo">Novo</option>
                                                <option value="bom">Bom</option>
                                                <option value="ruim">Ruim</option>
                                                <option value="manutencao">Atenção necessária</option>
                                            </select>

                                            <label for="obsCbCorrimaoVerde">Observações:</label>
                                            <textarea id="obsCbCorrimaoVerde" name="observacoes"></textarea>

                                            <button type="button" onclick="salvarItem('formCorrimaoVerdeCasaBanho', 'casa_banho', 'janela', 'corrimao_verde')">Salvar</button>
                                        </fieldset>
                                    </form>

                                    <form id="formPersianaCasaBanho" enctype="multipart/form-data">
                                        <input type="hidden" name="quarto_id" value="room_edit">

                                        <fieldset>
                                            <legend>Persiana</legend>

                                            <label for="statusPersiana">Status:</label>
                                            <select id="statusPersiana" name="status">
                                                <option value="novo">Novo</option>
                                                <option value="bom">Bom</option>
                                                <option value="ruim">Ruim</option>
                                                <option value="manutencao">Atenção necessária</option>
                                            </select>

                                            <label for="obsPersiana">Observações:</label>
                                            <textarea id="obsPersiana" name="observacoes"></textarea>

                                            <button type="button" onclick="salvarItem('formPersianaCasaBanho', 'casa_banho', 'janela', 'persiana')">Salvar</button>
                                        </fieldset>
                                    </form>

                                
                            </fieldset>
                            <fieldset>
                                <legend>Lavatório</legend>
                                    <form id="formLavatorioCasaBanho" enctype="multipart/form-data">
                                        <input type="hidden" name="quarto_id" value="room_edit">

                                        <fieldset>
                                            <legend>Condições gerais</legend>

                                            <input type="file" name="foto1" onchange="previewImage(event, 'img-lavatorio')">    
                                            <img id="img-lavatorio" src="default.jpg" style="max-width:100px;"><br>

                                            <label for="obsLavatorio">Observações:</label>
                                            <textarea id="obsLavatorio" name="observacoes"></textarea>

                                            <button type="button" onclick="salvarItem('formLavatorioCasaBanho', 'casa_banho', 'lavatorio','condicoes')">Salvar</button>
                                        </fieldset>
                                    </form>

                                    <form id="formTorneiraCasaBanho" enctype="multipart/form-data">
                                        <input type="hidden" name="quarto_id" value="room_edit">

                                        <fieldset>
                                            <legend>Torneira</legend>

                                            <label for="fotoTorneira">Foto:</label>
                                            <input type="file" id="fotoTorneira" name="foto1">

                                            <label for="statusTorneira">Status:</label>
                                            <select id="statusTorneira" name="status">
                                                <option value="novo">Novo</option>
                                                <option value="bom">Bom</option>
                                                <option value="ruim">Ruim</option>
                                                <option value="manutencao">Atenção necessária</option>
                                            </select>

                                            <label for="obsTorneira">Observações:</label>
                                            <textarea id="obsTorneira" name="observacoes"></textarea>

                                            <button type="button" onclick="salvarItem('formTorneiraCasaBanho', 'casa_banho','lavatorio', 'torneira')">Salvar</button>
                                        </fieldset>
                                    </form>

                                    <form id="formRedutorCasaBanho" enctype="multipart/form-data">
                                        <input type="hidden" name="quarto_id" value="room_edit">

                                        <fieldset>
                                            <legend>Redutor de Pressão</legend>

                                            <label for="statusRedutor">Status:</label>
                                            <select id="statusRedutor" name="status">
                                                <option value="novo">Novo</option>
                                                <option value="bom">Bom</option>
                                                <option value="ruim">Ruim</option>
                                                <option value="manutencao">Atenção necessária</option>
                                            </select>

                                            <label for="obsRedutor">Observações:</label>
                                            <textarea id="obsRedutor" name="observacoes"></textarea>

                                            <button type="button" onclick="salvarItem('formRedutorCasaBanho', 'casa_banho', 'lavatorio','redutor_pressao')">Salvar</button>
                                        </fieldset>
                                    </form>

                                    <form id="formRaloCasaBanho" enctype="multipart/form-data">
                                        <input type="hidden" name="quarto_id" value="room_edit">

                                        <fieldset>
                                            <legend>Ralo</legend>

                                            <label for="fotoRalo">Foto:</label>
                                            <input type="file" id="fotoRalo" name="foto1">

                                            <label for="statusRalo">Status:</label>
                                            <select id="statusRalo" name="status">
                                                <option value="novo">Novo</option>
                                                <option value="bom">Bom</option>
                                                <option value="ruim">Ruim</option>
                                                <option value="manutencao">Atenção necessária</option>
                                            </select>

                                            <label for="obsRalo">Observações:</label>
                                            <textarea id="obsRalo" name="observacoes"></textarea>

                                            <button type="button" onclick="salvarItem('formRaloCasaBanho', 'casa_banho','lavatorio', 'ralo')">Salvar</button>
                                        </fieldset>
                                    </form>

                                    <form id="formSifaoCasaBanho" enctype="multipart/form-data">
                                        <input type="hidden" name="quarto_id" value="room_edit">

                                        <fieldset>
                                            <legend>Sifão</legend>

                                            <label for="statusSifao">Status:</label>
                                            <select id="statusSifao" name="status">
                                                <option value="novo">Novo</option>
                                                <option value="bom">Bom</option>
                                                <option value="ruim">Ruim</option>
                                                <option value="manutencao">Atenção necessária</option>
                                            </select>

                                            <label for="obsSifao">Observações:</label>
                                            <textarea id="obsSifao" name="observacoes"></textarea>

                                            <button type="button" onclick="salvarItem('formSifaoCasaBanho', 'casa_banho', 'lavatorio','sifao')">Salvar</button>
                                        </fieldset>
                                    </form>

                                    <form id="formValvulasCasaBanho" enctype="multipart/form-data">
                                        <input type="hidden" name="quarto_id" value="room_edit">

                                        <fieldset>
                                            <legend>Válvulas</legend>

                                            <input type="file" name="foto1" onchange="previewImage(event, 'img-cb-valvulas')">    
                                            <img id="img-cb-valvulas" src="default.jpg" style="max-width:100px;"><br>

                                            <label for="statusCbValvulas">Status:</label>
                                            <select id="statusCbValvulas" name="status">
                                                <option value="novo">Novo</option>
                                                <option value="bom">Bom</option>
                                                <option value="ruim">Ruim</option>
                                                <option value="manutencao">Atenção necessária</option>
                                            </select>

                                            <label for="obsCbValvulas">Observações:</label>
                                            <textarea id="obsCbValvulas" name="observacoes"></textarea>

                                            <button type="button" onclick="salvarItem('formValvulasCasaBanho', 'casa_banho', 'lavatorio','valvulas')">Salvar</button>
                                        </fieldset>
                                    </form>

                                    <form id="formMovelCasaBanho" enctype="multipart/form-data">
                                        <input type="hidden" name="quarto_id" value="room_edit">

                                        <fieldset>
                                            <legend>Móvel</legend>

                                            <label for="statusCbMovel">Status:</label>
                                            <select id="statusCbMovel" name="status">
                                                <option value="novo">Novo</option>
                                                <option value="bom">Bom</option>
                                                <option value="ruim">Ruim</option>
                                                <option value="manutencao">Atenção necessária</option>
                                            </select>

                                            <label for="obsCbMovel">Observações:</label>
                                            <textarea id="obsCbMovel" name="observacoes"></textarea>

                                            <button type="button" onclick="salvarItem('formMovelCasaBanho', 'casa_banho', 'lavatorio','movel')">Salvar</button>
                                        </fieldset>
                                    </form>

                                    <form id="formSuporteCremeCasaBanho" enctype="multipart/form-data">
                                        <input type="hidden" name="quarto_id" value="room_edit">

                                        <fieldset>
                                            <legend>Suporte de Creme</legend>

                                            <label for="statusSuporteCreme">Status:</label>
                                            <select id="statusSuporteCreme" name="status">
                                                <option value="novo">Novo</option>
                                                <option value="bom">Bom</option>
                                                <option value="ruim">Ruim</option>
                                                <option value="manutencao">Atenção necessária</option>
                                            </select>

                                            <label for="obsSuporteCreme">Observações:</label>
                                            <textarea id="obsSuporteCreme" name="observacoes"></textarea>

                                            <button type="button" onclick="salvarItem('formSuporteCremeCasaBanho', 'casa_banho','lavatorio', 'suporte_creme')">Salvar</button>
                                        </fieldset>
                                    </form>

                                    <form id="formEspelhoCasaBanho" enctype="multipart/form-data">
                                        <input type="hidden" name="quarto_id" value="room_edit">

                                        <fieldset>
                                            <legend>Espelho</legend>

                                            <input type="file" name="foto1" onchange="previewImage(event, 'img-cb-espelho')">    
                                            <img id="img-cb-espelho" src="default.jpg" style="max-width:100px;"><br>

                                            <label for="statusCbEspelho">Status:</label>
                                            <select id="statusCbEspelho" name="status">
                                                <option value="novo">Novo</option>
                                                <option value="bom">Bom</option>
                                                <option value="ruim">Ruim</option>
                                                <option value="manutencao">Atenção necessária</option>
                                            </select>

                                            <label for="obsCbEspelho">Observações:</label>
                                            <textarea id="obsCbEspelho" name="observacoes"></textarea>

                                            <button type="button" onclick="salvarItem('formEspelhoCasaBanho', 'casa_banho','lavatorio', 'espelho')">Salvar</button>
                                        </fieldset>
                                    </form>

                                    <form id="formSuportePapelMaoCasaBanho" enctype="multipart/form-data">
                                        <input type="hidden" name="quarto_id" value="room_edit">

                                        <fieldset>
                                            <legend>Suporte de Papel de Mão</legend>

                                            <label for="statusSuportePapelMao">Status:</label>
                                            <select id="statusSuportePapelMao" name="status">
                                                <option value="na">N/A</option>
                                                <option value="bom">Bom</option>
                                                <option value="ruim">Ruim</option>
                                                <option value="manutencao">Atenção necessária</option>
                                            </select>

                                            <label for="obsSuportePapelMao">Observações:</label>
                                            <textarea id="obsSuportePapelMao" name="observacoes"></textarea>

                                            <button type="button" onclick="salvarItem('formSuportePapelMaoCasaBanho', 'casa_banho','lavatorio', 'suporte_papel_mao')">Salvar</button>
                                        </fieldset>
                                    </form>

                            </fieldset>
                            <fieldset>
                                <legend>Banho</legend>
                                    <form id="formBanhoCasaBanho" enctype="multipart/form-data">
                                        <input type="hidden" name="quarto_id" value="room_edit">

                                        <fieldset>
                                            <legend>Condições gerais</legend>

                                            <input type="file" name="foto1" onchange="previewImage(event, 'img-banho')">    
                                            <img id="img-banho" src="default.jpg" style="max-width:100px;"><br>

                                            <label for="obsBanho">Observações:</label>
                                            <textarea id="obsBanho" name="observacoes"></textarea>

                                            <button type="button" onclick="salvarItem('formBanhoCasaBanho', 'casa_banho', 'banho','condicoes')">Salvar</button>
                                        </fieldset>
                                    </form>

                                    <form id="formChuveiroCasaBanho" enctype="multipart/form-data">
                                        <input type="hidden" name="quarto_id" value="room_edit">

                                        <fieldset>
                                            <legend>Chuveiro</legend>

                                            <label for="statusChuveiro">Status:</label>
                                            <select id="statusChuveiro" name="status">
                                                <option value="novo">Novo</option>
                                                <option value="bom">Bom</option>
                                                <option value="ruim">Ruim</option>
                                                <option value="manutencao">Atenção necessária</option>
                                            </select>

                                            <label for="obsChuveiro">Observações:</label>
                                            <textarea id="obsChuveiro" name="observacoes"></textarea>

                                            <button type="button" onclick="salvarItem('formChuveiroCasaBanho', 'casa_banho', 'banho', 'chuveiro')">Salvar</button>
                                        </fieldset>
                                    </form>

                                    <form id="formSuporteDuchaCasaBanho" enctype="multipart/form-data">
                                        <input type="hidden" name="quarto_id" value="room_edit">

                                        <fieldset>
                                            <legend>Suporte de Ducha</legend>

                                            <label for="statusSuporteDucha">Status:</label>
                                            <select id="statusSuporteDucha" name="status">
                                                <option value="novo">Novo</option>
                                                <option value="bom">Bom</option>
                                                <option value="ruim">Ruim</option>
                                                <option value="manutencao">Atenção necessária</option>
                                            </select>

                                            <label for="obsSuporteDucha">Observações:</label>
                                            <textarea id="obsSuporteDucha" name="observacoes"></textarea>

                                            <button type="button" onclick="salvarItem('formSuporteDuchaCasaBanho', 'casa_banho', 'banho','suporte_ducha')">Salvar</button>
                                        </fieldset>
                                    </form>

                                    <form id="formRedutorBoxCasaBanho" enctype="multipart/form-data">
                                        <input type="hidden" name="quarto_id" value="room_edit">

                                        <fieldset>
                                            <legend>Redutor de Pressão</legend>

                                            <label for="statusRedutorBox">Status:</label>
                                            <select id="statusRedutorBox" name="status">
                                                <option value="novo">Novo</option>
                                                <option value="bom">Bom</option>
                                                <option value="ruim">Ruim</option>
                                                <option value="manutencao">Atenção necessária</option>
                                            </select>

                                            <label for="obsRedutorBox">Observações:</label>
                                            <textarea id="obsRedutorBox" name="observacoes"></textarea>

                                            <button type="button" onclick="salvarItem('formRedutorBoxCasaBanho', 'casa_banho', 'banho', 'redutor_pressao')">Salvar</button>
                                        </fieldset>
                                    </form>

                                    <form id="formMangueiraCasaBanho" enctype="multipart/form-data">
                                        <input type="hidden" name="quarto_id" value="room_edit">

                                        <fieldset>
                                            <legend>Mangueira</legend>

                                            <label for="statusMangueira">Status:</label>
                                            <select id="statusMangueira" name="status">
                                                <option value="novo">Novo</option>
                                                <option value="bom">Bom</option>
                                                <option value="ruim">Ruim</option>
                                                <option value="manutencao">Atenção necessária</option>
                                            </select>

                                            <label for="obsMangueira">Observações:</label>
                                            <textarea id="obsMangueira" name="observacoes"></textarea>

                                            <button type="button" onclick="salvarItem('formMangueiraCasaBanho', 'casa_banho', 'banho', 'mangueira')">Salvar</button>
                                        </fieldset>
                                    </form>

                                    <form id="formRegistroCasaBanho" enctype="multipart/form-data">
                                        <input type="hidden" name="quarto_id" value="room_edit">

                                        <fieldset>
                                            <legend>Registro</legend>

                                            <label for="statusRegistro">Status:</label>
                                            <select id="statusRegistro" name="status">
                                                <option value="novo">Novo</option>
                                                <option value="bom">Bom</option>
                                                <option value="ruim">Ruim</option>
                                                <option value="manutencao">Atenção necessária</option>
                                            </select>

                                            <label for="obsRegistro">Observações:</label>
                                            <textarea id="obsRegistro" name="observacoes"></textarea>

                                            <button type="button" onclick="salvarItem('formRegistroCasaBanho', 'casa_banho', 'banho', 'registro')">Salvar</button>
                                        </fieldset>
                                    </form>

                                    <form id="formCortinaCasaBanho" enctype="multipart/form-data">
                                        <input type="hidden" name="quarto_id" value="room_edit">

                                        <fieldset>
                                            <legend>Cortina</legend>

                                            <label for="statusCbCortina">Status:</label>
                                            <select id="statusCbCortina" name="status">
                                                <option value="novo">Novo</option>
                                                <option value="bom">Bom</option>
                                                <option value="ruim">Ruim</option>
                                                <option value="manutencao">Atenção necessária</option>
                                            </select>

                                            <label for="obsCbCortina">Observações:</label>
                                            <textarea id="obsCbCortina" name="observacoes"></textarea>

                                            <button type="button" onclick="salvarItem('formCortinaCasaBanho', 'casa_banho', 'banho', 'cortina')">Salvar</button>
                                        </fieldset>
                                    </form>

                                    <form id="formSuporteGelCasaBanho" enctype="multipart/form-data">
                                        <input type="hidden" name="quarto_id" value="room_edit">

                                        <fieldset>
                                            <legend>Suporte de Gel de Banho</legend>

                                            <label for="statusSuporteGel">Status:</label>
                                            <select id="statusSuporteGel" name="status">
                                                <option value="novo">Novo</option>
                                                <option value="bom">Bom</option>
                                                <option value="ruim">Ruim</option>
                                                <option value="manutencao">Atenção necessária</option>
                                            </select>

                                            <label for="obsSuporteGel">Observações:</label>
                                            <textarea id="obsSuporteGel" name="observacoes"></textarea>

                                            <button type="button" onclick="salvarItem('formSuporteGelCasaBanho', 'casa_banho', 'banho', 'suporte_gel_banho')">Salvar</button>
                                        </fieldset>
                                    </form>

                            </fieldset>
                            <fieldset>
                                <legend>Luzes</legend>

                                    <form id="formNoturnaCasaBanho" enctype="multipart/form-data">
                                        <input type="hidden" name="quarto_id" value="room_edit">

                                        <fieldset>
                                            <legend>Noturna</legend>

                                            <input type="file" name="foto1" onchange="previewImage(event, 'img-cb-noturna')">    
                                            <img id="img-cb-noturna" src="default.jpg" style="max-width:100px;"><br>


                                            <label for="statusNoturnaCasaBanho">Status:</label>
                                            <select id="statusNoturnaCasaBanho" name="status">
                                                <option value="novo">Novo</option>
                                                <option value="bom">Bom</option>
                                                <option value="ruim">Ruim</option>
                                                <option value="manutencao">Atenção necessária</option>
                                            </select>

                                            <label for="obsNoturnaCasaBanho">Observações:</label>
                                            <textarea id="obsNoturnaCasaBanho" name="observacoes"></textarea>

                                            <button type="button" onclick="salvarItem('formNoturnaCasaBanho', 'casa_banho','luzes', 'noturna','condicoes')">Salvar</button>
                                        </fieldset>
                                    </form>

                                    <form id="formLavatorioCasaBanho" enctype="multipart/form-data">
                                        <input type="hidden" name="quarto_id" value="room_edit">

                                        <fieldset>
                                            <legend>Lavatório</legend>

                                            <input type="file" name="foto1" onchange="previewImage(event, 'img-luz-lavatorio')">    
                                            <img id="img-luz-lavatorio" src="default.jpg" style="max-width:100px;"><br>

                                            <label for="statusLavatorioCasaBanho">Status:</label>
                                            <select id="statusLavatorioCasaBanho" name="status">
                                                <option value="novo">Novo</option>
                                                <option value="bom">Bom</option>
                                                <option value="ruim">Ruim</option>
                                                <option value="manutencao">Atenção necessária</option>
                                            </select>

                                            <label for="obsLavatorioCasaBanho">Observações:</label>
                                            <textarea id="obsLavatorioCasaBanho" name="observacoes"></textarea>

                                            <button type="button" onclick="salvarItem('formLavatorioCasaBanho', 'casa_banho','luzes', 'lavatorio')">Salvar</button>
                                        </fieldset>
                                    </form>

                                    <form id="formLuzCasaBanho" enctype="multipart/form-data">
                                        <input type="hidden" name="quarto_id" value="room_edit">

                                        <fieldset>
                                            <legend>Banho</legend>

                                            <input type="file" name="foto1" onchange="previewImage(event, 'img-luz-banho')">    
                                            <img id="img-luz-banho" src="default.jpg" style="max-width:100px;"><br>

                                            <label for="statusLuzCasaBanho">Status:</label>
                                            <select id="statusLuzCasaBanho" name="status">
                                                <option value="novo">Novo</option>
                                                <option value="bom">Bom</option>
                                                <option value="ruim">Ruim</option>
                                                <option value="manutencao">Atenção necessária</option>
                                            </select>

                                            <label for="quantidadeLuzesBanho">Quantidade de luzes funcionando:</label>
                                            <select id="quantidadeLuzesBanho" name= "quantidade_funcionando">
                                                <option value= "0">0</option>
                                                <option value= "1">1</option>
                                                <option value= "2">2</option>
                                            </select>
                                            
                                            <label for="obsBanhoLuzBanho">Observações:</label>
                                            <textarea id="obsBanhoLuzBanho" name="observacoes"></textarea>

                                            <button type="button" onclick="salvarItem('formLuzCasaBanho', 'casa_banho','luzes', 'banho')">Salvar</button>
                                        </fieldset>
                                    </form>

                            </fieldset>
                            <fieldset>
                                <legend>Piso</legend>
                                    <form id="formPisoCasaBanho" enctype="multipart/form-data">
                                        <input type="hidden" name="quarto_id" value="room_edit">

                                        <fieldset>
                                            <legend>Condições gerais</legend>

                                            <label for="obsCbPiso">Observações:</label>
                                            <textarea id="obsCbPiso" name="observacoes"></textarea>

                                            <button type="button" onclick="salvarItem('formPisoCasaBanho', 'casa_banho', 'piso','condicoes')">Salvar</button>
                                        </fieldset>
                                    </form>
                                    <form id="formRaloChuveiroCasaBanho" enctype="multipart/form-data">
                                        <input type="hidden" name="quarto_id" value="room_edit">
                                        <fieldset>
                                            <legend>Ralo do chuveiro</legend>

                                            <input type="file" name="foto1" onchange="previewImage(event, 'img-cb-ralo-chuveiro')">    
                                            <img id="img-cb-ralo-chuveiro" src="default.jpg" style="max-width:100px;"><br>

                                            <label for="statusRaloChuveiroCasaBanho">Status:</label>
                                            <select id="statusRaloChuveiroCasaBanho" name="status">
                                                <option value="novo">Novo</option>
                                                <option value="bom">Bom</option>
                                                <option value="ruim">Ruim</option>
                                                <option value="manutencao">Atenção necessária</option>
                                            </select>

                                            <label for="obsRaloChuveiroCasaBanho">Observações:</label>
                                            <textarea id="obsRaloChuveiroCasaBanho" name="observacoes"></textarea>

                                            <button type="button" onclick="salvarItem('formRaloChuveiroCasaBanho', 'casa_banho', 'piso', 'ralo_chuveiro')">Salvar</button>
                                        </fieldset>
                                    </form>
                                	<form id="formTampaOdorCasaBanho" enctype="multipart/form-data">
                                        <input type="hidden" name="quarto_id" value="room_edit">
                                		<fieldset>
                                            <legend>Tampa anti-odor do ralo</legend>

                                            <input type="file" name="foto1" onchange="previewImage(event, 'img-cb-tampa_odor')">    
                                            <img id="img-cb-tampa_odor" src="default.jpg" style="max-width:100px;"><br>

                                            <label for="statusTampaOdorCasaBanho">Status:</label>
                                            <select id="statusTampaOdorCasaBanho" name="status">
                                                <option value="novo">Novo</option>
                                                <option value="bom">Bom</option>
                                                <option value="ruim">Ruim</option>
                                                <option value="manutencao">Atenção necessária</option>
                                            </select>

                                            <label for="obsTampaOdorCasaBanho">Observações:</label>
                                            <textarea id="obsTampaOdorCasaBanho" name="observacoes"></textarea>

                                            <button type="button" onclick="salvarItem('formTampaOdorCasaBanho', 'casa_banho', 'piso', 'tampa_odor')">Salvar</button>
                                        </fieldset>
                                    </form>
                                        <fieldset>
                                            <legend>Tampa</legend>

                                            <input type="file" name="foto1" onchange="previewImage(event, 'img-cb-tampa')">    
                                            <img id="img-cb-tampa" src="default.jpg" style="max-width:100px;"><br>

                                            <label for="statusTampaCasaBanho">Status:</label>
                                            <select id="statusTampaCasaBanho" name="status">
                                                <option value="novo">Novo</option>
                                                <option value="bom">Bom</option>
                                                <option value="ruim">Ruim</option>
                                                <option value="manutencao">Atenção necessária</option>
                                            </select>

                                            <label for="obsTampaCasaBanho">Observações:</label>
                                            <textarea id="obsTampaCasaBanho" name="observacoes"></textarea>

                                            <button type="button" onclick="salvarItem('formTampaCasaBanho', 'casa_banho', 'piso', 'tampa')">Salvar</button>
                                        </fieldset>
                                    </form>

                            
                            </fieldset>
                            <fieldset>
                                <legend>Teto</legend>
                                    <form id="formTetoCasaBanho" enctype="multipart/form-data">
                                        <input type="hidden" name="quarto_id" value="room_edit">

                                        <fieldset>
                                            <legend>Condições Gerais</legend>

                                            <label for="pinturaCbTeto">Pintura:</label>
                                            <select id="pinturaCbTeto" name="pintura"><option value="sim">Sim</option><option value="nao">Não</option></select>
                                            <label for="obsCbTeto">Observações:</label>
                                            <textarea id="obsCbTeto" name="observacoes"></textarea>

                                            <button type="button" onclick="salvarItem('formTetoCasaBanho', 'casa_banho', 'teto','condicoes')">Salvar</button>
                                        
                                        </fieldset>
                                    </form>

                                    <form id="formAlcapoesCasaBanho" enctype="multipart/form-data">
                                        <input type="hidden" name="quarto_id" value="room_edit">

                                        <fieldset>
                                            <legend>Alçapões</legend>

                                            <input type="file" name="foto1" onchange="previewImage(event, 'img-alcapoes')">    
                                            <img id="img-alcapoes" src="default.jpg" style="max-width:100px;"><br>

                                            <label for="statusAlcapoesCasaBanho">Status:</label>
                                            <select id="statusAlcapoesCasaBanho" name="status">
                                                <option value="novo">Novo</option>
                                                <option value="bom">Bom</option>
                                                <option value="ruim">Ruim</option>
                                                <option value="manutencao">Atenção necessária</option>
                                            </select>

                                            <label for="obsAlcapoesCasaBanho">Observações:</label>
                                            <textarea id="obsAlcapoesCasaBanho" name="observacoes"></textarea>

                                            <button type="button" onclick="salvarItem('formAlcapoesCasaBanho', 'casa_banho', 'teto', 'alcapoes')">Salvar</button>
                                        </fieldset>
                                    </form>

                                    <form id="formExaustoresCasaBanho" enctype="multipart/form-data">
                                        <input type="hidden" name="quarto_id" value="room_edit">

                                        <fieldset>
                                            <legend>Exaustores</legend>

                                            <input type="file" name="foto1" onchange="previewImage(event, 'img-exaustores')">    
                                            <img id="img-exaustores" src="default.jpg" style="max-width:100px;"><br>

                                            <label for="statusExaustoresCasaBanho">Status:</label>
                                            <select id="statusExaustoresCasaBanho" name="status">
                                                <option value="novo">Novo</option>
                                                <option value="bom">Bom</option>
                                                <option value="ruim">Ruim</option>
                                                <option value="manutencao">Atenção necessária</option>
                                            </select>

                                            <label for="obsExaustoresCasaBanho">Observações:</label>
                                            <textarea id="obsExaustoresCasaBanho" name="observacoes"></textarea>

                                            <button type="button" onclick="salvarItem('formExaustoresCasaBanho', 'casa_banho', 'teto', 'exaustores')">Salvar</button>
                                        </fieldset>
                                    </form>

                            </fieldset>
                            <h4>Novos Campos</h4>
                                <div id="camposAdicionados"></div>

                                <form id="formNovoCampo" enctype="multipart/form-data">
                                    <fieldset>
                                        <legend>Adicionar Novo Campo</legend>
                                        <label>Nome do Campo:</label><br>
                                        <input type="text" id="nomeCampo" required><br><br>

                                        <label>Quantidade de Fotos:</label><br>
                                        <select id="fotoCampo">
                                            <option value="0">0</option>
                                            <option value="1">1</option>
                                            <option value="2">2</option>
                                        </select><br><br>

                                        <button type="button" onclick="adicionarNovoCampo()">Adicionar Campo</button>
                                    </fieldset>
                                </form>
                        <div id="mensagem"></div>                                                
                    </form>
                </section>
            </div>
        </section>
    </main>
    <?php require __DIR__ . '/includes/rodape.php'; ?>
<script>window.homLocaisNaoQuartos = <?php echo json_encode($mapaLocaisNaoQuartos, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES); ?>;</script>
    
    <script>
        const nivelAcesso = "<?php echo $_SESSION['nivel_acesso'] ?? ''; ?>";
        const quartoInicialPagina = <?php echo json_encode($quartoSelecionado ?: null); ?>;
        window.homNivelAcesso = nivelAcesso;
        window.homPodeEditarQuarto = nivelAcesso === 'admin' || <?php echo json_encode($nome === 'Wagner Cardoso'); ?>;
        const nomeUsuario = "<?php echo htmlspecialchars($_SESSION['usuario_nome'] ?? '', ENT_QUOTES); ?>";
    </script>

    <script src="js/common.js"></script>	
    <script src="https://cdn.datatables.net/3.1.3/js/dataTables.js"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js"></script>
    <script src="https://cdn.datatables.net/buttons/4.1.2/js/dataTables.buttons.min.js"></script>
    <script src="https://cdn.datatables.net/buttons/4.1.2/js/buttons.html5.min.js"></script>
    <script src="https://cdn.datatables.net/buttons/4.1.2/js/buttons.print.min.js"></script>
    <script src="js/config.js"></script>
    <script src="js/quartos.js"></script>
    <div id="mensagemStatus" class="toast"></div>
	<div id="hom-toast-container"><!-- Popup de Novidades HOM -->
</body>
</html>
