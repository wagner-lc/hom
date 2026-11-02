    <?php
    require_once "php/verifica_login.php"; 
    //session_start();
    $nivel = $_SESSION['nivel_acesso'] ?? '';
    $nome = $_SESSION['usuario_nome'] ?? '';
    require_once "php/conexao.php";

    ?>

    <!DOCTYPE html>
    <html lang="pt-BR">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <meta name="description" content="Medidas de controle de legionella - GatMan">
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css">    
        <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/photoswipe@5.4.4/dist/photoswipe.css">
        <link rel="stylesheet" href="css/main.css">  
        <link rel="stylesheet" href="css/apontamentos.css">
        <link rel="icon" type="image/gif" href="favicon.gif">
        <link rel="stylesheet" href="https://cdn.datatables.net/3.1.3/css/dataTables.dataTables.css">
        <link rel="stylesheet" href="https://cdn.datatables.net/buttons/4.1.2/css/buttons.dataTables.min.css">        
        <title>GatMan - Medidas de controle de legionella</title>
    </head>
    <body>
        <header>
            <div id="infoLinha">
                <span id="dataAtual">Carregando data...</span>
                <span id="clima" style="display: none;">Carregando clima...</span>
            </div>
            <div id="headerGat"></div>
        </header>
        <nav id="menuNav" class="menuNav"></nav>

    <main>

        <section id="apontamentos">

            <!-- =====================================================
                BREADCRUMB
            ====================================================== -->

            <div class="breadcrumb-gatman"></div>


            <!-- =====================================================
                CABEÇALHO DA PÁGINA
            ====================================================== -->

            <div class="cabecalho-pagina">

                <!-- TÍTULO -->

                <div class="titulo-pagina">

                    <i class="fa-solid fa-bacteria"></i>


                    <div class="titulo-pagina-texto">
                        <h2>Medidas de controle de legionella</h2>
                        <p>Histórico das leituras de água registradas no GatMan.</p>
                    </div>

                </div>


                <!-- BARRA DE AÇÕES -->

                <div class="barra-acoes">

                    <?php if ($nivel === 'admin'): ?>

                        <button
                            type="button"
                            class="btn-novo"
                            title="Nova manutenção de legionella"
                            onclick="abrirModalLegionella()"
                        >
                            <span>＋</span>
                            Novo
                        </button>

                    <?php endif; ?>

                </div>

            </div>


            <!-- =====================================================
                CONTEÚDO
            ====================================================== -->

            <div id="historico">

                <div id="historico"></div>

            </div>

        </section>


        <!-- =========================================================
            BARRA CONTEXTUAL
        ========================================================= -->

        <div id="barraContextual" class="barra-contextual">

            <div class="barra-contextual-info">

                <span id="contadorSelecionados">
                    0 selecionados
                </span>

            </div>

            <div class="barra-contextual-acoes">

                <?php if ($nivel === 'admin'): ?>

                    <button
                        type="button"
                        id="btnExcluirSelecionados"
                        class="btn-contextual btn-contextual-excluir"
                        title="Excluir selecionados"
                    >
                        🗑 Excluir
                    </button>

                <?php endif; ?>

                <button
                    type="button"
                    id="btnFecharContextual"
                    class="btn-contextual-fechar"
                    title="Cancelar seleção"
                >
                    ×
                </button>

            </div>

        </div>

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
    <script src="js/legionella.js" defer></script>   
    <script src="js/config.js" defer></script>
    
    <script>ativarOtimizacaoDeImagens({maxDim: 800, quality: 0.7, forceJpeg: true, onlyIfBiggerThanKB: 150});</script>    
 
    <script src="https://cdn.datatables.net/3.1.3/js/dataTables.js"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js"></script>

    <script src="https://cdn.datatables.net/buttons/4.1.2/js/dataTables.buttons.min.js"></script>

    <script src="https://cdn.datatables.net/buttons/4.1.2/js/buttons.html5.min.js"></script>

    <script src="https://cdn.datatables.net/buttons/4.1.2/js/buttons.print.min.js"></script>
            
</body>
</html>

