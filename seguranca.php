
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
        <title>GatMan - Segurança</title>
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

                <section id="cadastro">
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

                        <button type="button" id="salvarInspecaoSegurancaBtn" class="radio-btn" title="Salvar inspeção" style="background-color: #3ab826;">💾 Salvar</button>

                        <input type="radio" name="geralSeguranca" id="geralSeguranca_novo" value="Novo">
                        <label for="geralSeguranca_novo" class="radio-btn" title="Marca Novo em todos os itens do andar" style="background-color: #3498db;">Novo</label>

                        <input type="radio" name="geralSeguranca" id="geralSeguranca_bom" value="Bom">
                        <label for="geralSeguranca_bom" class="radio-btn" title="Marca Bom em todos os itens do andar" style="background-color: #3ab826;">Bom</label>

                        <input type="radio" name="geralSeguranca" id="geralSeguranca_ruim" value="Ruim">
                        <label for="geralSeguranca_ruim" class="radio-btn" title="Marca Ruim em todos os itens do andar" style="background-color: #ffc107;">Ruim</label>

                        <input type="radio" name="geralSeguranca" id="geralSeguranca_manutencao" value="manutencao">
                        <label for="geralSeguranca_manutencao" class="radio-btn" title="Marca Atenção em todos os itens do andar" style="background-color: #dc3545;">Atenção</label>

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
                    </div>
                </section>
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