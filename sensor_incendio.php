<?php
require_once "php/verifica_login.php"; 
//session_start();
$nivel = $_SESSION['nivel_acesso'] ?? '';
$nome = $_SESSION['usuario_nome'] ?? '';
require_once "php/conexao.php";
// Conecta ao banco de dados
/*try {
    $host = 'sql206.infinityfree.com';
    $dbname = 'if0_38735832_gatman';
    $username = 'if0_38735832';
    $password = 'Mclaren0000007'; // Troque para uma variável de ambiente em produção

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
    <meta name="description" content="Inspeção de sensores de incêndio - GatMan"/>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css">
    <link rel="stylesheet" href="css/main.css">  
    <link rel="stylesheet" href="css/apontamentos.css">
    <link rel="icon" type="image/gif" href="favicon.gif">
    <title>GatMan - Sensores de incêndio</title>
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
        <section id="filtros">
            <div id="divisorH2">
                <h2>Sensores de incêndio</h2>
            </div>

            <div class="top-bar">
                <?php if ($nivel === 'admin'): ?>
                <button class="active" title= "Cadastro de inspeção"  onclick="mostrarSecao('cadastro')">📝 Cadastro</button>
                <?php endif; ?>
                <button title= "Histórico de inspeções"onclick="mostrarSecao('historico')">🗂️ Histórico</button>
                <button title= "Registro de alarmes das centrais" onclick="mostrarSecao('alarmes')">🚨 Alarmes</button>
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
                    
            <!-- Alarme -->
            
            <div id="alarmes" style="display: none;">
                <div id="divisorH3">
                    <h3>Plano de segurança</h3>
                </div>
                <input type="hidden" id="editId" name="id">

                <div class="form-alarme">
                    <div class="linha-form">
                        <div class="campo-form">
                            <label for="central">Central</label>
                            <select id="central">
                                <option value="">Selecione o prédio</option>
                                <option value="gat1">Gat 1</option>
                                <option value="gat2">Gat 2</option>
                            </select>
		                </div>
                        <div class="campo-form">
                            <label for="tipo">Tipo de alarme</label>
                            <select id="tipo" name="tipo">
                                <option value="">Selecione o tipo do alarme</option>
                                <option value="avaria">Avaria</option>
                                <option value="fogo">Fogo</option>
                            </select>
                        </div>                      
                        <div class="campo-form">
                            <label for="local">Local</label>
                            <select id="local" name="local">
                                <option value="">Selecione o local</option>
                                <!-- Térreo -->
                                <option value="gat1">Gat 1 - Geral</option>
                                <option value="gat2">Gat 2 - Geral</option>
                                <option value="corredores">Corredores</option>
                                <option value="recepcao">Recepção</option>
                                <option value="back">Back Office</option>
                                <option value="oficio_0">Ofício Housekeeping</option>
                                <option value="servidores">Servidores</option>
                                <option value="elevador">Elevador</option>
                                <option value="waiting_room">Waiting Room</option>
                                <option value="escritorio">Escritório gerência</option>
                                <option value="escada">Escada principal</option>
                                <option value="escada_emergencia">Escada emergência</option>                                    
                                <option value="casas_banho">C/B clientes</option>
                                <option value="bastidor_malagata">Bastidor da Malagata</option>
                                <option value="malagata">Malagata</option>
                                <option value="elevador_gat2">Elevador - Gat 2</option>
                                <option value="garagem">Garagem - Malagata/Gat 2</option>                                                                        
                                <!-- 1º Andar -->
                                <option value="1andar">1º andar</option>
                                <option value="101">101</option>
                                <option value="102">102</option>
                                <option value="103">103</option>
                                <option value="104">104</option>
                                <option value="105">105</option>
                                <option value="113">113 - Gat 2</option>
                                <option value="114">114 - Gat 2</option>
                                <option value="115">115 - Gat 2</option>
                                <option value="116">116 - Gat 2</option>
                                <option value="117">117 - Gat 2</option>
                                <option value="pequeno_almoco">Área de Pequeno almoço</option>
                                <option value="oficio_1">Ofício Housekeeping</option>
                                <option value="room_room">Room Room</option>
                                <option value="terraco">Terraço</option>
                                <option value="corredor_gat2">Corredor - Gat 2</option>
                                <option value="terraco_gat2">Terraço - Gat 2</option>
                                <option value="escada_emergencia_gat2">Escada emergência Gat 2</option>                                                                        

                                <!-- 2º Andar -->
                                <option value="2andar">2º andar</option>                                    
                                <option value="201">201</option>
                                <option value="202">202</option>
                                <option value="203">203</option>
                                <option value="204">204</option>
                                <option value="205">205</option>
                                <option value="206">206</option>
                                <option value="207">207</option>
                                <option value="208">208</option>
                                <option value="ce2">Corredor Esq. 2º andar</option>
                                <option value="cc2">Elevador 2º andar</option>
                                <option value="cd2">Corredor Dir. 2º andar</option>
                                <option value="209">209</option>
                                <option value="210">210</option>
                                <option value="211">211</option>
                                <option value="212">212</option>
                                <option value="213">213 - Gat 2</option>
                                <option value="214">214 - Gat 2</option>
                                <option value="215">215 - Gat 2</option>
                                <option value="216">216 - Gat 2</option>
                                <option value="217">217 - Gat 2</option>
                                <option value="vestiario_feminino">Vestiário feminino</option>
                                <option value="vestiario_masculino">Vestiário masculino</option>
                                <option value="refeitorio">Refeitório - Gat 2</option>
                                <!-- 3º Andar -->
                                <option value="3andar">3º andar</option>                                    
                                <option value="301">301</option>
                                <option value="302">302</option>
                                <option value="303">303</option>
                                <option value="304">304</option>
                                <option value="305">305</option>
                                <option value="306">306</option>
                                <option value="307">307</option>
                                <option value="308">308</option>
                                <option value="ce3">Corredor Esq. 3º andar</option>
                                <option value="cc3">Elevador 3º andar</option>
                                <option value="cd3">Corredor Dir. 3º andar</option>
                                <option value="309">309</option>
                                <option value="310">310</option>
                                <option value="311">311</option>
                                <option value="312">312</option>
                                <option value="oficio_3">Ofício Housekeeping</option>
                                <option value="armazem">Armazém</option>                                                                        
                                <option value="area_tecnica_gat2">Área Técnica - Gat 2</option>
                                <!-- 4º Andar -->
                                <option value="4andar">4º andar</option>                                    
                                <option value="401">401</option>
                                <option value="402">402</option>
                                <option value="403">403</option>
                                <option value="404">404</option>
                                <option value="405">405</option>
                                <option value="406">406</option>
                                <option value="407">407</option>
                                <option value="408">408</option>
                                <option value="ce4">Corredor Esq. 4º andar</option>
                                <option value="cc4">Elevador 4º andar</option>
                                <option value="cd4">Corredor Dir. 4º andar</option>
                                <option value="409">409</option>
                                <option value="410">410</option>
                                <option value="411">411</option>
                                <option value="412">412</option>
                                <option value="oficio_manutencao">Ofício Manutenção</option>
                                <option value="oficio_4">Ofício Housekeeping</option>
                                <!-- 5º Andar -->
                                <option value="5andar">5º andar</option>                                    
                                <option value="501">501</option>
                                <option value="502">502</option>
                                <option value="503">503</option>
                                <option value="504">504</option>
                                <option value="505">505</option>
                                <option value="506">506</option>
                                <option value="507">507</option>
                                <option value="508">508</option>
                                <option value="ce5">Corredor Esq. 5º andar</option>
                                <option value="cc5">Elevador 5º andar</option>
                                <option value="cd5">Corredor Dir. 5º andar</option>                                
                                <option value="509">509</option>
                                <option value="510">510</option>
                                <option value="511">511</option>
                                <option value="512">512</option>
                                <option value="lavanderia">Lavanderia</option>
                                <option value="oficio_chefia">Ofício Housekeeping chefia</option>
                                <!-- 6º Andar -->
                                <option value="6andar">6º andar</option>                                    
                                <option value="601">601</option>
                                <option value="602">602</option>
                                <option value="603">603</option>
                                <option value="604">604</option>
                                <option value="ce6">Corredor Esq. 6º andar</option>
                                <option value="cc6">Elevador 6º andar</option>
                                <option value="cd6">Corredor Dir. 6º andar</option>                                
                                <option value="605">605</option>
                                <option value="606">606</option>
                                <option value="607">607</option>
                                <option value="608">608</option>
                                <option value="area_tecnica">Área Técnica</option>
                                <option value="oficio_6">Ofício Housekeeping</option>
                            </select>
                        </div>
                        <div class="campo-form">
                            <label for="data">Data:</label>
                            <input type="date" id="data" name="data">
                        </div>
                    </div>    
                    <div class="linha-form">

                        <div class="campo-form">
                            <label for="medida">Medida tomada</label>
                            <input type="text" id="medida" name="medida">
                        </div>
                        <div class="campo-form">
                            <label for="obs">Observações</label>
                            <input type="text" id="observacoes" name="observacoes">
                        </div>
                        <div class="campo-form">
                            <label for="usuario">Feito por:</label>
                            <input type="text" id="usuario" name="usuario">
                        </div>
                        <button title= "Salvar alarme" class="salvar-btn" onclick="salvarAlarme()">💾 Salvar</button>
                	</div>
				</div>
                <div class="tabela-wrapper">
                	<table class="tabela-alarmes" data-titulo="Alarmes">
                        <thead>
                            <tr>
                            	<th>Gat 1</th>
                            </tr>
                            <tr>
                                <th>Tipo</th>
                                <th>Data</th>
                                <th>Local</th>
                                <th>Medida tomada</th>
                                <th>Observações</th>
                                <th>Feito por:</th>
                                <th>Ações</th>
                            </tr>
                        </thead>
                        <tbody id="historicoGat1"></tbody>
                    </table>
            	</div>
                
                <div class="tabela-wrapper">
                	<table class="tabela-alarmes" data-titulo="Alarmes">
                        <thead>
                            <tr>
                            	<th>Gat 2</th>
                            </tr>
                            <tr>
                                <th>Tipo</th>
                                <th>Data</th>
                                <th>Local</th>
                                <th>Medida tomada</th>
                                <th>Observações</th>
                                <th>Feito por:</th>
                                <th>Ações</th>
                            </tr>
                        </thead>
                        <tbody id="historicoGat2"></tbody>
                    </table>
            	</div>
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

    <script>
    const nivelAcesso = "<?php echo $_SESSION['nivel_acesso'] ?? ''; ?>";
    const nomeUsuario = "<?php echo htmlspecialchars($_SESSION['usuario_nome'] ?? '', ENT_QUOTES); ?>";
    </script>
    <script src="js/common.js" defer></script>
    <script src="js/sensor_incendio.js" defer></script>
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
