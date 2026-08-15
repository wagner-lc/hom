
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
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <meta name="description" content="Descrição breve do site GatMan">
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css">
        <link rel="stylesheet" href="css/main.css">
        <link rel="stylesheet" href="css/config.css">
        <link rel="stylesheet" href="css/apontamentos.css">
        <link rel="icon" type="image/gif" href="favicon.gif">
        <title>GatMan - Inspeção</title>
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
            <section id="inspecoes">
                <div id="divisorH2">
                    <h2>Inspeção</h2>
                </div>

                <div class="top-bar">
                    <?php if ($nivel === 'admin'): ?>
                    <button class="active"  title="Cadastro de inspeções" onclick="mostrarSecao('cadastro')">Cadastro</button>
                    <?php endif; ?>
                    <button  title="Histórico de inspeções" onclick="mostrarSecao('historico')">Histórico</button>
                </div>

                <div id="cadastro">
                    <div class="main-form">

                            <!-- Seleção do andar -->
                            <select id="andarSeguranca" name="andarSeguranca">
                                <option value="">Selecione o andar...</option>
                                <option value="terreo">Térreo</option>
                                <option value="1g1">1º andar - Gat 1</option>
                                <option value="1g2">1º andar - Gat 2</option>
                                <option value="2g1">2º andar - Gat 1</option>
                                <option value="2g2">2º andar - Gat 2</option>
                                <option value="3">3º andar</option>
                                <option value="4">4º andar</option>
                                <option value="5">5º andar</option>
                                <option value="6">6º andar</option>
                            </select>


                            <!-- Botão salvar -->
                            <button
                                type="button"
                                id="salvarInspecaoSegurancaBtn"
                                class="radio-btn"
                                title="Salvar inspeção"
                                style="background-color: #3ab826;">
                                💾 Salvar
                            </button>

                            <!-- Marca todos como Bom -->
                            <input
                                type="radio"
                                name="geralSeguranca"
                                id="geralSeguranca_bom"
                                value="Bom">

                            <label
                                for="geralSeguranca_bom"
                                class="radio-btn"
                                title="Marca Bom em todos os itens do andar"
                                style="background-color: #3ab826;">
                                Bom
                            </label>


                            <!-- Marca todos como Ruim -->
                            <input
                                type="radio"
                                name="geralSeguranca"
                                id="geralSeguranca_ruim"
                                value="Ruim">

                            <label
                                for="geralSeguranca_ruim"
                                class="radio-btn"
                                title="Marca Ruim em todos os itens do andar"
                                style="background-color: #ffc107;">
                                Ruim
                            </label>


                            <!-- Marca todos como Atenção -->
                            <input
                                type="radio"
                                name="geralSeguranca"
                                id="geralSeguranca_manutencao"
                                value="manutencao">

                            <label
                                for="geralSeguranca_manutencao"
                                class="radio-btn"
                                title="Marca Atenção em todos os itens do andar"
                                style="background-color: #dc3545;">
                                Atenção
                            </label>

                        </div>


                        <!-- =====================================================
                            ÁREA ONDE O JAVASCRIPT VAI INSERIR O ANDAR
                        ====================================================== -->

                        <div id="inspecaoSeguranca">

                            <p class="mensagem-selecione-andar">
                                Selecione um andar para iniciar a inspeção.
                            </p>

                        </div>
						
                    <!-- =========================================================
                        6º ANDAR - ESQUERDA
                    ========================================================= -->

                    <table class="tabela-inspecao">
                        <thead>
                            <tr>
                                <th>6º andar - Esquerda</th>
                                <th>Bom</th>
                                <th>Ruim</th>
                                <th>Atenção</th>
                                <th>Modelo</th>
                                <th>Observações</th>
                            </tr>
                        </thead>

                        <tbody>

                            <tr>
                                <td>Porta emergência esquerda</td>

                                <td>
                                    <input type="radio"
                                        name="portaEmergenciaEsquerda"
                                        value="bom"
                                        required>
                                </td>

                                <td>
                                    <input type="radio"
                                        name="portaEmergenciaEsquerda"
                                        value="ruim"
                                        required>
                                </td>

                                <td>
                                    <input type="radio"
                                        name="portaEmergenciaEsquerda"
                                        value="manutencao"
                                        required>
                                </td>

                                <td></td>

                                <td>
                                    <input type="text"
                                        name="obsPortaEmergenciaEsquerda"
                                        placeholder="Observações...">
                                </td>
                            </tr>


                            <tr>
                                <td>Luz emergência esquerda</td>

                                <td>
                                    <input type="radio"
                                        name="luzEmergenciaEsquerda"
                                        value="bom"
                                        required>
                                </td>

                                <td>
                                    <input type="radio"
                                        name="luzEmergenciaEsquerda"
                                        value="ruim"
                                        required>
                                </td>

                                <td>
                                    <input type="radio"
                                        name="luzEmergenciaEsquerda"
                                        value="manutencao"
                                        required>
                                </td>

                                <td>
                                    <select name="modeloLuzEmergenciaEsquerda">
                                        <option value="">Selecione...</option>
                                        <option value="nova">Nova</option>
                                        <option value="antiga">Antiga</option>
                                    </select>
                                </td>

                                <td>
                                    <input type="text"
                                        name="obsLuzEmergenciaEsquerda"
                                        placeholder="Observações...">
                                </td>
                            </tr>


                            <tr>
                                <td>Placas luminosas esquerda</td>

                                <td>
                                    <input type="radio"
                                        name="placasEmergenciaEsquerda"
                                        value="bom"
                                        required>
                                </td>

                                <td>
                                    <input type="radio"
                                        name="placasEmergenciaEsquerda"
                                        value="ruim"
                                        required>
                                </td>

                                <td>
                                    <input type="radio"
                                        name="placasEmergenciaEsquerda"
                                        value="manutencao"
                                        required>
                                </td>

                                <td></td>

                                <td>
                                    <input type="text"
                                        name="obsPlacasEmergenciaEsquerda"
                                        placeholder="Observações...">
                                </td>
                            </tr>


                            <tr>
                                <td>Exaustores de fumaça esquerda</td>

                                <td>
                                    <input type="radio"
                                        name="exaustoresFumacaEsquerda"
                                        value="bom"
                                        required>
                                </td>

                                <td>
                                    <input type="radio"
                                        name="exaustoresFumacaEsquerda"
                                        value="ruim"
                                        required>
                                </td>

                                <td>
                                    <input type="radio"
                                        name="exaustoresFumacaEsquerda"
                                        value="manutencao"
                                        required>
                                </td>

                                <td></td>

                                <td>
                                    <input type="text"
                                        name="obsExaustoresFumacaEsquerda"
                                        placeholder="Observações...">
                                </td>
                            </tr>

                        </tbody>
                    </table>


                    <!-- =========================================================
                        6º ANDAR - CENTRAL
                    ========================================================= -->

                    <table class="tabela-inspecao">
                        <thead>
                            <tr>
                                <th>6º andar - Central</th>
                                <th>Bom</th>
                                <th>Ruim</th>
                                <th>Atenção</th>
                                <th>Modelo</th>
                                <th>Observações</th>
                            </tr>
                        </thead>

                        <tbody>

                            <tr>
                                <td>Porta emergência central</td>

                                <td>
                                    <input type="radio"
                                        name="portaEmergenciaCentral"
                                        value="bom"
                                        required>
                                </td>

                                <td>
                                    <input type="radio"
                                        name="portaEmergenciaCentral"
                                        value="ruim"
                                        required>
                                </td>

                                <td>
                                    <input type="radio"
                                        name="portaEmergenciaCentral"
                                        value="manutencao"
                                        required>
                                </td>

                                <td></td>

                                <td>
                                    <input type="text"
                                        name="obsPortaEmergenciaCentral"
                                        placeholder="Observações...">
                                </td>
                            </tr>


                            <tr>
                                <td>Luz emergência central</td>

                                <td>
                                    <input type="radio"
                                        name="luzEmergenciaCentral"
                                        value="bom"
                                        required>
                                </td>

                                <td>
                                    <input type="radio"
                                        name="luzEmergenciaCentral"
                                        value="ruim"
                                        required>
                                </td>

                                <td>
                                    <input type="radio"
                                        name="luzEmergenciaCentral"
                                        value="manutencao"
                                        required>
                                </td>

                                <td>
                                    <select name="modeloLuzEmergenciaCentral">
                                        <option value="">Selecione...</option>
                                        <option value="nova">Nova</option>
                                        <option value="antiga">Antiga</option>
                                    </select>
                                </td>

                                <td>
                                    <input type="text"
                                        name="obsLuzEmergenciaCentral"
                                        placeholder="Observações...">
                                </td>
                            </tr>


                            <tr>
                                <td>Placas luminosas central</td>

                                <td>
                                    <input type="radio"
                                        name="placasEmergenciaCentral"
                                        value="bom"
                                        required>
                                </td>

                                <td>
                                    <input type="radio"
                                        name="placasEmergenciaCentral"
                                        value="ruim"
                                        required>
                                </td>

                                <td>
                                    <input type="radio"
                                        name="placasEmergenciaCentral"
                                        value="manutencao"
                                        required>
                                </td>

                                <td></td>

                                <td>
                                    <input type="text"
                                        name="obsPlacasEmergenciaCentral"
                                        placeholder="Observações...">
                                </td>
                            </tr>


                            <tr>
                                <td>Exaustores de fumaça central</td>

                                <td>
                                    <input type="radio"
                                        name="exaustoresFumacaCentral"
                                        value="bom"
                                        required>
                                </td>

                                <td>
                                    <input type="radio"
                                        name="exaustoresFumacaCentral"
                                        value="ruim"
                                        required>
                                </td>

                                <td>
                                    <input type="radio"
                                        name="exaustoresFumacaCentral"
                                        value="manutencao"
                                        required>
                                </td>

                                <td></td>

                                <td>
                                    <input type="text"
                                        name="obsExaustoresFumacaCentral"
                                        placeholder="Observações...">
                                </td>
                            </tr>

                        </tbody>
                    </table>


                    <!-- =========================================================
                        6º ANDAR - DIREITA
                    ========================================================= -->

                    <table class="tabela-inspecao">
                        <thead>
                            <tr>
                                <th>6º andar - Direita</th>
                                <th>Bom</th>
                                <th>Ruim</th>
                                <th>Atenção</th>
                                <th>Modelo</th>
                                <th>Observações</th>
                            </tr>
                        </thead>

                        <tbody>

                            <tr>
                                <td>Porta emergência direita</td>

                                <td>
                                    <input type="radio"
                                        name="portaEmergenciaDireita"
                                        value="bom"
                                        required>
                                </td>

                                <td>
                                    <input type="radio"
                                        name="portaEmergenciaDireita"
                                        value="ruim"
                                        required>
                                </td>

                                <td>
                                    <input type="radio"
                                        name="portaEmergenciaDireita"
                                        value="manutencao"
                                        required>
                                </td>

                                <td></td>

                                <td>
                                    <input type="text"
                                        name="obsPortaEmergenciaDireita"
                                        placeholder="Observações...">
                                </td>
                            </tr>


                            <tr>
                                <td>Luz emergência direita</td>

                                <td>
                                    <input type="radio"
                                        name="luzEmergenciaDireita"
                                        value="bom"
                                        required>
                                </td>

                                <td>
                                    <input type="radio"
                                        name="luzEmergenciaDireita"
                                        value="ruim"
                                        required>
                                </td>

                                <td>
                                    <input type="radio"
                                        name="luzEmergenciaDireita"
                                        value="manutencao"
                                        required>
                                </td>

                                <td>
                                    <select name="modeloLuzEmergenciaDireita">
                                        <option value="">Selecione...</option>
                                        <option value="nova">Nova</option>
                                        <option value="antiga">Antiga</option>
                                    </select>
                                </td>

                                <td>
                                    <input type="text"
                                        name="obsLuzEmergenciaDireita"
                                        placeholder="Observações...">
                                </td>
                            </tr>


                            <tr>
                                <td>Placas luminosas direita</td>

                                <td>
                                    <input type="radio"
                                        name="placasEmergenciaDireita"
                                        value="bom"
                                        required>
                                </td>

                                <td>
                                    <input type="radio"
                                        name="placasEmergenciaDireita"
                                        value="ruim"
                                        required>
                                </td>

                                <td>
                                    <input type="radio"
                                        name="placasEmergenciaDireita"
                                        value="manutencao"
                                        required>
                                </td>

                                <td></td>

                                <td>
                                    <input type="text"
                                        name="obsPlacasEmergenciaDireita"
                                        placeholder="Observações...">
                                </td>
                            </tr>


                            <tr>
                                <td>Exaustores de fumaça direita</td>

                                <td>
                                    <input type="radio"
                                        name="exaustoresFumacaDireita"
                                        value="bom"
                                        required>
                                </td>

                                <td>
                                    <input type="radio"
                                        name="exaustoresFumacaDireita"
                                        value="ruim"
                                        required>
                                </td>

                                <td>
                                    <input type="radio"
                                        name="exaustoresFumacaDireita"
                                        value="manutencao"
                                        required>
                                </td>

                                <td></td>

                                <td>
                                    <input type="text"
                                        name="obsExaustoresFumacaDireita"
                                        placeholder="Observações...">
                                </td>
                            </tr>


                            <tr>
                                <td>Luz da escada de emergência</td>

                                <td>
                                    <input type="radio"
                                        name="luzEscadaEmergenciaDireita"
                                        value="bom"
                                        required>
                                </td>

                                <td>
                                    <input type="radio"
                                        name="luzEscadaEmergenciaDireita"
                                        value="ruim"
                                        required>
                                </td>

                                <td>
                                    <input type="radio"
                                        name="luzEscadaEmergenciaDireita"
                                        value="manutencao"
                                        required>
                                </td>

                                <td></td>

                                <td>
                                    <input type="text"
                                        name="obsLuzEscadaEmergenciaDireita"
                                        placeholder="Observações...">
                                </td>
                            </tr>

                        </tbody>
                    </table>
                                        	<table class="tabela-inspecao">
                                                <colgroup>
                                                    <col style="width: 30%;">
                                                    <col style="width: 8%;">
                                                    <col style="width: 8%;">
                                                    <col style="width: 8%;">
                                                    <col style="width: 8%;">
                                                    <col style="width: 8%;">
                                                    <col style="width: 30%;">
                                                </colgroup>
                                                <thead>
                                                    <tr>
                                                        <th>🧱 Parede</th>
                                                        <th>📷</th>
                                                        <th>Novo</th>
                                                        <th>Bom</th>
                                                        <th>Ruim</th>
                                                        <th>Atenção</th>
                                                        <th>Observação</th>
                                                    </tr>
                                                </thead>                                                
                                                <tbody>
                                                    <tr>
                                                        <td>Condições gerais</td>
                                                        <td><input type="file" id="foto1-quarto-parede-condicoes" name="foto1[quarto-parede-condicoes]" hidden></td>
                                                        <td><input type="radio" name="quarto-parede-condicoes" value="Novo" required></td>
                                                        <td><input type="radio" name="quarto-parede-condicoes" value="Bom" required></td>
                                                        <td><input type="radio" name="quarto-parede-condicoes" value="Ruim" required></td>
                                                        <td><input type="radio" name="quarto-parede-condicoes" value="manutencao" required></td>
                                                        <td><input type="text" name="obs_quarto-parede-condicoes" placeholder="Observações..."></td>
                                                    </tr>
                                                    <tr>
                                                        <td>Interruptores</td>
                                                        <td><input type="file" id="foto1-quarto-parede-interruptores" name="foto1[quarto-parede-interruptores]"  hidden></td>
                                                        <td><input type="radio" name="quarto-parede-interruptores" value="Novo" required></td>
                                                        <td><input type="radio" name="quarto-parede-interruptores" value="Bom" required></td>
                                                        <td><input type="radio" name="quarto-parede-interruptores" value="Ruim" required></td>
                                                        <td><input type="radio" name="quarto-parede-interruptores" value="manutencao" required></td>
                                                        <td><input type="text" name="obs_quarto-parede-interruptores" placeholder="Observações..."></td>
                                                    </tr>
                                                    <tr>
                                                        <td>Cabides</td>
                                                        <td><input type="file" id="foto1-quarto-parede-cabides" name="foto1[quarto-parede-cabides]"  hidden></td>
                                                        <td><input type="radio" name="quarto-parede-cabides" value="Novo" required></td>
                                                        <td><input type="radio" name="quarto-parede-cabides" value="Bom" required></td>
                                                        <td><input type="radio" name="quarto-parede-cabides" value="Ruim" required></td>
                                                        <td><input type="radio" name="quarto-parede-cabides" value="manutencao" required></td>
                                                        <td><input type="text" name="obs_quarto-parede-cabides" placeholder="Observações..."></td>
                                                    </tr>
                                                    <tr>
                                                        <td>Espelho</td>
                                                        <td><input type="file" id="foto1-quarto-parede-espelho" name="foto1[quarto-parede-espelho]"  hidden></td>
                                                        <td><input type="radio" name="quarto-parede-espelho" value="Novo" required></td>
                                                        <td><input type="radio" name="quarto-parede-espelho" value="Bom" required></td>
                                                        <td><input type="radio" name="quarto-parede-espelho" value="Ruim" required></td>
                                                        <td><input type="radio" name="quarto-parede-espelho" value="manutencao" required></td>
                                                        <td><input type="text" name="obs_quarto-parede-espelho" placeholder="Observações..."></td>
                                                    </tr>
                                                    <tr>
                                                        <td>Ar Condicionado</td>
                                                        <td><input type="file" id="foto1-quarto-parede-ar_condicionado" name="foto1[quarto-parede-ar_condicionado]"  hidden></td>
                                                        <td><input type="radio" name="quarto-parede-ar_condicionado" value="Novo" required></td>
                                                        <td><input type="radio" name="quarto-parede-ar_condicionado" value="Bom" required></td>
                                                        <td><input type="radio" name="quarto-parede-ar_condicionado" value="Ruim" required></td>
                                                        <td><input type="radio" name="quarto-parede-ar_condicionado" value="manutencao" required></td>
                                                        <td><input type="text" name="obs_quarto-parede-ar_condicionado" placeholder="Observações..."></td>
                                                    </tr>
                                                    <tr>
                                                        <td>Grelha do Ar Condicionado</td>
                                                        <td><input type="file" id="foto1-quarto-parede-grelha" name="foto1[quarto-parede-grelha]"  hidden></td>
                                                        <td><input type="radio" name="quarto-parede-grelha" value="Novo" required></td>
                                                        <td><input type="radio" name="quarto-parede-grelha" value="Bom" required></td>
                                                        <td><input type="radio" name="quarto-parede-grelha" value="Ruim" required></td>
                                                        <td><input type="radio" name="quarto-parede-grelha" value="manutencao" required></td>
                                                        <td><input type="text" name="obs_quarto-parede-grelha" placeholder="Observações..."></td>
                                                    </tr>
                                                    <tr>
                                                        <td>Tampas</td>
                                                        <td><input type="file" id="foto1-quarto-parede-tampas" name="foto1[quarto-parede-tampas]"  hidden></td>
                                                        <td><input type="radio" name="quarto-parede-tampas" value="Novo" required></td>
                                                        <td><input type="radio" name="quarto-parede-tampas" value="Bom" required></td>
                                                        <td><input type="radio" name="quarto-parede-tampas" value="Ruim" required></td>
                                                        <td><input type="radio" name="quarto-parede-tampas" value="manutencao" required></td>
                                                        <td><input type="text" name="obs_quarto-parede-tampas" placeholder="Observações..."></td>
                                                    </tr>
                                                    <tr>
                                                        <td>Varão e Cortinas</td>
                                                        <td><input type="file" id="foto1-quarto-parede-varao_cortinas" name="foto1[quarto-parede-varao_cortinas]"  hidden></td>
                                                        <td><input type="radio" name="quarto-parede-varao_cortinas" value="Novo" required></td>
                                                        <td><input type="radio" name="quarto-parede-varao_cortinas" value="Bom" required></td>
                                                        <td><input type="radio" name="quarto-parede-varao_cortinas" value="Ruim" required></td>
                                                        <td><input type="radio" name="quarto-parede-varao_cortinas" value="manutencao" required></td>
                                                        <td><input type="text" name="obs_quarto-parede-varao_cortinas" placeholder="Observações..."></td>
                                                    </tr>
                                                    <tr>
                                                        <td>Tomadas</td>
                                                        <td><input type="file" id="foto1-quarto-parede-tomadas" name="foto1[quarto-parede-tomadas]"  hidden></td>
                                                        <td><input type="radio" name="quarto-parede-tomadas" value="Novo" required></td>
                                                        <td><input type="radio" name="quarto-parede-tomadas" value="Bom" required></td>
                                                        <td><input type="radio" name="quarto-parede-tomadas" value="Ruim" required></td>
                                                        <td><input type="radio" name="quarto-parede-tomadas" value="manutencao" required></td>
                                                        <td><input type="text" name="obs_quarto-parede-tomadas" placeholder="Observações..."></td>
                                                    </tr>
                                                    <tr>
                                                        <td>Quadro de Luz</td>
                                                        <td><input type="file" id="foto1-quarto-parede-quadro_luz" name="foto1[quarto-parede-quadro_luz]"  hidden></td>
                                                        <td><input type="radio" name="quarto-parede-quadro_luz" value="Novo" required></td>
                                                        <td><input type="radio" name="quarto-parede-quadro_luz" value="Bom" required></td>
                                                        <td><input type="radio" name="quarto-parede-quadro_luz" value="Ruim" required></td>
                                                        <td><input type="radio" name="quarto-parede-quadro_luz" value="manutencao" required></td>
                                                        <td><input type="text" name="obs_quarto-parede-quadro_luz" placeholder="Observações..."></td>
                                                    </tr>
                                                </tbody>
                                            </table>
                                            <table class="tabela-inspecao">
                                                <colgroup>
                                                    <col style="width: 30%;">
                                                    <col style="width: 8%;">
                                                    <col style="width: 8%;">
                                                    <col style="width: 8%;">
                                                    <col style="width: 8%;">
                                                    <col style="width: 8%;">
                                                    <col style="width: 30%;">
                                                </colgroup>
                                                <thead>
                                                    <tr>
                                                        <th>🪟 Janelas</th>
                                                        <th>📷</th>
                                                        <th>Novo</th>
                                                        <th>Bom</th>
                                                        <th>Ruim</th>
                                                        <th>Atenção</th>
                                                        <th>Observação</th>
                                                    </tr>                                                
                                                </thead>
                                            <tbody>
                                                <tr>    
                                                    <td>Condições gerais</td>
                                                    <td><input type="file" id="foto1-quarto-janelas-condicoes" name="foto1[quarto-janelas-condicoes]" hidden></td>
                                                    <td><input type="radio" name="quarto-janelas-condicoes" value="Novo" required></td>
                                                    <td><input type="radio" name="quarto-janelas-condicoes" value="Bom" required></td>
                                                    <td><input type="radio" name="quarto-janelas-condicoes" value="Ruim" required></td>
                                                    <td><input type="radio" name="quarto-janelas-condicoes" value="manutencao" required></td>
                                                    <td><input type="text" name="obs_quarto-janelas-condicoes" placeholder="Observações..."></td>
                                                </tr>
                                                <tr>
                                                    <td>Travas</td>
                                                    <td><input type="file" id="foto1-quarto-janelas-travas" name="foto1[quarto-janelas-travas]"  hidden></td>
                                                    <td><input type="radio" name="quarto-janelas-travas" value="Novo" required></td>
                                                    <td><input type="radio" name="quarto-janelas-travas" value="Bom" required></td>
                                                    <td><input type="radio" name="quarto-janelas-travas" value="Ruim" required></td>
                                                    <td><input type="radio" name="quarto-janelas-travas" value="manutencao" required></td>
                                                    <td><input type="text" name="obs_quarto-janelas-travas" placeholder="Observações..."></td>
                                                </tr>
                                                <tr>
                                                    <td>Vedação/Silicone</td>
                                                    <td><input type="file" id="foto1-quarto-janelas-vedacao" name="foto1[quarto-janelas-vedacao]"  hidden></td>
                                                    <td><input type="radio" name="quarto-janelas-vedacao" value="Novo" required></td>
                                                    <td><input type="radio" name="quarto-janelas-vedacao" value="Bom" required></td>
                                                    <td><input type="radio" name="quarto-janelas-vedacao" value="Ruim" required></td>
                                                    <td><input type="radio" name="quarto-janelas-vedacao" value="manutencao" required></td>
                                                    <td><input type="text" name="obs_quarto-janelas-vedacao" placeholder="Observações..."></td>
                                                </tr>
                                                <tr>
                                                    <td>Varanda</td>
                                                    <td><input type="file" id="foto1-quarto-janelas-varanda" name="foto1[quarto-janelas-varanda]"  hidden></td>
                                                    <td><input type="radio" name="quarto-janelas-varanda" value="Novo" required></td>
                                                    <td><input type="radio" name="quarto-janelas-varanda" value="Bom" required></td>
                                                    <td><input type="radio" name="quarto-janelas-varanda" value="Ruim" required></td>
                                                    <td><input type="radio" name="quarto-janelas-varanda" value="manutencao" required></td>
                                                    <td><input type="text" name="obs_quarto-janelas-varanda" placeholder="Observações..."></td>
                                                </tr>
                                                <tr>
                                                    <td>Corrimão Verde</td>
                                                    <td><input type="file" id="foto1-quarto-janelas-corrimao_verde" name="foto1[quarto-janelas-corrimao_verde]"  hidden></td>
                                                    <td><input type="radio" name="quarto-janelas-corrimao_verde" value="Novo" required></td>
                                                    <td><input type="radio" name="quarto-janelas-corrimao_verde" value="Bom" required></td>
                                                    <td><input type="radio" name="quarto-janelas-corrimao_verde" value="Ruim" required></td>
                                                    <td><input type="radio" name="quarto-janelas-corrimao_verde" value="manutencao" required></td>
                                                    <td><input type="text" name="obs_quarto-janelas-corrimao_verde" placeholder="Observações..."></td>
                                                </tr>
                                            </tbody>
                                            </table>
											<table class="tabela-inspecao">
                                                <colgroup>
                                                    <col style="width: 27%;">
                                                    <col style="width: 6%;">
                                                    <col style="width: 6%;">
                                                    <col style="width: 6%;">
                                                    <col style="width: 6%;">
                                                    <col style="width: 6%;">
                                                    <col style="width: 6%;">
                                                    <col style="width: 27%;">
                                                </colgroup>
                                                <thead>
                                                    <tr>
                                                        <th>🪑 Móveis</th>
                                                        <th>📷</th>
                                                        <th>Novo</th>
                                                        <th>Bom</th>
                                                        <th>Ruim</th>
                                                        <th>Atenção</th>
                                                        <th>Qtde</th>
                                                        <th>Observação</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    <tr>
                                                        <td>Cabides</td>
                                                        <td><input type="file" id="foto1-quarto-moveis-cabides" name="foto1[quarto-moveis-cabides]"  hidden></td>
                                                        <td><input type="radio" name="quarto-moveis-cabides" value="Novo" required></td>
                                                        <td><input type="radio" name="quarto-moveis-cabides" value="Bom" required></td>
                                                        <td><input type="radio" name="quarto-moveis-cabides" value="Ruim" required></td>
                                                        <td><input type="radio" name="quarto-moveis-cabides" value="manutencao" required></td>
                                                        <td><select id="qtd_quarto-moveis-cabide" name="qtd_quarto-moveis-cabide">
                                                                <option value="0">0</option>
                                                                <option value="1">1</option>
                                                                <option value="2">2</option>
                                                                <option value="3">3</option>
                                                                <option value="4">4</option>
                                                                <option value="5">5</option>
                                                            </select></td>
                                                        <td><input type="text" name="obs_quarto-moveis-cabides" placeholder="Observações..."></td>
                                                    </tr>
                                                    <tr>
                                                        <td>Cofre</td>
                                                        <td><input type="file" id="foto1-quarto-moveis-cofre" name="foto1[quarto-moveis-cofre]"  hidden></td>
                                                        <td><input type="radio" name="quarto-moveis-cofre" value="Novo" required></td>
                                                        <td><input type="radio" name="quarto-moveis-cofre" value="Bom" required></td>
                                                        <td><input type="radio" name="quarto-moveis-cofre" value="Ruim" required></td>
                                                        <td><input type="radio" name="quarto-moveis-cofre" value="manutencao" required></td>
                                                        <td></td>
                                                        <td><input type="text" name="obs_quarto-moveis-cofre" placeholder="Observações..."></td>
                                                    </tr>
                                                    <tr>
                                                        <td>TV</td>
                                                        <td><input type="file" id="foto1-quarto-moveis-tv" name="foto1[quarto-moveis-tv]"  hidden></td>
                                                        <td><input type="radio" name="quarto-moveis-tv" value="Novo" required></td>
                                                        <td><input type="radio" name="quarto-moveis-tv" value="Bom" required></td>
                                                        <td><input type="radio" name="quarto-moveis-tv" value="Ruim" required></td>
                                                        <td><input type="radio" name="quarto-moveis-tv" value="manutencao" required></td>
                                                        <td></td>
                                                        <td><input type="text" name="obs_quarto-moveis-tv" placeholder="Observações..."></td>
                                                    </tr>
                                                    <tr>
                                                        <td>Controle remoto</td>
                                                        <td><input type="file" id="foto1-quarto-moveis-controle" name="foto1[quarto-moveis-controle]"  hidden></td>
                                                        <td><input type="radio" name="quarto-moveis-controle" value="Novo" required></td>
                                                        <td><input type="radio" name="quarto-moveis-controle" value="Bom" required></td>
                                                        <td><input type="radio" name="quarto-moveis-controle" value="Ruim" required></td>
                                                        <td><input type="radio" name="quarto-moveis-controle" value="manutencao" required></td>
                                                        <td></td>
                                                        <td><input type="text" name="obs_quarto-moveis-controle" placeholder="Observações..."></td>
                                                    </tr>
                                                    <tr>
                                                        <td>Telefone</td>
                                                        <td><input type="file" id="foto1-quarto-moveis-telefone" name="foto1[quarto-moveis-telefone]"  hidden></td>
                                                        <td><input type="radio" name="quarto-moveis-telefone" value="Novo" required></td>
                                                        <td><input type="radio" name="quarto-moveis-telefone" value="Bom" required></td>
                                                        <td><input type="radio" name="quarto-moveis-telefone" value="Ruim" required></td>
                                                        <td><input type="radio" name="quarto-moveis-telefone" value="manutencao" required></td>
                                                        <td></td>
                                                        <td><input type="text" name="obs_quarto-moveis-telefone" placeholder="Observações..."></td>
                                                    </tr>
                                                    <tr>
                                                        <td>Cama</td>
                                                        <td><input type="file" id="foto1-quarto-moveis-cama" name="foto1[quarto-moveis-cama]"  hidden></td>
                                                        <td><input type="radio" name="quarto-moveis-cama" value="Novo" required></td>
                                                        <td><input type="radio" name="quarto-moveis-cama" value="Bom" required></td>
                                                        <td><input type="radio" name="quarto-moveis-cama" value="Ruim" required></td>
                                                        <td><input type="radio" name="quarto-moveis-cama" value="manutencao" required></td>
                                                        <td><select id="qtd_quarto-moveis-cama" name="qtd_quarto-moveis-cama">
                                                                <option value="0">0</option>
                                                                <option value="1">1</option>
                                                                <option value="2">2</option>
                                                                <option value="2">2</option>
                                                            </select></td>
                                                        <td><input type="text" name="obs_quarto-moveis-cama" placeholder="Outras observações..."></td>
                                                    </tr>
                                                </tbody>
                                            </table>                    
                                        	<table class="tabela-inspecao">
                                                <colgroup>
                                                    <col style="width: 27%;">
                                                    <col style="width: 6%;">
                                                    <col style="width: 6%;">
                                                    <col style="width: 6%;">
                                                    <col style="width: 6%;">
                                                    <col style="width: 6%;">
                                                    <col style="width: 6%;">
                                                    <col style="width: 27%;">
                                                </colgroup>
                                                <thead>
                                                    <tr>
                                                        <th>💡 Luzes</th>
                                                        <th>📷</th>
                                                        <th>Novo</th>
                                                        <th>Bom</th>
                                                        <th>Ruim</th>
                                                        <th>Atenção</th>
                                                        <th>Func.</th>
                                                        <th>Observação</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    <tr>
                                                        <td>Foto</td>
                                                        <td><input type="file" id="foto1-quarto-luzes-foto_Luz" name="foto1[quarto-luzes-foto_Luz]"  hidden></td>
                                                        <td><input type="radio" name="quarto-luzes-foto_Luz" value="Novo" required></td>
                                                        <td><input type="radio" name="quarto-luzes-foto_Luz" value="Bom" required></td>
                                                        <td><input type="radio" name="quarto-luzes-foto_Luz" value="Ruim" required></td>
                                                        <td><input type="radio" name="quarto-luzes-foto_Luz" value="manutencao" required></td>
                                                        <td><select name="qtd-quarto-luzes-foto_Luz">
                                                                <option value= "">Selecione</option>
                                                                <option value= "0">0</option>
                                                                <option value= "1">1</option>
                                                                <option value= "2">2</option>
                                                                <option value= "3">3</option>
                                                                <option value= "4">4</option>
                                                                <option value= "5">5</option>
                                                                <option value= "6">6</option>
                                                                <option value= "7">7</option>
                                                                <option value= "8">8</option>
                                                            </select></td>
                                                        <td><input type="text" name="obs_quarto-luzes-foto_Luz" placeholder="Observações..."></td>
                                                    </tr>
                                                    <tr>
                                                        <td>Topo</td>
                                                        <td><input type="file" id="foto1-quarto-luzes-topo" name="foto1[quarto-luzes-topo]"  hidden></td>
                                                        <td><input type="radio" name="quarto-luzes-topo" value="Novo" required></td>
                                                        <td><input type="radio" name="quarto-luzes-topo" value="Bom" required></td>
                                                        <td><input type="radio" name="quarto-luzes-topo" value="Ruim" required></td>
                                                        <td><input type="radio" name="quarto-luzes-topo" value="manutencao" required></td>
                                                        <td><select name="qtd-quarto-luzes-topo">
                                                            <option value= "">Selecione</option>
                                                            <option value="0">0</option>
                                                            <option value="1">1</option>
                                                            <option value="2">2</option>
                                                            <option value="3">3</option>
                                                        </select>
                                                        </td>
                                                        <td><input type="text" name="obs_quarto-luzes-topo" placeholder="Observações..."></td>
                                                    </tr>
                                                    <tr>
                                                        <td>Leitura</td>
                                                        <td><input type="file" id="foto1-quarto-luzes-leitura" name="foto1[quarto-luzes-leitura]"  hidden></td>
                                                        <td><input type="radio" name="quarto-luzes-leitura" value="Novo" required></td>
                                                        <td><input type="radio" name="quarto-luzes-leitura" value="Bom" required></td>
                                                        <td><input type="radio" name="quarto-luzes-leitura" value="Ruim" required></td>
                                                        <td><input type="radio" name="quarto-luzes-leitura" value="manutencao" required></td>
                                                        <td><select name="qtd-quarto-luzes-leitura">
                                                            <option value= "">Selecione</option>
                                                            <option value= "0">0</option>
                                                            <option value= "1">1</option>
                                                            <option value= "2">2</option>
                                                            </select></td>
                                                        <td><input type="text" name="obs_quarto-luzes-leitura" placeholder="Observações..."></td>
                                                    </tr>
                                                    <tr>
                                                        <td>Noturna</td>
                                                        <td><input type="file" id="foto1-quarto-luzes-noturna" name="foto1[quarto-luzes-noturna]"  hidden></td>
                                                        <td><input type="radio" name="quarto-luzes-noturna" value="Novo" required></td>
                                                        <td><input type="radio" name="quarto-luzes-noturna" value="Bom" required></td>
                                                        <td><input type="radio" name="quarto-luzes-noturna" value="Ruim" required></td>
                                                        <td><input type="radio" name="quarto-luzes-noturna" value="manutencao"></td>
                                                        <td></td>
                                                        <td><input type="text" name="obs_quarto-luzes-noturna" placeholder="Observações..."></td>
                                                    </tr>
                                                    <tr>
                                                        <td>Mesa</td>
                                                        <td><input type="file" id="foto1-quarto-luzes-mesa" name="foto1[quarto-luzes-mesa]"  hidden></td>
                                                        <td><input type="radio" name="quarto-luzes-mesa" value="Novo" required></td>
                                                        <td><input type="radio" name="quarto-luzes-mesa" value="Bom" required></td>
                                                        <td><input type="radio" name="quarto-luzes-mesa" value="Ruim" required></td>
                                                        <td><input type="radio" name="quarto-luzes-mesa" value="manutencao" required></td>
                                                        <td></td>
                                                        <td><input type="text" name="obs_quarto-luzes-mesa" placeholder="Observações..."></td>
                                                    </tr>
                                                    <tr>
                                                        <td>Verde</td>
                                                        <td><input type="file" id="foto1-quarto-luzes-verde" name="foto1[quarto-luzes-verde]"  hidden></td>
                                                        <td><input type="radio" name="quarto-luzes-verde" value="Novo" required></td>
                                                        <td><input type="radio" name="quarto-luzes-verde" value="Bom" required></td>
                                                        <td><input type="radio" name="quarto-luzes-verde" value="Ruim" required></td>
                                                        <td><input type="radio" name="quarto-luzes-verde" value="manutencao" required></td>
                                                        <td><select name="qtd-quarto-luzes-verde">
                                                                <option value= "">Selecione</option>
                                                                <option value= "0">0</option>
                                                                <option value= "1">1</option>
                                                                <option value= "2">2</option>
                                                                <option value= "3">3</option>
                                                            </select></td>
                                                        <td><input type="text" name="obs_quarto-luzes-verde" placeholder="Observações..."></td>
                                                    </tr>
                                                </tbody>
                                            </table>
                                        
                                        	<table class="tabela-inspecao">
                                                <colgroup>
                                                    <col style="width: 30%;">
                                                    <col style="width: 8%;">
                                                    <col style="width: 8%;">
                                                    <col style="width: 8%;">
                                                    <col style="width: 8%;">
                                                    <col style="width: 8%;">
                                                    <col style="width: 30%;">
                                                </colgroup>
                                                <thead>
                                                    <tr>
                                                        <th>🧱 Piso</th>
                                                        <th>📷</th>
                                                        <th>Novo</th>
                                                        <th>Bom</th>
                                                        <th>Ruim</th>
                                                        <th>Atenção</th>
                                                        <th>Observação</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    <tr>    
                                                        <td>Condições gerais</td>
                                                        <td><input type="file" id="foto1-quarto-piso-condicoes" name="foto1[quarto-piso-condicoes]" hidden></td>
                                                        <td><input type="radio" name="quarto-piso-condicoes" value="Novo" required></td>
                                                        <td><input type="radio" name="quarto-piso-condicoes" value="Bom" required></td>
                                                        <td><input type="radio" name="quarto-piso-condicoes" value="Ruim" required></td>
                                                        <td><input type="radio" name="quarto-piso-condicoes" value="manutencao" required></td>
                                                        <td><input type="text" name="obs_quarto-piso-condicoes" placeholder="Observações..."></td>
                                                    </tr>
                                                    <tr>
                                                        <td>Rodapé</td>
                                                        <td><input type="file" id="foto1-quarto-piso-rodape" name="foto1[quarto-piso-rodape]"  hidden></td>
                                                        <td><input type="radio" name="quarto-piso-rodape" value="Novo" required></td>
                                                        <td><input type="radio" name="quarto-piso-rodape" value="Bom" required></td>
                                                        <td><input type="radio" name="quarto-piso-rodape" value="Ruim" required></td>
                                                        <td><input type="radio" name="quarto-piso-rodape" value="manutencao" required></td>
                                                        <td><input type="text" name="obs_quarto-piso-rodape" placeholder="Observações..."></td>
                                                    </tr>
                                                    <tr>
                                                        <td>Stopper</td>
                                                        <td><input type="file" id="foto1-quarto-piso-stopper" name="foto1[quarto-piso-stopper]"  hidden></td>
                                                        <td><input type="radio" name="quarto-piso-stopper" value="Novo" required></td>
                                                        <td><input type="radio" name="quarto-piso-stopper" value="Bom" required></td>
                                                        <td><input type="radio" name="quarto-piso-stopper" value="Ruim" required></td>
                                                        <td><input type="radio" name="quarto-piso-stopper" value="manutencao" required></td>
                                                        <td><input type="text" name="obs_quarto-piso-stopper" placeholder="Observações..."></td>
                                                    </tr>
                                                </tbody>
                                            </table>
                                            <table class="tabela-inspecao">
                                                <colgroup>
                                                    <col style="width: 30%;">
                                                    <col style="width: 8%;">
                                                    <col style="width: 8%;">
                                                    <col style="width: 8%;">
                                                    <col style="width: 8%;">
                                                    <col style="width: 8%;">
                                                    <col style="width: 30%;">
                                                </colgroup>
                                                <thead>
                                                    <tr>
                                                        <th>🛑 Teto</th>
                                                        <th>📷</th>
                                                        <th>Novo</th>
                                                        <th>Bom</th>
                                                        <th>Ruim</th>
                                                        <th>Atenção</th>
                                                        <th>Observação</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    <tr>    
                                                        <td>Condições gerais</td>
                                                        <td><input type="file" id="foto1-quarto-teto-condicoes" name="foto1[quarto-teto-condicoes]" hidden></td>
                                                        <td><input type="radio" name="quarto-teto-condicoes" value="Novo" required></td>
                                                        <td><input type="radio" name="quarto-teto-condicoes" value="Bom" required></td>
                                                        <td><input type="radio" name="quarto-teto-condicoes" value="Ruim" required></td>
                                                        <td><input type="radio" name="quarto-teto-condicoes" value="manutencao" required></td>
                                                        <td><input type="text" name="obs_quarto-teto-condicoes" placeholder="Observações..."></td>
                                                    </tr>
                                                    <tr>
                                                        <td>Sensor de Incêndio</td>
                                                        <td><input type="file" id="foto1-quarto-teto-sensor_incendio" name="foto1[quarto-teto-sensor_incendio]"  hidden></td>
                                                        <td><input type="radio" name="quarto-teto-sensor_incendio" value="Novo" required></td>
                                                        <td><input type="radio" name="quarto-teto-sensor_incendio" value="Bom" required></td>
                                                        <td><input type="radio" name="quarto-teto-sensor_incendio" value="Ruim" required></td>
                                                        <td><input type="radio" name="quarto-teto-sensor_incendio" value="manutencao" required></td>
                                                        <td><input type="text" name="obs_quarto-teto-sensor_incendio" placeholder="Observações..."></td>
                                                    </tr>
                                                </tbody>
                                            </table>
                                            

                    					<h3>Casa de banho</h3>
                                            
                                            <!-- PORTAS DA CASA DE BANHO -->
                    						<table class="tabela-inspecao">
                                                <colgroup>
                                                    <col style="width: 30%;">
                                                    <col style="width: 8%;">
                                                    <col style="width: 8%;">
                                                    <col style="width: 8%;">
                                                    <col style="width: 8%;">
                                                    <col style="width: 8%;">
                                                    <col style="width: 30%;">
                                                </colgroup>
                                                    <thead>
                                                        <tr>
                                                        <th>🚪 Porta</th>
                                                        <th>📷</th>
                                                        <th>Novo</th>
                                                        <th>Bom</th>
                                                        <th>Ruim</th>
                                                        <th>Atenção</th>
                                                        <th>Observação</th>
                                                        </tr>
                                                    </thead>
                                                    <tbody>
                                                        <tr>    
                                                            <td>Condições gerais</td>
                                                            <td><input type="file" id="foto1-casa_banho-porta-condicoes" name="foto1[casa_banho-porta-condicoes]" hidden></td>
                                                            <td><input type="radio" name="casa_banho-porta-condicoes" value="Novo" required></td>
                                                            <td><input type="radio" name="casa_banho-porta-condicoes" value="Bom" required></td>
                                                            <td><input type="radio" name="casa_banho-porta-condicoes" value="Ruim" required></td>
                                                            <td><input type="radio" name="casa_banho-porta-condicoes" value="manutencao" required></td>
                                                            <td><input type="text" name="obs_casa_banho-porta-condicoes" placeholder="Observações..."></td>
                                                        </tr>
                                                        <tr>
                                                            <td>Guarnições</td>
                                                            <td><input type="file" id="foto1-casa_banho-porta-guarnicoes" name="foto1[casa_banho-porta-guarnicoes]"  hidden></td>
                                                            <td><input type="radio" name="casa_banho-porta-guarnicoes" value="Novo" required></td>
                                                            <td><input type="radio" name="casa_banho-porta-guarnicoes" value="Bom" required></td>
                                                            <td><input type="radio" name="casa_banho-porta-guarnicoes" value="Ruim" required></td>
                                                            <td><input type="radio" name="casa_banho-porta-guarnicoes" value="manutencao" required></td>
                                                            <td><input type="text" name="obs_casa_banho-porta-guarnicoes" placeholder="Observações..."></td>
                                                        </tr>
                                                        <tr>
                                                            <td>Fechadura</td>
                                                            <td><input type="file" id="foto1-casa_banho-porta-fechadura" name="foto1[casa_banho-porta-fechadura]"  hidden></td>
                                                            <td><input type="radio" name="casa_banho-porta-fechadura" value="Novo" required></td>
                                                            <td><input type="radio" name="casa_banho-porta-fechadura" value="Bom" required></td>
                                                            <td><input type="radio" name="casa_banho-porta-fechadura" value="Ruim" required></td>
                                                            <td><input type="radio" name="casa_banho-porta-fechadura" value="manutencao" required></td>
                                                            <td><input type="text" name="obs_casa_banho-porta-fechadura" placeholder="Observações..."></td>
                                                        </tr>
                                                        <tr>
                                                            <td>Maçanetas</td>
                                                            <td><input type="file" id="foto1-casa_banho-porta-macanetas" name="foto1[casa_banho-porta-macanetas]"  hidden></td>
                                                            <td><input type="radio" name="casa_banho-porta-macanetas" value="Novo" required></td>
                                                            <td><input type="radio" name="casa_banho-porta-macanetas" value="Bom" required></td>
                                                            <td><input type="radio" name="casa_banho-porta-macanetas" value="Ruim" required></td>
                                                            <td><input type="radio" name="casa_banho-porta-macanetas" value="manutencao" required></td>
                                                            <td><input type="text" name="obs_casa_banho-porta-macanetas" placeholder="Observações..."></td>
                                                        </tr>
                                                    </tbody>
                                                </table>

                                            <!-- PAREDES DA CASA DE BANHO -->
                                                <table class="tabela-inspecao">
                                                    <colgroup>
                                                        <col style="width: 30%;">
                                                        <col style="width: 8%;">
                                                        <col style="width: 8%;">
                                                        <col style="width: 8%;">
                                                        <col style="width: 8%;">
                                                        <col style="width: 8%;">
                                                        <col style="width: 30%;">
                                                    </colgroup>
                                                    <thead>
                                                        <tr>
                                                            <th>🧱 Paredes</th>
                                                            <th>📷</th>
                                                            <th>Novo</th>
                                                            <th>Bom</th>
                                                            <th>Ruim</th>
                                                            <th>Atenção</th>
                                                            <th>Observação</th>
                                                        </tr>
                                                    </thead>                                                    
                                                    <tbody>
                                                        <tr>    
                                                            <td>Condições gerais</td>
                                                            <td><input type="file" id="foto1-casa_banho-paredes-condicoes" name="foto1[casa_banho-paredes-condicoes]" hidden></td>
                                                            <td><input type="radio" name="casa_banho-paredes-condicoes" value="Novo" required></td>
                                                            <td><input type="radio" name="casa_banho-paredes-condicoes" value="Bom" required></td>
                                                            <td><input type="radio" name="casa_banho-paredes-condicoes" value="Ruim" required></td>
                                                            <td><input type="radio" name="casa_banho-paredes-condicoes" value="manutencao" required></td>
                                                            <td><input type="text" name="obs_casa_banho-paredes-condicoes" placeholder="Observações..."></td>
                                                        </tr>
                                                        <tr>
                                                            <td>Sanita</td>
                                                            <td><input type="file" id="foto1-casa_banho-paredes-sanita" name="foto1[casa_banho-paredes-sanita]"  hidden></td>
                                                            <td><input type="radio" name="casa_banho-paredes-sanita" value="Novo" required></td>
                                                            <td><input type="radio" name="casa_banho-paredes-sanita" value="Bom" required></td>
                                                            <td><input type="radio" name="casa_banho-paredes-sanita" value="Ruim" required></td>
                                                            <td><input type="radio" name="casa_banho-paredes-sanita" value="manutencao" required></td>
                                                            <td><input type="text" name="obs_casa_banho-paredes-sanita" placeholder="Observações..."></td>
                                                        </tr>
                                                        <tr>
                                                            <td>Piaçaba</td>
                                                            <td><input type="file" id="foto1-casa_banho-paredes-piacaba" name="foto1[casa_banho-paredes-piacaba]"  hidden></td>
                                                            <td><input type="radio" name="casa_banho-paredes-piacaba" value="Novo" required></td>
                                                            <td><input type="radio" name="casa_banho-paredes-piacaba" value="Bom" required></td>
                                                            <td><input type="radio" name="casa_banho-paredes-piacaba" value="Ruim" required></td>
                                                            <td><input type="radio" name="casa_banho-paredes-piacaba" value="manutencao" required></td>
                                                            <td><input type="text" name="obs_casa_banho-paredes-piacaba" placeholder="Observações..."></td>
                                                        </tr>
                                                        <tr>
                                                            <td>Autoclismo</td>
                                                            <td><input type="file" id="foto1-casa_banho-paredes-autoclismo" name="foto1[casa_banho-paredes-autoclismo]"  hidden></td>
                                                            <td><input type="radio" name="casa_banho-paredes-autoclismo" value="Novo" required></td>
                                                            <td><input type="radio" name="casa_banho-paredes-autoclismo" value="Bom" required></td>
                                                            <td><input type="radio" name="casa_banho-paredes-autoclismo" value="Ruim" required></td>
                                                            <td><input type="radio" name="casa_banho-paredes-autoclismo" value="manutencao" required></td>
                                                            <td><input type="text" name="obs_casa_banho-paredes-autoclismo" placeholder="Observações..."></td>
                                                        </tr>
                                                        <tr>
                                                            <td>Válvulas</td>
                                                            <td><input type="file" id="foto1-casa_banho-paredes-valvulas" name="foto1[casa_banho-paredes-valvulas]"  hidden></td>
                                                            <td><input type="radio" name="casa_banho-paredes-valvulas" value="Novo" required></td>
                                                            <td><input type="radio" name="casa_banho-paredes-valvulas" value="Bom" required></td>
                                                            <td><input type="radio" name="casa_banho-paredes-valvulas" value="Ruim" required></td>
                                                            <td><input type="radio" name="casa_banho-paredes-valvulas" value="manutencao" required></td>
                                                            <td><input type="text" name="obs_casa_banho-paredes-valvulas" placeholder="Observações..."></td>
                                                        </tr>
                                                        <tr>
                                                            <td>Suporte de Toalhas</td>
                                                            <td><input type="file" id="foto1-casa_banho-paredes-suporte_toalhas" name="foto1[casa_banho-paredes-suporte_toalhas]"  hidden></td>
                                                            <td><input type="radio" name="casa_banho-paredes-suporte_toalhas" value="Novo" required></td>
                                                            <td><input type="radio" name="casa_banho-paredes-suporte_toalhas" value="Bom" required></td>
                                                            <td><input type="radio" name="casa_banho-paredes-suporte_toalhas" value="Ruim" required></td>
                                                            <td><input type="radio" name="casa_banho-paredes-suporte_toalhas" value="manutencao" required></td>
                                                            <td><input type="text" name="obs_casa_banho-paredes-suporte_toalhas" placeholder="Observações..."></td>
                                                        </tr>
                                                        <tr>
                                                            <td>Suporte de Papel Higiênico</td>
                                                            <td><input type="file" id="foto1-casa_banho-paredes-suporte_papel" name="foto1[casa_banho-paredes-suporte_papel]"  hidden></td>
                                                            <td><input type="radio" name="casa_banho-paredes-suporte_papel" value="Novo" required></td>
                                                            <td><input type="radio" name="casa_banho-paredes-suporte_papel" value="Bom" required></td>
                                                            <td><input type="radio" name="casa_banho-paredes-suporte_papel" value="Ruim" required></td>
                                                            <td><input type="radio" name="casa_banho-paredes-suporte_papel" value="manutencao" required></td>
                                                            <td><input type="text" name="obs_casa_banho-paredes-suporte_papel" placeholder="Observações..."></td>
                                                        </tr>
                                                        <tr>
                                                            <td>Secador de Cabelo</td>
                                                            <td><input type="file" id="foto1-casa_banho-paredes-secador" name="foto1[casa_banho-paredes-secador]"  hidden></td>
                                                            <td><input type="radio" name="casa_banho-paredes-secador" value="Novo" required></td>
                                                            <td><input type="radio" name="casa_banho-paredes-secador" value="Bom" required></td>
                                                            <td><input type="radio" name="casa_banho-paredes-secador" value="Ruim" required></td>
                                                            <td><input type="radio" name="casa_banho-paredes-secador" value="manutencao" required></td>
                                                            <td><input type="text" name="obs_casa_banho-paredes-secador" placeholder="Observações..."></td>
                                                        </tr>
                                                        <tr>
                                                            <td>Cabide</td>
                                                            <td><input type="file" id="foto1-casa_banho-paredes-cabide" name="foto1[casa_banho-paredes-cabide]"  hidden></td>
                                                            <td><input type="radio" name="casa_banho-paredes-cabide" value="Novo" required></td>
                                                            <td><input type="radio" name="casa_banho-paredes-cabide" value="Bom" required></td>
                                                            <td><input type="radio" name="casa_banho-paredes-cabide" value="Ruim" required></td>
                                                            <td><input type="radio" name="casa_banho-paredes-cabide" value="manutencao" required></td>
                                                            <td><input type="text" name="obs_casa_banho-paredes-cabide" placeholder="Observações..."></td>
                                                        </tr>
                                                    </tbody>
                                                </table>

                                            <!-- JANELAS DA CASA DE BANHO -->
                                            <table class="tabela-inspecao">
                                                    <colgroup>
                                                        <col style="width: 30%;">
                                                        <col style="width: 8%;">
                                                        <col style="width: 8%;">
                                                        <col style="width: 8%;">
                                                        <col style="width: 8%;">
                                                        <col style="width: 8%;">
                                                        <col style="width: 30%;">
                                                    </colgroup>
                                                    <thead>
                                                        <tr>
                                                            <th>🪟 Janelas</th>
                                                            <th>📷</th>
                                                            <th>Novo</th>
                                                            <th>Bom</th>
                                                            <th>Ruim</th>
                                                            <th>Atenção</th>
                                                            <th>Observação</th>
                                                        </tr>
                                                	</thead>
                                                    <tbody>
                                                        <tr>    
                                                            <td>Condições gerais</td>
                                                            <td><input type="file" id="foto1-casa_banho-janela-condicoes" name="foto1[casa_banho-janela-condicoes]" hidden></td>
                                                            <td><input type="radio" name="casa_banho-janela-condicoes" value="Novo" required></td>
                                                            <td><input type="radio" name="casa_banho-janela-condicoes" value="Bom" required></td>
                                                            <td><input type="radio" name="casa_banho-janela-condicoes" value="Ruim" required></td>
                                                            <td><input type="radio" name="casa_banho-janela-condicoes" value="manutencao" required></td>
                                                            <td><input type="text" name="obs_casa_banho-janela-condicoes" placeholder="Observações..."></td>
                                                        </tr>
                                                        <tr>
                                                            <td>Travas</td>
                                                            <td><input type="file" id="foto1-casa_banho-janela-travas" name="foto1[casa_banho-janela-travas]"  hidden></td>
                                                            <td><input type="radio" name="casa_banho-janela-travas" value="Novo" required></td>
                                                            <td><input type="radio" name="casa_banho-janela-travas" value="Bom" required></td>
                                                            <td><input type="radio" name="casa_banho-janela-travas" value="Ruim" required></td>
                                                            <td><input type="radio" name="casa_banho-janela-travas" value="manutencao" required></td>
                                                            <td><input type="text" name="obs_casa_banho-janela-travas" placeholder="Observações..."></td>
                                                        </tr>
                                                        <tr>
                                                            <td>Vedação/Silicone</td>
                                                            <td><input type="file" id="foto1-casa_banho-janela-vedacao" name="foto1[casa_banho-janela-vedacao]"  hidden></td>
                                                            <td><input type="radio" name="casa_banho-janela-vedacao" value="Novo" required></td>
                                                            <td><input type="radio" name="casa_banho-janela-vedacao" value="Bom" required></td>
                                                            <td><input type="radio" name="casa_banho-janela-vedacao" value="Ruim" required></td>
                                                            <td><input type="radio" name="casa_banho-janela-vedacao" value="manutencao" required></td>
                                                            <td><input type="text" name="obs_casa_banho-janela-vedacao" placeholder="Observações..."></td>
                                                        </tr>
                                                        <tr>
                                                            <td>Varanda</td>
                                                            <td><input type="file" id="foto1-casa_banho-janela-varanda" name="foto1[casa_banho-janela-varanda]"  hidden></td>
                                                            <td><input type="radio" name="casa_banho-janela-varanda" value="Novo" required></td>
                                                            <td><input type="radio" name="casa_banho-janela-varanda" value="Bom" required></td>
                                                            <td><input type="radio" name="casa_banho-janela-varanda" value="Ruim" required></td>
                                                            <td><input type="radio" name="casa_banho-janela-varanda" value="manutencao" required></td>
                                                            <td><input type="text" name="obs_casa_banho-janela-varanda" placeholder="Observações..."></td>
                                                        </tr>
                                                        <tr>
                                                            <td>Corrimão Verde</td>
                                                            <td><input type="file" id="foto1-casa_banho-janela-corrimao_verde" name="foto1[casa_banho-janela-corrimao_verde]"  hidden></td>
                                                            <td><input type="radio" name="casa_banho-janela-corrimao_verde" value="Novo" required></td>
                                                            <td><input type="radio" name="casa_banho-janela-corrimao_verde" value="Bom" required></td>
                                                            <td><input type="radio" name="casa_banho-janela-corrimao_verde" value="Ruim" required></td>
                                                            <td><input type="radio" name="casa_banho-janela-corrimao_verde" value="manutencao" required></td>
                                                            <td><input type="text" name="obs_casa_banho-janela-corrimao_verde" placeholder="Observações..."></td>
                                                        </tr>
                                                        <tr>
                                                            <td>Persiana</td>
                                                            <td><input type="file" id="foto1-casa_banho-janela-persiana" name="foto1[casa_banho-janela-persiana]"  hidden></td>
                                                            <td><input type="radio" name="casa_banho-janela-persiana" value="Novo" required></td>
                                                            <td><input type="radio" name="casa_banho-janela-persiana" value="Bom" required></td>
                                                            <td><input type="radio" name="casa_banho-janela-persiana" value="Ruim" required></td>
                                                            <td><input type="radio" name="casa_banho-janela-persiana" value="manutencao" required></td>
                                                            <td><input type="text" name="obs_casa_banho-janela-persiana" placeholder="Observações..."></td>
                                                        </tr>
                                                    </tbody>
                                                </table>

                                            <!-- LAVATÓRIO -->
                                                <table class="tabela-inspecao">
                                                    <colgroup>
                                                        <col style="width: 30%;">
                                                        <col style="width: 8%;">
                                                        <col style="width: 8%;">
                                                        <col style="width: 8%;">
                                                        <col style="width: 8%;">
                                                        <col style="width: 8%;">
                                                        <col style="width: 30%;">
                                                    </colgroup>
                                                    <thead>
                                                        <tr>
                                                            <th>🚰 Lavatório</th>
                                                            <th>📷</th>
                                                            <th>Novo</th>
                                                            <th>Bom</th>
                                                            <th>Ruim</th>
                                                            <th>Atenção</th>
                                                            <th>Observação</th>
                                                        </tr>
                                                    </thead>
                                                    <tbody>
                                                        <tr>    
                                                            <td>Condições gerais</td>
                                                            <td><input type="file" id="foto1-casa_banho-lavatorio-condicoes" name="foto1[casa_banho-lavatorio-condicoes]" hidden></td>
                                                            <td><input type="radio" name="casa_banho-lavatorio-condicoes" value="Novo" required></td>
                                                            <td><input type="radio" name="casa_banho-lavatorio-condicoes" value="Bom" required></td>
                                                            <td><input type="radio" name="casa_banho-lavatorio-condicoes" value="Ruim" required></td>
                                                            <td><input type="radio" name="casa_banho-lavatorio-condicoes" value="manutencao" required></td>
                                                            <td><input type="text" name="obs_casa_banho-lavatorio-condicoes" placeholder="Observações..."></td>
                                                        </tr>
                                                        <tr>
                                                            <td>Torneira</td>
                                                            <td><input type="file" id="foto1-casa_banho-lavatorio-torneira" name="foto1[casa_banho-lavatorio-torneira]"  hidden></td>
                                                            <td><input type="radio" name="casa_banho-lavatorio-torneira" value="Novo" required></td>
                                                            <td><input type="radio" name="casa_banho-lavatorio-torneira" value="Bom" required></td>
                                                            <td><input type="radio" name="casa_banho-lavatorio-torneira" value="Ruim" required></td>
                                                            <td><input type="radio" name="casa_banho-lavatorio-torneira" value="manutencao" required></td>
                                                            <td><input type="text" name="obs_casa_banho-lavatorio-torneira" placeholder="Observações..."></td>
                                                        </tr>
                                                        <tr>
                                                            <td>Redutor de Pressão</td>
                                                            <td><input type="file" id="foto1-casa_banho-lavatorio-redutor_pressao" name="foto1[casa_banho-lavatorio-redutor_pressao]"  hidden></td>
                                                            <td><input type="radio" name="casa_banho-lavatorio-redutor_pressao" value="Novo" required></td>
                                                            <td><input type="radio" name="casa_banho-lavatorio-redutor_pressao" value="Bom" required></td>
                                                            <td><input type="radio" name="casa_banho-lavatorio-redutor_pressao" value="Ruim" required></td>
                                                            <td><input type="radio" name="casa_banho-lavatorio-redutor_pressao" value="manutencao" required></td>
                                                            <td><input type="text" name="obs_casa_banho-lavatorio-redutor_pressao" placeholder="Observações..."></td>
                                                        </tr>
                                                        <tr>
                                                            <td>Ralo</td>
                                                            <td><input type="file" id="foto1-casa_banho-lavatorio-ralo" name="foto1[casa_banho-lavatorio-ralo]"  hidden></td>
                                                            <td><input type="radio" name="casa_banho-lavatorio-ralo" value="Novo" required></td>
                                                            <td><input type="radio" name="casa_banho-lavatorio-ralo" value="Bom" required></td>
                                                            <td><input type="radio" name="casa_banho-lavatorio-ralo" value="Ruim" required></td>
                                                            <td><input type="radio" name="casa_banho-lavatorio-ralo" value="manutencao" required></td>
                                                            <td><input type="text" name="obs_casa_banho-lavatorio-ralo" placeholder="Observações..."></td>
                                                        </tr>
                                                        <tr>
                                                            <td>Sifão</td>
                                                            <td><input type="file" id="foto1-casa_banho-lavatorio-sifao" name="foto1[casa_banho-lavatorio-sifao]"  hidden></td>
                                                            <td><input type="radio" name="casa_banho-lavatorio-sifao" value="Novo" required></td>
                                                            <td><input type="radio" name="casa_banho-lavatorio-sifao" value="Bom" required></td>
                                                            <td><input type="radio" name="casa_banho-lavatorio-sifao" value="Ruim" required></td>
                                                            <td><input type="radio" name="casa_banho-lavatorio-sifao" value="manutencao" required></td>
                                                            <td><input type="text" name="obs_casa_banho-lavatorio-sifao" placeholder="Observações..."></td>
                                                        </tr>
                                                        <tr>
                                                            <td>Válvulas</td>
                                                            <td><input type="file" id="foto1-casa_banho-lavatorio-valvulas" name="foto1[casa_banho-lavatorio-valvulas]"  hidden></td>
                                                            <td><input type="radio" name="casa_banho-lavatorio-valvulas" value="Novo" required></td>
                                                            <td><input type="radio" name="casa_banho-lavatorio-valvulas" value="Bom" required></td>
                                                            <td><input type="radio" name="casa_banho-lavatorio-valvulas" value="Ruim" required></td>
                                                            <td><input type="radio" name="casa_banho-lavatorio-valvulas" value="manutencao" required></td>
                                                            <td><input type="text" name="obs_casa_banho-lavatorio-valvulas" placeholder="Observações..."></td>
                                                        </tr>
                                                        <tr>
                                                            <td>Móvel</td>
                                                            <td><input type="file" id="foto1-casa_banho-lavatorio-movel" name="foto1[casa_banho-lavatorio-movel]"  hidden></td>
                                                            <td><input type="radio" name="casa_banho-lavatorio-movel" value="Novo" required></td>
                                                            <td><input type="radio" name="casa_banho-lavatorio-movel" value="Bom" required></td>
                                                            <td><input type="radio" name="casa_banho-lavatorio-movel" value="Ruim" required></td>
                                                            <td><input type="radio" name="casa_banho-lavatorio-movel" value="manutencao" required></td>
                                                            <td><input type="text" name="obs_casa_banho-lavatorio-movel" placeholder="Observações..."></td>
                                                        </tr>
                                                        <tr>
                                                            <td>Suporte de Creme</td>
                                                            <td><input type="file" id="foto1-casa_banho-lavatorio-suporte_creme" name="foto1[casa_banho-lavatorio-suporte_creme]"  hidden></td>
                                                            <td><input type="radio" name="casa_banho-lavatorio-suporte_creme" value="Novo" required></td>
                                                            <td><input type="radio" name="casa_banho-lavatorio-suporte_creme" value="Bom" required></td>
                                                            <td><input type="radio" name="casa_banho-lavatorio-suporte_creme" value="Ruim" required></td>
                                                            <td><input type="radio" name="casa_banho-lavatorio-suporte_creme" value="manutencao" required></td>
                                                            <td><input type="text" name="obs_casa_banho-lavatorio-suporte_creme" placeholder="Observações..."></td>
                                                        </tr>
                                                        <tr>
                                                            <td>Espelho</td>
                                                            <td><input type="file" id="foto1-casa_banho-lavatorio-espelho" name="foto1[casa_banho-lavatorio-espelho]"  hidden></td>
                                                            <td><input type="radio" name="casa_banho-lavatorio-espelho" value="Novo" required></td>
                                                            <td><input type="radio" name="casa_banho-lavatorio-espelho" value="Bom" required></td>
                                                            <td><input type="radio" name="casa_banho-lavatorio-espelho" value="Ruim" required></td>
                                                            <td><input type="radio" name="casa_banho-lavatorio-espelho" value="manutencao" required></td>
                                                            <td><input type="text" name="obs_casa_banho-lavatorio-espelho" placeholder="Observações..."></td>
                                                        </tr>
                                                        <tr>
                                                            <td>Suporte de Papel de Mão</td>
                                                            <td><input type="file" id="foto1-casa_banho-lavatorio-suporte_papel_mao" name="foto1[casa_banho-lavatorio-suporte_papel_mao]"  hidden></td>
                                                            <td><input type="radio" name="casa_banho-lavatorio-suporte_papel_mao" value="Novo" required></td>
                                                            <td><input type="radio" name="casa_banho-lavatorio-suporte_papel_mao" value="Bom" required></td>
                                                            <td><input type="radio" name="casa_banho-lavatorio-suporte_papel_mao" value="Ruim" required></td>
                                                            <td><input type="radio" name="casa_banho-lavatorio-suporte_papel_mao" value="manutencao" required></td>
                                                            <td><input type="text" name="obs_casa_banho-lavatorio-suporte_papel_mao" placeholder="Observações..."></td>
                                                        </tr>
                                                    </tbody>
                                                </table>

                                            <!-- BANHO -->
                                            	<table class="tabela-inspecao">
                                                    <colgroup>
                                                        <col style="width: 30%;">
                                                        <col style="width: 8%;">
                                                        <col style="width: 8%;">
                                                        <col style="width: 8%;">
                                                        <col style="width: 8%;">
                                                        <col style="width: 8%;">
                                                        <col style="width: 30%;">
                                                    </colgroup>
                                                    <thead>
                                                        <tr>
                                                            <th>🚿 Banho</th>
                                                            <th>📷</th>
                                                            <th>Novo</th>
                                                            <th>Bom</th>
                                                            <th>Ruim</th>
                                                            <th>Atenção</th>
                                                            <th>Observação</th>
                                                        </tr>
                                                    </thead>
                                                    <tbody>
                                                        <tr>    
                                                            <td>Condições gerais</td>
                                                            <td><input type="file" id="foto1-casa_banho-banho-condicoes" name="foto1[casa_banho-banho-condicoes]" hidden></td>
                                                            <td><input type="radio" name="casa_banho-banho-condicoes" value="Novo" required></td>
                                                            <td><input type="radio" name="casa_banho-banho-condicoes" value="Bom" required></td>
                                                            <td><input type="radio" name="casa_banho-banho-condicoes" value="Ruim" required></td>
                                                            <td><input type="radio" name="casa_banho-banho-condicoes" value="manutencao" required></td>
                                                            <td><input type="text" name="obs_casa_banho-banho-condicoes" placeholder="Observações..."></td>
                                                        </tr>
                                                        <tr>
                                                            <td>Chuveiro</td>
                                                            <td><input type="file" id="foto1-casa_banho-banho-chuveiro" name="foto1[casa_banho-banho-chuveiro]"  hidden></td>
                                                            <td><input type="radio" name="casa_banho-banho-chuveiro" value="Novo" required></td>
                                                            <td><input type="radio" name="casa_banho-banho-chuveiro" value="Bom" required></td>
                                                            <td><input type="radio" name="casa_banho-banho-chuveiro" value="Ruim" required></td>
                                                            <td><input type="radio" name="casa_banho-banho-chuveiro" value="manutencao" required></td>
                                                            <td><input type="text" name="obs_casa_banho-banho-chuveiro" placeholder="Observações..."></td>
                                                        </tr>
                                                        <tr>
                                                            <td>Suporte de Ducha</td>
                                                            <td><input type="file" id="foto1-casa_banho-banho-suporte_ducha" name="foto1[casa_banho-banho-suporte_ducha]"  hidden></td>
                                                            <td><input type="radio" name="casa_banho-banho-suporte_ducha" value="Novo" required></td>
                                                            <td><input type="radio" name="casa_banho-banho-suporte_ducha" value="Bom" required></td>
                                                            <td><input type="radio" name="casa_banho-banho-suporte_ducha" value="Ruim" required></td>
                                                            <td><input type="radio" name="casa_banho-banho-suporte_ducha" value="manutencao" required></td>
                                                            <td><input type="text" name="obs_casa_banho-banho-suporte_ducha" placeholder="Observações..."></td>
                                                        </tr>
                                                        <tr>
                                                            <td>Redutor de Pressão</td>
                                                            <td><input type="file" id="foto1-casa_banho-banho-redutor_pressao" name="foto1[casa_banho-banho-redutor_pressao]"  hidden></td>
                                                            <td><input type="radio" name="casa_banho-banho-redutor_pressao" value="Novo" required></td>
                                                            <td><input type="radio" name="casa_banho-banho-redutor_pressao" value="Bom" required></td>
                                                            <td><input type="radio" name="casa_banho-banho-redutor_pressao" value="Ruim" required></td>
                                                            <td><input type="radio" name="casa_banho-banho-redutor_pressao" value="manutencao" required></td>
                                                            <td><input type="text" name="obs_casa_banho-banho-redutor_pressao" placeholder="Observações..."></td>
                                                        </tr>
                                                        <tr>
                                                            <td>Mangueira</td>
                                                            <td><input type="file" id="foto1-casa_banho-banho-mangueira" name="foto1[casa_banho-banho-mangueira]"  hidden></td>
                                                            <td><input type="radio" name="casa_banho-banho-mangueira" value="Novo" required></td>
                                                            <td><input type="radio" name="casa_banho-banho-mangueira" value="Bom" required></td>
                                                            <td><input type="radio" name="casa_banho-banho-mangueira" value="Ruim" required></td>
                                                            <td><input type="radio" name="casa_banho-banho-mangueira" value="manutencao" required></td>
                                                            <td><input type="text" name="obs_casa_banho-banho-mangueira" placeholder="Observações..."></td>
                                                        </tr>
                                                        <tr>
                                                            <td>Registro</td>
                                                            <td><input type="file" id="foto1-casa_banho-banho-registro" name="foto1[casa_banho-banho-registro]"  hidden></td>
                                                            <td><input type="radio" name="casa_banho-banho-registro" value="Novo" required></td>
                                                            <td><input type="radio" name="casa_banho-banho-registro" value="Bom" required></td>
                                                            <td><input type="radio" name="casa_banho-banho-registro" value="Ruim" required></td>
                                                            <td><input type="radio" name="casa_banho-banho-registro" value="manutencao" required></td>
                                                            <td><input type="text" name="obs_casa_banho-banho-registro" placeholder="Observações..."></td>
                                                        </tr>
                                                        <tr>
                                                            <td>Cortina</td>
                                                            <td><input type="file" id="foto1-casa_banho-banho-cortina" name="foto1[casa_banho-banho-cortina]"  hidden></td>
                                                            <td><input type="radio" name="casa_banho-banho-cortina" value="Novo" required></td>
                                                            <td><input type="radio" name="casa_banho-banho-cortina" value="Bom" required></td>
                                                            <td><input type="radio" name="casa_banho-banho-cortina" value="Ruim" required></td>
                                                            <td><input type="radio" name="casa_banho-banho-cortina" value="manutencao" required></td>
                                                            <td><input type="text" name="obs_casa_banho-banho-cortina" placeholder="Observações..."></td>
                                                        </tr>
                                                        <tr>
                                                            <td>Suporte de Gel de Banho</td>
                                                            <td><input type="file" id="foto1-casa_banho-banho-suporte_gel_banho" name="foto1[casa_banho-banho-suporte_gel_banho]"  hidden></td>
                                                            <td><input type="radio" name="casa_banho-banho-suporte_gel_banho" value="Novo" required></td>
                                                            <td><input type="radio" name="casa_banho-banho-suporte_gel_banho" value="Bom" required></td>
                                                            <td><input type="radio" name="casa_banho-banho-suporte_gel_banho" value="Ruim" required></td>
                                                            <td><input type="radio" name="casa_banho-banho-suporte_gel_banho" value="manutencao" required></td>
                                                            <td><input type="text" name="obs_casa_banho-banho-suporte_gel_banho" placeholder="Observações..."></td>
                                                        </tr>
                                                    </tbody>
                                                </table>

                                            <!-- LUZES DA CASA DE BANHO -->
                                            	<table class="tabela-inspecao">
                                                    <colgroup>
                                                        <col style="width: 30%;">
                                                        <col style="width: 8%;">
                                                        <col style="width: 8%;">
                                                        <col style="width: 8%;">
                                                        <col style="width: 8%;">
                                                        <col style="width: 8%;">
                                                        <col style="width: 30%;">
                                                    </colgroup>
                                                    <thead>
                                                        <tr>
                                                            <th>💡 Luzes</th>
                                                            <th>📷</th>
                                                            <th>Novo</th>
                                                            <th>Bom</th>
                                                            <th>Ruim</th>
                                                            <th>Atenção</th>
                                                            <th>Observação</th>
                                                        </tr>
                                                    </thead>
                                                    <tbody>
                                                        <tr>
                                                            <td>Noturna</td>
                                                            <td><input type="file" id="foto1-casa_banho-luzes-noturna" name="foto1[casa_banho-luzes-noturna]"  hidden></td>
                                                            <td><input type="radio" name="casa_banho-luzes-noturna" value="Novo" required></td>
                                                            <td><input type="radio" name="casa_banho-luzes-noturna" value="Bom" required></td>
                                                            <td><input type="radio" name="casa_banho-luzes-noturna" value="Ruim" required></td>
                                                            <td><input type="radio" name="casa_banho-luzes-noturna" value="manutencao" required></td>
                                                            <td><input type="text" name="obs_casa_banho-luzes-noturna" placeholder="Observações..."></td>
                                                        </tr>
                                                        <tr>
                                                            <td>Lavatório</td>
                                                            <td><input type="file" id="foto1-casa_banho-luzes-lavatorio" name="foto1[casa_banho-luzes-lavatorio]"  hidden></td>
                                                            <td><input type="radio" name="casa_banho-luzes-lavatorio" value="Novo" required></td>
                                                            <td><input type="radio" name="casa_banho-luzes-lavatorio" value="Bom" required></td>
                                                            <td><input type="radio" name="casa_banho-luzes-lavatorio" value="Ruim" required></td>
                                                            <td><input type="radio" name="casa_banho-luzes-lavatorio" value="manutencao" required></td>
                                                            <td><input type="text" name="obs_casa_banho-luzes-lavatorio" placeholder="Observações..."></td>
                                                        </tr>
                                                        <tr>
                                                            <td>Banho</td>
                                                            <td><input type="file" id="foto1-casa_banho-luzes-banho" name="foto1[casa_banho-luzes-banho]"  hidden></td>
                                                            <td><input type="radio" name="casa_banho-luzes-banho" value="Novo" required></td>
                                                            <td><input type="radio" name="casa_banho-luzes-banho" value="Bom" required></td>
                                                            <td><input type="radio" name="casa_banho-luzes-banho" value="Ruim" required></td>
                                                            <td><input type="radio" name="casa_banho-luzes-banho" value="manutencao" required></td>
                                                            <td><input type="text" name="obs_casa_banho-luzes-banho" placeholder="Observações..."></td>
                                                        </tr>
                                                    </tbody>
                                                </table>

                                            <!-- PISO DA CASA DE BANHO -->
                                            <table class="tabela-inspecao">
                                                    <colgroup>
                                                        <col style="width: 30%;">
                                                        <col style="width: 8%;">
                                                        <col style="width: 8%;">
                                                        <col style="width: 8%;">
                                                        <col style="width: 8%;">
                                                        <col style="width: 8%;">
                                                        <col style="width: 30%;">
                                                    </colgroup>
                                                    <thead>
                                                        <tr>
                                                            <th>🧱 Piso</th>
                                                            <th>📷</th>
                                                            <th>Novo</th>
                                                            <th>Bom</th>
                                                            <th>Ruim</th>
                                                            <th>Atenção</th>
                                                            <th>Observação</th>
                                                        </tr>
                                                    </thead>
                                                    <tbody>
                                                        <tr>    
                                                            <td>Condições gerais</td>
                                                            <td><input type="file" id="foto1-casa_banho-piso-condicoes" name="foto1[casa_banho-piso-condicoes]" hidden></td>
                                                            <td><input type="radio" name="casa_banho-piso-condicoes" value="Novo" required></td>
                                                            <td><input type="radio" name="casa_banho-piso-condicoes" value="Bom" required></td>
                                                            <td><input type="radio" name="casa_banho-piso-condicoes" value="Ruim" required></td>
                                                            <td><input type="radio" name="casa_banho-piso-condicoes" value="manutencao" required></td>
                                                            <td><input type="text" name="obs_casa_banho-piso-condicoes" placeholder="Observações..."></td>
                                                        </tr>
                                                        <tr>
                                                            <td>Tampa</td>
                                                            <td><input type="file" id="foto1-casa_banho-piso-tampa" name="foto1[casa_banho-piso-tampa]"  hidden></td>
                                                            <td><input type="radio" name="casa_banho-piso-tampa" value="Novo" required></td>
                                                            <td><input type="radio" name="casa_banho-piso-tampa" value="Bom" required></td>
                                                            <td><input type="radio" name="casa_banho-piso-tampa" value="Ruim" required></td>
                                                            <td><input type="radio" name="casa_banho-piso-tampa" value="manutencao" required></td>
                                                            <td><input type="text" name="obs_casa_banho-piso-tampa" placeholder="Observações..."></td>
                                                        </tr>
                                                    </tbody>
                                                </table>

                                            <!-- TETO DA CASA DE BANHO -->
                                                <table class="tabela-inspecao">
                                                    <colgroup>
                                                        <col style="width: 30%;">
                                                        <col style="width: 8%;">
                                                        <col style="width: 8%;">
                                                        <col style="width: 8%;">
                                                        <col style="width: 8%;">
                                                        <col style="width: 8%;">
                                                        <col style="width: 30%;">
                                                    </colgroup>
                                                    <thead>
                                                        <tr>
                                                            <th>🛑 Teto</th>
                                                            <th>📷</th>
                                                            <th>Novo</th>
                                                            <th>Bom</th>
                                                            <th>Ruim</th>
                                                            <th>Atenção</th>
                                                            <th>Observação</th>
                                                        </tr>
                                                    </thead>
                                                    <tbody>
                                                        <tr>    
                                                            <td>Condições gerais</td>
                                                            <td><input type="file" id="foto1-casa_banho-teto-condicoes" name="foto1[casa_banho-teto-condicoes]" hidden></td>
                                                            <td><input type="radio" name="casa_banho-teto-condicoes" value="Novo" required></td>
                                                            <td><input type="radio" name="casa_banho-teto-condicoes" value="Bom" required></td>
                                                            <td><input type="radio" name="casa_banho-teto-condicoes" value="Ruim" required></td>
                                                            <td><input type="radio" name="casa_banho-teto-condicoes" value="manutencao" required></td>
                                                            <td><input type="text" name="obs_casa_banho-teto-condicoes" placeholder="Observações..."></td>
                                                        </tr>
                                                        <tr>
                                                            <td>Alçapões</td>
                                                            <td><input type="file" id="foto1-casa_banho-teto-alcapoes" name="foto1[casa_banho-teto-alcapoes]"  hidden></td>
                                                            <td><input type="radio" name="casa_banho-teto-alcapoes" value="Novo" required></td>
                                                            <td><input type="radio" name="casa_banho-teto-alcapoes" value="Bom" required></td>
                                                            <td><input type="radio" name="casa_banho-teto-alcapoes" value="Ruim" required></td>
                                                            <td><input type="radio" name="casa_banho-teto-alcapoes" value="manutencao" required></td>
                                                            <td><input type="text" name="obs_casa_banho-teto-alcapoes" placeholder="Observações..."></td>
                                                        </tr>
                                                        <tr>
                                                            <td>Exaustores</td>
                                                            <td><input type="file" id="foto1-casa_banho-teto-exaustores" name="foto1[casa_banho-teto-exaustores]"  hidden></td>
                                                            <td><input type="radio" name="casa_banho-teto-exaustores" value="Novo" required></td>
                                                            <td><input type="radio" name="casa_banho-teto-exaustores" value="Bom" required></td>
                                                            <td><input type="radio" name="casa_banho-teto-exaustores" value="Ruim" required></td>
                                                            <td><input type="radio" name="casa_banho-teto-exaustores" value="manutencao" required></td>
                                                            <td><input type="text" name="obs_casa_banho-teto-exaustores" placeholder="Observações..."></td>
                                                        </tr>
                                                    </tbody>
                                                </table>
                </div>

                <div id="historico" style="display: none;">
                    <table id="inspecoesRealizadas" data-titulo="Histórico de inspeções">
                        <thead>

                            <tr>
                                <th>Data</th>
                                <th>Quarto</th>
                                <th>Usuário</th>
                                <th>Excluir</th>
                            <colgroup>
                                <col style="width: 32%;">
                                <col style="width: 31%;">
                                <col style="width: 32%;">
                                <col style="width: 5%;">
                            </colgroup>
                            </tr>
                        </thead>
                            <tbody>
                            </tbody>
                    </table>
                </div>
                <div id="modalConflitos" class="modal" style="display:none;">
                <div class="modal-content">
                    <h3>Conflitos de status encontrados</h3>
                    <form id="formConflitos"></form>
                    <button id="confirmarConflitos">Confirmar</button>
                    <button id="cancelarConflitos">Cancelar</button>
                </div>
                </div>

                <style>
                .modal { position:fixed; top:0; left:0; width:100%; height:100%;
                        background:rgba(0,0,0,0.5); display:flex; justify-content:center; align-items:center; }
                .modal-content { background:#fff; padding:20px; border-radius:8px; width:80%; max-width:500px; }
                .conf-item { margin-bottom:10px; }
                </style>
            </section> 
        </main>


        <!-- Scripts -->

        <script>
        // Função para seleção em massa
        document.querySelectorAll('input[name="geral"]').forEach(radio => {
            radio.addEventListener('change', function() {
                if(this.checked && confirm(`Marcar todos os itens como "${this.value}"?`)) {
                    document.querySelectorAll(`input[type="radio"][value="${this.value}"]:not([name="geral"])`).forEach(r => {
                        r.checked = true;
                    });
                }
            });
        });
        </script>
        <script>
            const nivelAcesso = "<?php echo $_SESSION['nivel_acesso']; ?>";
            const nomeUsuario = "<?php echo htmlspecialchars($_SESSION['usuario_nome'] ?? '', ENT_QUOTES); ?>";
        </script>
        <script src="js/inspecao.js"></script>
        <script src="js/common.js"></script>
        <!--Comentar linha abaixo 
    <script src="https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit"></script>-->
    	<script src="js/config.js"></script>
        <script>headerEye();</script>
        <script>mostrarClimaComFrase();</script>
        <script>menuNav();</script>
        <script>ativarOtimizacaoDeImagens({maxDim: 800, quality: 0.6, forceJpeg: true, onlyIfBiggerThanKB: 150});</script> 
        <div id="mensagemStatus" class="toast"></div>
        
        <div id="gatman-toast-container"><!-- Popup de Novidades GatMan -->
        <script>
            document.addEventListener("DOMContentLoaded", () => {
            // Adiciona botão de imprimir
            inserirBotaoNaTopBar({
            icone: "/imagens/upload/print.png",
            titulo: "Imprimir tabela",
            callback: imprimirTabelaVisivel,
            posicao: "fim"
            });
                criarBotaoFiltrosGlobal();
            });
            
        </script>

    </body>
</html>