<?php
require_once "php/verifica_login.php"; 
session_start();
$nivel = $_SESSION['nivel_acesso'] ?? '';
$nome = $_SESSION['usuario_nome'] ?? '';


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
}
?>
<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
    <meta name="description" content="Medição de Legionella - GatMan"/>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css">
    <link rel="stylesheet" href="css/main.css">  
    <link rel="stylesheet" href="css/apontamentos.css">
    <link rel="icon" type="image/gif" href="favicon.gif">
    <title>GatMan - Legionella</title>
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
                <h2>Medidas de controle de Legionella</h2>
            </div>

            <div class="top-bar">
                <?php if ($nivel === 'admin'): ?>
                <button class="active" title= "Cadastro de medição"  onclick="mostrarSecao('cadastro')">📝 Cadastro</button>
                <?php endif; ?>
                <button title= "Histórico de medição"onclick="mostrarSecao('historico')">🗂️ Histórico</button>
            </div>

            <div id="cadastro">
                <?php if ($nivel === 'admin'): ?>
                <div id="divisorH3">
                    <h3>Medições</h3>
                </div>

                <div class="form-container">
                    <div class="linha-form-top">
                        <div class="campo-form">
                        <label for="data_pc">Data:</label>
                        <input type="date" id="data_pc" title= "*Data NÃO obrigatória, caso não preenchida o registro será feito com a data de hoje" name="data">
                        </div>
                        <div class="campo-form">
                        <label for="obs">Observações:</label>
                        <input type="text" id="obs" name="obs">
                        </div>
                        <div class="botoes-form">
                            <button class="salvar-btn" title= "Salvar medição" onclick="salvarInspecao()">💾 Salvar</button>
                        </div>
                    </div>
                        <h4>Quarto</h4>
                    <div class="linha-form">
                        <div class="campo-form">
                            <label for="quarto">Número do Quarto:</label>
                                <select id="localLegionella" name="quarto">
                                    <option value="">Selecione o local</option>
                                    <!-- Térreo -->
                                    <option value="casas_banho">C/B clientes</option>
                                   
                                    <!-- 1º Andar -->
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
                                    <option value="213">213 - Gat 2</option>
                                    <option value="214">214 - Gat 2</option>
                                    <option value="215">215 - Gat 2</option>
                                    <option value="216">216 - Gat 2</option>
                                    <option value="217">217 - Gat 2</option>
                                    <option value="vestiario_feminino">Vestiário feminino</option>
                                    <option value="vestiario_masculino">Vestiário masculino</option>
                                    <option value="refeitorio">Refeitório - Gat 2</option>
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
                                    <option value="area_tecnica_gat2">Área Técnica - Gat 2</option>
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
                                    <option value="oficio_manutencao">Ofício Manutenção</option>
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
                                    <option value="lavanderia">Lavanderia</option>
                                    <!-- 6º Andar -->
                                    <option value="601">601</option>
                                    <option value="602">602</option>
                                    <option value="603">603</option>
                                    <option value="604">604</option>
                                    <option value="605">605</option>
                                    <option value="606">606</option>
                                    <option value="607">607</option>
                                    <option value="608">608</option>
                                    <option value="area_tecnica">Área Técnica</option>
                                </select>
                        </div>
                        <div class="campo-form">
                            <label for="temp_quente">Temp. Máxima (°C):</label>
                            <input type="number" name="temp_quente" id="temp_quente" step="0.1">
                        </div>
                        <div class="campo-form">
                            <label for="temp_fria">Temp. Mínima (°C):</label>
                            <input type="number" name="temp_fria" id="temp_fria" step="0.1">
                        </div>
                        <div class="campo-form">
                            <label for="cloro">Cloro (mg/L):</label>
                            <input type="number" name="cloro" id="cloro" step="0.01">
                        </div>
                        <div class="campo-form">
                            <label for="ph">pH:</label>
                            <input type="number" name="ph" id="ph" step="0.01">
                        </div>
                    </div>
                        <h4>GAT 1</h4>
                    <div class="linha-form">
                        <div class="campo-form">
                            <label for="gat1_caldeira1">Caldeira 1:</label>
                            <input type="number" name="gat1_caldeira1" id="gat1_caldeira1" step="0.1">
                        </div>
                        <div class="campo-form">
                            <label for="gat1_caldeira2">Caldeira 2:</label>
                            <input type="number" name="gat1_caldeira2" id="gat1_caldeira2" step="0.1">
                        </div>
                        <div class="campo-form">
                            <label for="gat1_saida">Saída:</label>
                            <input type="number" name="gat1_saida" id="gat1_saida" step="0.1">
                        </div>
                        <div class="campo-form">
                            <label for="gat1_retorno1">Retorno 1:</label>
                            <input type="number" name="gat1_retorno1" id="gat1_retorno1" step="0.1">
                        </div>
                        <div class="campo-form">
                            <label for="gat1_retorno2">Retorno 2:</label>
                            <input type="number" name="gat1_retorno2" id="gat1_retorno2" step="0.1">
                        </div>
                        <div class="campo-form">
                            <label for="gat1_agua">Água:</label>
                            <input type="number" name="gat1_agua" id="gat1_agua" step="0.1">
                        </div>
                    </div>
                        <h4>GAT 2</h4>
                    <div class="linha-form">
                        <div class="campo-form">
                            <label for="gat2_caldeira1">Caldeira 1:</label>
                            <input type="number" name="gat2_caldeira1" id="gat2_caldeira1" step="0.1">
                        </div>
                        <div class="campo-form">
                            <label for="gat2_caldeira2">Caldeira 2:</label>
                            <input type="number" name="gat2_caldeira2" id="gat2_caldeira2" step="0.1">
                        </div>
                        <div class="campo-form">
                            <label for="gat2_saida">Saída:</label>
                            <input type="number" name="gat2_saida" id="gat2_saida" step="0.1">
                        </div>
                        <div class="campo-form">
                            <label for="gat2_retorno1">Tanque 1:</label>
                            <input type="number" name="gat2_retorno1" id="gat2_retorno1" step="0.1">
                        </div>
                        <div class="campo-form">
                            <label for="gat2_retorno2">Tanque 2:</label>
                            <input type="number" name="gat2_retorno2" id="gat2_retorno2" step="0.1">
                        </div>
                        <div class="campo-form">
                            <label for="gat2_agua">Água:</label>
                            <input type="number" name="gat2_agua" id="gat2_agua" step="0.1">
                        </div>
                    </div>
                </div>
                <?php endif; ?>
            </div>
            
            <div id="historico" style="display: none;">
                
                <div class="filtros-legionella" style="margin-bottom: 1rem; display: none; flex-wrap: wrap; gap: 1rem; align-items: center;">
                    
                    <!-- Filtro por mês -->
                    <label>
                        Mês:
                        <select id="filtroMes">
                        <option value="">Todos</option>
                        <option value="01">Janeiro</option>
                        <option value="02">Fevereiro</option>
                        <option value="03">Março</option>
                        <option value="04">Abril</option>
                        <option value="05">Maio</option>
                        <option value="06">Junho</option>
                        <option value="07">Julho</option>
                        <option value="08">Agosto</option>
                        <option value="09">Setembro</option>
                        <option value="10">Outubro</option>
                        <option value="11">Novembro</option>
                        <option value="12">Dezembro</option>
                        </select>
                    </label>

                    <!-- Filtro por ano -->
                    <label>
                        Ano:
                        <select id="filtroAno">
                        <option value="">Todos</option>
                        <option value="2025">2025</option>
                        <option value="2024">2024</option>
                        <!-- Pode ser populado dinamicamente também -->
                        </select>
                    </label>

                    <!-- Intervalo de datas -->
                    <label>
                        De:
                        <input type="date" id="filtroDataInicio">
                    </label>

                    <label>
                        Até:
                        <input type="date" id="filtroDataFim">
                    </label>

                    <!-- Ocultar folgas -->
                    <label>
                        <input type="checkbox" id="filtroOcultarFolgas">
                        Ocultar folgas
                    </label>

                    <!-- Filtro por observação -->
                    <label>
                        Observação:
                        <input type="text" id="filtroObs" placeholder="Ex: cloro, ph, troca...">
                    </label>

                    <select id="filtroQuarto">
                    <option value="">Todos os quartos</option>
                    </select>

                    <select id="filtroUsuario">
                    <option value="">Todos os usuários</option>
                    </select>
                    <!-- Botões -->
                    <button id="btnAplicarFiltros">Aplicar</button>
                    <button id="btnLimparFiltros" style="background-color: #ccc;">Limpar</button>
                </div>

                <div id="historicoConteudo"></div>
            </div>
            <div class="mini-form">
                <button title= "Data e observações" class="toggle-data" onclick="toggleCampos()">📅</button>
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
    <script src="js/legionella.js" defer></script>
    <script src="js/config.js" defer></script>
    <div id="mensagemStatus" class="toast">
      <div class="save-toast">
        <div class="save-icon">💾</div>
        <span class="save-text">Salvo!</span>
      </div>
    </div>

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
