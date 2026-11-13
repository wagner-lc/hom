<?php
require_once "php/verifica_login.php"; 
//require_once "php/verifica_admin.php";
if (session_status() === PHP_SESSION_NONE) {
    session_start();
}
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
        <meta name="description" content="Home page GatMan">
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css">
        <link rel="stylesheet" href="css/config.css">
        <link rel="stylesheet" href="css/main.css">
        <link rel="stylesheet" href="css/manutencoes.css">
        <link rel="stylesheet" href="https://cdn.datatables.net/3.1.3/css/dataTables.dataTables.css">
        <link rel="stylesheet" href="https://cdn.datatables.net/buttons/4.1.2/css/buttons.dataTables.min.css">
        <link rel="icon" type="image/gif" href="favicon.gif">
        <title>GatMan - Manutenções</title>
    </head>
    <body class="pagina-manutencoes" data-lang="<?php echo $userPref['language'] ?? 'pt'; ?>"
        data-theme="<?php echo $userPref['theme'] ?? 'light'; ?>">
        <header>
            <div id="infoLinha">
                <span id="dataAtual">Carregando data...</span>
                <span id="clima" style="display: none;">Carregando clima...</span>
            </div>
            <div id="headerGat"><!--js --></div>
            <!--<div id="menuNav"></div>-->
        </header>
        <div id="google_translate_element" style="display: none;"></div>
        <nav id="menuNav" class="menuNav"></nav>
        <main>
            <section id="manutencoes">
                <div class="breadcrumb-gatman"></div>
                <div class="cabecalho-pagina">
                    <div class="titulo-pagina">
                        <i class="fa-solid fa-screwdriver-wrench icone-slide" aria-hidden="true"></i>
                        <div class="titulo-pagina-texto">
                            <h2>Manutenções</h2>
                            <p>Acompanhe solicitações pendentes e serviços finalizados. Duplo clique nas células para editar.</p>
                        </div>
                    </div>
                    <?php if ($nivel === 'admin'): ?>
                    <div class="barra-acoes">
                        <button type="button" class="btn-novo" id="btnNovoManutencao" aria-label="Nova manutenção"><span>＋</span> Novo</button>
                    </div>
                    <?php endif; ?>
                </div>

                <div id="seletorManutencoes"></div>

                <div id="modalCadastroManutencao" class="modal-gatman" hidden>
                    <div class="modal-gatman-conteudo modal-manutencao-conteudo" role="dialog" aria-modal="true" aria-labelledby="tituloModalManutencao">
                        <div class="modal-gatman-header">
                            <h3 id="tituloModalManutencao">Nova manutenção</h3>
                            <button type="button" class="modal-gatman-fechar" id="fecharCadastroManutencao" aria-label="Fechar">×</button>
                        </div>
                        <div class="modal-gatman-body modal-manutencao-body">
                <div id="cadastro">
                    <div id="formManutencao" class="secao-manutencao" style="display: block;">
                        <div id="divisorH3">
                            <h3>Cadastro de Manutenções</h3>
                        </div>    
                        <section id="formularioManutencao">                       
                            <form id="formCadastro" enctype="multipart/form-data" action="php/salvar_manutencao.php" method="POST">
                                <div class="campo-form">
                                    <label for="dataManutencao"><i class="fas fa-calendar-alt"></i> Data da Manutenção:</label>
                                    <input type="date" id="dataManutencao" name="dataManutencao" required>
                                </div><br>
                                <div class="campo-form">
                                    <label for="localManutencao"><i class="fas fa-map-marker-alt"></i> Local:</label>
                                    <select id="localManutencao" name="localManutencao">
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
                                        <option value="terracogat1">Terraço</option>
                                        <option value="corredor_gat2">Corredor - Gat 2</option>
                                        <option value="terracogat2">Terraço - Gat 2</option>
                                        <option value="escada_emergencia_Gat2">Escada emergência Gat 2</option>                                                                        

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
                                        <option value="605">605</option>
                                        <option value="606">606</option>
                                        <option value="607">607</option>
                                        <option value="608">608</option>
                                        <option value="area_tecnica">Área Técnica</option>
                                        <option value="oficio_6">Ofício Housekeeping</option>
                                    </select>
                                </div><br>                            
                                <div class="campo-form">
                                    <label for="problemaManutencao"><i class="fas fa-exclamation-triangle"></i> Problema:</label>
                                    <select id="problemaManutencao" name="problemaManutencao" required>
                                        <option value=""></option>
                                        <option value="outro">📝 Outro</option>
                                        <optgroup label="Tarefas de manutencão">
                                            <option value="medicaoLegionella">Medidas de controle de legionella</option>
                                            <option value="medicaoAgua">Leitura de água</option>
                                            <option value="medicaoGas">Leitura de gás</option>
                                            <option value="acenderLareira">Acender Lareira</option>
                                            <option value="levarCarroRoupa">Levar carro de roupa</option>
                                            <option value="trazerCarroRoupa">Trazer carro de roupa</option>
                                            <option value="abrirFecharToldos">Abrir/fechar toldos</option>
                                            <option value="abrirPortasStaff">Abrir portas Staff</option>
                                            <option value="fecharPortasStaff">Fechar portas Staff</option>                                        
                                            <option value="fecharPortadas">Fechar portadas PA</option>
                                            <option value="limpezaGelo">Limpeza de máquina de gelo</option>
                                            <option value="limpezaLustre">Limpeza de lustres</option>
                                            <option value="vasosEntrada">Vasos da entrada fora de lugar</option>
                                            <option value="regarPlantas">Regar plantas</option>                                        
                                        </optgroup>
                                        <optgroup label="Fora dos quartos">
                                            <option value="aspiradorQuebrado">Aspirador não funciona</option>
                                            <option value="aspiradorSaturado">Troca de saco do aspirador</option>
                                            <option value="computadorQuebrado">Problema no computador</option>
                                            <option value="vending">Vending machine não funciona</option>
                                            <option value="maquinaGelo">Máquina de gelo não funciona</option>
                                            <option value="maquinaSumo">Máquina de sumo não funciona</option>
                                            <option value="maquinaCafe">Máquina de café não funciona</option>
                                            <option value="frigorifico">Frigorífico não funciona</option>
                                            <option value="maquinaFiambre">Máquina de fiambre não funciona</option>
                                            <option value="trocaProduto">Troca de refil de produto de limpeza</option>
                                            <option value="camaExtra">Colocar cama extra</option>
                                            <option value="berco">Colocar berço</option>
                                            <option value="retirarCama">Retirar cama extra</option>
                                            <option value="Retirarberco">Retirar berço</option>
                                            <option value="inseto">Verificação percevejos</option>
                                            <option value="barata">Verificação baratas</option>
                                        </optgroup>
                                        <optgroup label="Bloqueio e Pinturas">
                                            <option value="outro">📝 Bloqueio (motivo)</option>
                                            <option value="reforma"data-ambiente="quarto" data-item="reforma" data-subitem="reforma">Reforma e pintura</option>
                                        </optgroup>
                                        <optgroup label="--- Quarto ---">
                                            <optgroup label="🚪 Porta - Quarto">
                                                    <option value="naoFecha"data-ambiente="quarto" data-item="porta" data-subitem="condicoes">Não fecha bem</option>
                                                    <option value="desnivelada"data-ambiente="quarto" data-item="porta" data-subitem="condicoes">Desnivelada</option>
                                                    <option value="danificadaPorta"data-ambiente="quarto" data-item="porta" data-subitem="condicoes">Danificada/deteriorada</option>
                                                    <option value="danificadaguarnicao"data-ambiente="quarto" data-item="porta" data-subitem="guarnicoes">Guarnição danificada/deteriorada</option>  
                                                    <option value="danificadafechadura"data-ambiente="quarto" data-item="porta" data-subitem="fechadura">Fechadura danificada/deteriorada</option>
                                                    <option value="manutencaoFeita"data-ambiente="quarto" data-item="porta" data-subitem="macanetas">Maçaneta danificada/deteriorada</option>
                                                    <option value="pilhasTrocadas"data-ambiente="quarto" data-item="porta" data-subitem="pilhas">Sinal vermelho piscante (Sem bateria)
                                                    </option>
                                            </optgroup>

                                            <optgroup label="🧱 Parede - Quarto">
                                                <option value="manchadaParede"data-ambiente="quarto" data-item="parede" data-subitem="condicoes">Manchada</option>
                                                <option value="danificadaParede"data-ambiente="quarto" data-item="parede" data-subitem="condicoes">Danificada/deteriorada</option>
                                                <option value="infiltracaoParede"data-ambiente="quarto" data-item="parede" data-subitem="condicoes">Infiltração</option>
                                            </optgroup>

                                            <optgroup label="💡 Interruptor - Quarto">
                                                <option value="interruptorNaoFunciona"data-ambiente="quarto" data-item="parede" data-subitem="interruptores">Não funciona</option>
                                                <option value="interruptorDanificado"data-ambiente="quarto" data-item="parede" data-subitem="interruptores">Danificado/deteriorado</option>
                                            </optgroup>

                                            <optgroup label="🧥 Cabides - Quarto">
                                                <option value="cabidesDanificados"data-ambiente="quarto" data-item="parede" data-subitem="cabides">Danificados/deteriorados</option>
                                                <option value="cabidesDesapertados"data-ambiente="quarto" data-item="parede" data-subitem="cabides">Desapertados</option>
                                                <option value="cabidesArrancados"data-ambiente="quarto" data-item="parede" data-subitem="cabides">Arrancados</option>
                                            </optgroup>

                                            <optgroup label="🪞 Espelho - Quarto">
                                                <option value="EspelhoDanificado"data-ambiente="quarto" data-item="parede" data-subitem="espelho">Danificado/deteriorado</option>
                                                <option value="EspelhoDescolado"data-ambiente="quarto" data-item="parede" data-subitem="espelho">Descolado</option>
                                                <option value="EspelhoDesapertado"data-ambiente="quarto" data-item="parede" data-subitem="espelho">Desapertado</option>
                                            </optgroup>

                                            <optgroup label="❄️ Ar Condicionado">
                                                <option value="acDanificado"data-ambiente="quarto" data-item="parede" data-subitem="ar_condicionado">Danificado/deteriorado</option>
                                                <option value="acNaoLiga"data-ambiente="quarto" data-item="parede" data-subitem="ar_condicionado">Não liga/desliga</option>
                                                <option value="acNaoEsfria"data-ambiente="quarto" data-item="parede" data-subitem="ar_condicionado">Não esfria/esquenta</option>
                                                <option value="acBarulho"data-ambiente="quarto" data-item="parede" data-subitem="ar_condicionado">Barulho</option>
                                            </optgroup>

                                            <optgroup label="❄️️️ Grelha A/C">
                                                <option value="grelhaAcDanificado"data-ambiente="quarto" data-item="parede" data-subitem="grelha">Danificada/deteriorada</option>
                                                <option value="grelhaAcSolta"data-ambiente="quarto" data-item="parede" data-subitem="grelha">Solta</option>
                                                <option value="grelhaAcSuja"data-ambiente="quarto" data-item="parede" data-subitem="grelha">Suja</option>
                                            </optgroup>

                                            <optgroup label="🔒 Cofre">
                                                <option value="cofreTrancado"data-ambiente="quarto" data-item="moveis" data-subitem="cofre">Trancado</option>
                                                <option value="cofreDanificado"data-ambiente="quarto" data-item="moveis" data-subitem="cofre">Danificado/Deteriorado</option>
                                                <option value="cofrePilhasDescarregadas"data-ambiente="quarto" data-item="moveis" data-subitem="cofre">Pilhas descarregadas</option>
                                            </optgroup>

                                            <optgroup label="📺 TV">
                                                <option value="tvNaoFunciona"data-ambiente="quarto" data-item="moveis" data-subitem="tv">Não funciona</option>
                                                <option value="tvDanificada"data-ambiente="quarto" data-item="moveis" data-subitem="tv">Danificada/Deteriorada</option>
                                                <option value="tvCanaisForaSintonia"data-ambiente="quarto" data-item="moveis" data-subitem="tv">Canais fora de sintonia</option>
                                                <option value="tvCanaisChuviscos"data-ambiente="quarto" data-item="moveis" data-subitem="tv">Canais com chuviscos</option>
                                                <option value="tvControleSemPilhas"data-ambiente="quarto" data-item="moveis" data-subitem="controle">Controle remoto sem pilhas</option>
                                                <option value="tvControleDanificado"data-ambiente="quarto" data-item="moveis" data-subitem="controle">Controle remoto danificado/deteriorado</option>
                                            </optgroup>

                                            <optgroup label="📞 Telefone">
                                                <option value="telefoneNaoFunciona"data-ambiente="quarto" data-item="moveis" data-subitem="telefone">Não funciona</option>
                                                <option value="telefoneDanificado"data-ambiente="quarto" data-item="moveis" data-subitem="telefone">Danificado/Deteriorado</option>
                                            </optgroup>

                                            <optgroup label="️️️️️️️️️🛏️️ Cama">
                                                <option value="camaPeDesapertado"data-ambiente="quarto" data-item="moveis" data-subitem="cama">Pé desapertado</option>
                                                <option value="camaDanificada"data-ambiente="quarto" data-item="moveis" data-subitem="cama">Danificada/Deteriorada</option>
                                            </optgroup>

                                            
                                            <optgroup label="🛏️ Móveis">
                                                <option value="cabideQuebrado"data-ambiente="quarto" data-item="moveis" data-subitem="condicoes">Deteriorados/danificados</option>
                                                <option value="cabideQuebrado"data-ambiente="quarto" data-item="moveis" data-subitem="cabides">Cabides deteriorados/danificados</option>
                                                <option value="lixeiraQuebrado"data-ambiente="quarto" data-item="moveis" data-subitem="condicoes">Lixeira deteriorada/danificada</option>
                                                <option value="stepQuebrado"data-ambiente="quarto" data-item="moveis" data-subitem="condicoes">Banco WC (step) deteriorada/danificada</option>
                                            </optgroup>´

                                            <optgroup label="⚡ Tampas Elétricas">
                                                <option value="tampasDanificado"data-ambiente="quarto" data-item="parede" data-subitem="tampas">Danificada/deteriorada</option>
                                                <option value="tampasDesapertadas"data-ambiente="quarto" data-item="parede" data-subitem="tampas">Desapertadas</option>
                                            </optgroup>

                                            <optgroup label="📏 Varão e cortinas">
                                                <option value="lavarCortina"data-ambiente="quarto" data-item="parede" data-subitem="varao_cortinas">Retira de cortina para lavagem</option>
                                                <option value="varaoDesapertado"data-ambiente="quarto" data-item="parede" data-subitem="varao_cortinas">Desapertado</option>
                                                <option value="varaoCaido"data-ambiente="quarto" data-item="parede" data-subitem="varao_cortinas">Caído</option>
                                            </optgroup>

                                            <optgroup label="🔌 Tomadas">
                                                <option value="tomadasNaoFuncionam"data-ambiente="quarto" data-item="parede" data-subitem="tomadas">Não funcionam</option>
                                                <option value="tomadasDanificadas"data-ambiente="quarto" data-item="parede" data-subitem="tomadas">Danificadas/deterioradas</option>
                                                <option value="tomadasPlug"data-ambiente="quarto" data-item="parede" data-subitem="tomadas">Plug preso</option>
                                            </optgroup>

                                            <optgroup label="⚡ Quadro de elétrico">
                                                <option value="quadroBarulho"data-ambiente="quarto" data-item="parede" data-subitem="quadro_luz">Barulho</option>
                                                <option value="quadroDanificado"data-ambiente="quarto" data-item="parede" data-subitem="quadro_luz">Danificado/deteriorado</option>
                                                <option value="quadroAperto"data-ambiente="quarto" data-item="parede" data-subitem="quadro_luz">Aperto de parafusos</option>
                                            </optgroup>

                                            <optgroup label="🪟 Janela - Quarto">
                                                <option value="janelaNaoFecha"data-ambiente="quarto" data-item="janela" data-subitem="condicoes">Não fecha bem</option>                                    
                                                <option value="janelaMacanetaDanificada"data-ambiente="quarto" data-item="janelas" data-subitem="travas">Maçaneta danificada/deteriorada</option>
                                                <option value="janelaTrava"data-ambiente="quarto" data-item="janelas" data-subitem="travas">Trava danificada/deteriorada</option>
                                                <option value="danificadaJanela"data-ambiente="quarto" data-item="janela" data-subitem="condicoes">Danificada/deteriorada</option>
                                                <option value="janelaVedacao"data-ambiente="quarto" data-item="janelas" data-subitem="vedacao">Entra água (vedação deteriorada)</option>
                                                <option value="janelaVaranda"data-ambiente="quarto" data-item="janelas" data-subitem="varanda">Varanda danificada/suja/deteriorada</option>
                                            </optgroup>

                                            <optgroup label="🟩 Corrimão verde">
                                                <option value="corrimaoDanificado"data-ambiente="quarto" data-item="janelas" data-subitem="corrimao_verde">Danificado/deteriorado</option>
                                            </optgroup>

                                            <optgroup label="💡 Luzes">
                                                <option value="luzPiscando"data-ambiente="quarto" data-item="luzes" data-subitem="foto_luz">Piscando</option>
                                                <option value="luzCaida"data-ambiente="quarto" data-item="luzes" data-subitem="foto_luz">Lâmpada caída</option>
                                                <option value="luzFotoNaoFunciona"data-ambiente="quarto" data-item="luzes" data-subitem="foto_luz">(Foto): Não funciona</option>
                                                <option value="luzTopoNaoFunciona"data-ambiente="quarto" data-item="luzes" data-subitem="topo">(Topo): Não funciona</option>
                                                <option value="luzLeituraNaoFunciona"data-ambiente="quarto" data-item="luzes" data-subitem="leitura">(Leitura): Não funciona</option>
                                                <option value="luzNoturnaNaoFunciona"data-ambiente="quarto" data-item="luzes" data-subitem="noturna">(Noturna): Não funciona</option>
                                                <option value="luzMesaNaoFunciona"data-ambiente="quarto" data-item="luzes" data-subitem="mesa">(Mesa): Não funciona</option>
                                                <option value="luzVerdeNaoFunciona"data-ambiente="quarto" data-item="luzes" data-subitem="verde">(Verde): Não funciona</option>
                                                <option value="luzCbNaoFunciona"data-ambiente="casa_banho" data-item="luzes" data-subitem="banho">(Casa de banho): Não funciona</option>
                                            </optgroup>

                                            <optgroup label="🧱 Piso - Quarto">
                                                <option value="pisoManchado"data-ambiente="quarto" data-item="piso" data-subitem="condicoes">Manchado</option>
                                                <option value="pisoDanificado"data-ambiente="quarto" data-item="piso" data-subitem="condicoes">Danificado/deteriorado</option>
                                                <option value="pisoStopperDanificado"data-ambiente="quarto" data-item="piso" data-subitem="stopper">Stopper danificado/deteriorado</option>
                                                <option value="pisoStopperSolto"data-ambiente="quarto" data-item="piso" data-subitem="stopper">Stopper solto</option>
                                                <option value="pisoRodape"data-ambiente="quarto" data-item="piso" data-subitem="rodape">Rodapé</option>
                                            </optgroup>

                                            <optgroup label="🛑 Teto - Quarto">
                                                <option value="tetoDanificado"data-ambiente="quarto" data-item="teto" data-subitem="condicoes">Deteriorado/deteriorado</option>
                                                <option value="sensorIncendioSujo"data-ambiente="quarto" data-item="teto" data-subitem="sensor_incendio">Sensor de incêndio sujo</option>
                                                <option value="sensorIncendioDanificado"data-ambiente="quarto" data-item="teto" data-subitem="sensor_incendio">Sensor de incêndio danificado/deteriorado</option>
                                            </optgroup>
                                        </optgroup>

                                        <optgroup label="--- Casa de banho ---">

                                            <optgroup label="🚪 Porta - Casa de banho">
                                                    <option value="naoCBFecha"data-ambiente="casa_banho" data-item="porta" data-subitem="condicoes">Não fecha bem</option>
                                                    <option value="desniveladaCB"data-ambiente="casa_banho" data-item="porta" data-subitem="condicoes">Desnivelada</option>
                                                    <option value="danificadaCBPorta"data-ambiente="casa_banho" data-item="porta" data-subitem="condicoes">Danificada/deteriorada</option>
                                                    <option value="danificadaCBguarnicao"data-ambiente="casa_banho" data-item="porta" data-subitem="guarnicoes">Guarnição danificada/deteriorada</option>  
                                                    <option value="danificadaCBfechadura"data-ambiente="casa_banho" data-item="porta" data-subitem="fechadura">Fechadura danificada/deteriorada</option>
                                                    <option value="manutencaoCBFeita"data-ambiente="casa_banho" data-item="porta" data-subitem="macanetas">Maçaneta danificada/deteriorada</option>
                                                    
                                            </optgroup>

                                            <optgroup label="🧱 Parede - Casa de banho">
                                                <option value="manchadaCBParede"data-ambiente="casa_banho" data-item="paredes" data-subitem="condicoes">Manchada</option>
                                                <option value="danificadaCBParede"data-ambiente="casa_banho" data-item="paredes" data-subitem="condicoes">Danificada/deteriorada</option>
                                                <option value="infiltracaoCBParede"data-ambiente="casa_banho" data-item="paredes" data-subitem="condicoes">Infiltração</option>
                                                <option value="suporteToalhasDanificado"data-ambiente="casa_banho" data-item="paredes" data-subitem="suporte_toalhas">Suporte de toalhas danificado/deteriorado</option>
                                                <option value="suportePHDanificado"data-ambiente="casa_banho" data-item="paredes" data-subitem="suporte_papel">Suporte de papel higiênico danificado/deteriorado</option>
                                            </optgroup>

                                            <optgroup label="🪟 Janela - Casa de banho">
                                                <option value="janelaCBNaoFecha"data-ambiente="casa_banho" data-item="janela" data-subitem="condicoes">Não fecha bem</option>                                    
                                                <option value="janelaCBMacanetaDanificada"data-ambiente="casa_banho" data-item="janelas" data-subitem="travas">Maçaneta danificada/deteriorada</option>
                                                <option value="janelaCBTrava"data-ambiente="casa_banho" data-item="janelas" data-subitem="travas">Trava danificada/deteriorada</option>
                                                <option value="danificadaCBJanela">Danificada/deteriorada</option>
                                                <option value="janelaCBVedacao"data-ambiente="casa_banho" data-item="janelas" data-subitem="vedacao">Entra água (vedação deteriorada)</option>
                                                <option value="persianacbDanificada"data-ambiente="casa_banho" data-item="janela" data-subitem="condicoes">Persiana danificada/deteriorada</option>
                                                <option value="persianacbCaida"data-ambiente="casa_banho" data-item="janela" data-subitem="condicoes">Persiana caída</option>
                                            </optgroup>

                                            <optgroup label="💨 Secador">
                                                <option value="secadorNaoFunciona"data-ambiente="casa_banho" data-item="paredes" data-subitem="secador">Não funciona</option>
                                                <option value="secadorDanificado"data-ambiente="casa_banho" data-item="paredes" data-subitem="secador">Danificado/Deteriorado</option>
                                            </optgroup>

                                            <optgroup label="🚽 Sanita">
                                                <option value="sanitaEntupida"data-ambiente="casa_banho" data-item="paredes" data-subitem="sanita">Entupida</option>
                                                <option value="sanitaTampaSolta"data-ambiente="casa_banho" data-item="paredes" data-subitem="sanita">Tampa solta</option>
                                                <option value="sanitaDanificada"data-ambiente="casa_banho" data-item="paredes" data-subitem="sanita">Danificada/deteriorada</option>
                                            </optgroup>

                                            <optgroup label="🚽 Autoclismo">
                                                <option value="autoclismoNaoParaAgua"data-ambiente="casa_banho" data-item="paredes" data-subitem="autoclismo">Não para água</option>
                                                <option value="autoclismoBarulho"data-ambiente="casa_banho" data-item="paredes" data-subitem="autoclismo">Barulho</option>
                                                <option value="autoclismoDanificado"data-ambiente="casa_banho" data-item="paredes" data-subitem="autoclismo">Danificado/Deteriorado</option>
                                                <option value="autoclismoNaoFunciona"data-ambiente="casa_banho" data-item="paredes" data-subitem="autoclismo">Não funciona</option>
                                            </optgroup>

                                            <optgroup label="🧹 Piaçaba">
                                                <option value="piacabaDanificada"data-ambiente="casa_banho" data-item="paredes" data-subitem="piacaba">Danificada/deteriorada</option>
                                                <option value="piacabaDesapertada"data-ambiente="casa_banho" data-item="paredes" data-subitem="piacaba">Desapertada</option>
                                            </optgroup>
                                            
                                            <optgroup label="🔘 Válvulas">
                                                <option value="valvulasDanificadas"data-ambiente="casa_banho" data-item="paredes" data-subitem="valvulas">Danificadas/deterioradas</option>
                                            </optgroup>
                                            <optgroup label="🚰 Lavatório">
                                                <option value="lavatorioSemAguaQuenteFria"data-ambiente="casa_banho" data-item="lavatorio" data-subitem="condicoes">Sem água quente/fria</option>
                                                <option value="lavatorioEntupido"data-ambiente="casa_banho" data-item="lavatorio" data-subitem="ralo">Entupido</option>
                                                <option value="lavatorioVazamento"data-ambiente="casa_banho" data-item="lavatorio" data-subitem="condicoes">Vazamento</option>
                                                <option value="lavatorioTorneiraDanificada"data-ambiente="casa_banho" data-item="lavatorio" data-subitem="torneira">Torneira danificada/deteriorada</option>
                                                <option value="lavatorioSifaoDanificado"data-ambiente="casa_banho" data-item="lavatorio" data-subitem="sifao">Sifão danificado/deteriorado</option>
                                                <option value="suporteProdutosDanificado"data-ambiente="casa_banho" data-item="lavatorio" data-subitem="suporte_creme">Suporte de gel/sabão/creme danificado/deteriorado</option>
                                                <option value="suporteProdutosDesapertado"data-ambiente="casa_banho" data-item="lavatorio" data-subitem="suporte_creme">Suporte de gel/sabão/creme desapertado</option>
                                                <option value="suporteProdutosTroca"data-ambiente="casa_banho" data-item="lavatorio" data-subitem="suporte_creme">Troca de produto</option>
                                            </optgroup>

                                            <optgroup label="🪞 Espelho"> 
                                                <option value="EspelhoDanificado"data-ambiente="casa_banho" data-item="lavatorio" data-subitem="espelho">Danificado/deteriorado</option>
                                                <option value="EspelhoDescolado"data-ambiente="casa_banho" data-item="lavatorio" data-subitem="espelho">Descolado</option>
                                                <option value="EspelhoDesapertado"data-ambiente="casa_banho" data-item="lavatorio" data-subitem="espelho">Desapertado</option>
                                            </optgroup>


                                            <optgroup label="🚿 Banho">   
                                                <option value="banhoSemAguaQuenteFria"data-ambiente="casa_banho" data-item="banho" data-subitem="condicoes">Sem água quente/fria</option>
                                                <option value="banhoChuveiroDanificado"data-ambiente="casa_banho" data-item="banho" data-subitem="chuveiro">Chuveiro danificado/deteriorado</option>
                                                <option value="banhoSuporteDuchasDanificado"data-ambiente="casa_banho" data-item="banho" data-subitem="suporte_ducha">Suporte de ducha danificado/deteriorado</option>
                                                <option value="banhoSemVazaoAgua"data-ambiente="casa_banho" data-item="banho" data-subitem="condicoes">Sem vazão de água</option>
                                                <option value="banhoVazamento"data-ambiente="casa_banho" data-item="banho" data-subitem="condicoes">Vazamento</option>
                                                <option value="banhoMangueiraDanificada"data-ambiente="casa_banho" data-item="banho" data-subitem="mangueira">Mangueira danificada/deteriorada</option>
                                                <option value="banhoRegistroDanificado"data-ambiente="casa_banho" data-item="banho" data-subitem="registro">Valvula danificada/deteriorada</option>
                                                <option value="banhoRaloEntupido"data-ambiente="casa_banho" data-item="banho" data-subitem="condicoes">Ralo entupido</option>
                                                <option value="banhoSuporteCortinasDanificado"data-ambiente="casa_banho" data-item="banho" data-subitem="condicoes">Suporte de cortinas danificado/deteriorado</option>
                                                <option value="banhoRedutorPressaoDanificado"data-ambiente="casa_banho" data-item="banho" data-subitem="redutor_pressao">Redutor de pressão danificado/deteriorado</option>
                                                <option value="azulejoDanificado"data-ambiente="casa_banho" data-item="banho" data-subitem="condicoes">Azulejo danificado</option>
                                                <option value="rejunteDanificado"data-ambiente="casa_banho" data-item="banho" data-subitem="condicoes">Rejunte danificado</option>
                                            </optgroup>

                                            <optgroup label="🧱 Piso - Casa de banho">
                                                <option value="pisoManchado"data-ambiente="casa_banho" data-item="piso" data-subitem="condicoes">Manchado</option>
                                                <option value="pisoCBDanificado"data-ambiente="casa_banho" data-item="piso" data-subitem="condicoes">Danificado/deteriorado</option>
                                                <option value="StopperCBDanificado"data-ambiente="casa_banho" data-item="piso" data-subitem="condicoes">Stopper danificado/deteriorado</option>
                                                <option value="StopperCBSolto"data-ambiente="casa_banho" data-item="piso" data-subitem="condicoes">Stopper solto</option>
                                                <option value="tampaDanificada"data-ambiente="casa_banho" data-item="piso" data-subitem="condicoes">Tampa danificada/deteriorada</option>
                                            </optgroup>

                                            <optgroup label="🛑 Teto - Casa de banho">
                                                <option value="tetoCBDanificado"data-ambiente="casa_banho" data-item="teto" data-subitem="condicoes">Danificado/deteriorado</option>
                                                <option value="alcapaoDanificado"data-ambiente="quarto" data-item="teto" data-subitem="sensor_incendio">Alçapão danificado/deteriorado</option>
                                                <option value="exaustorSujo"data-ambiente="casa_banho" data-item="teto" data-subitem="exaustores">Exaustor sujo</option>
                                                <option value="exaustorDanificado"data-ambiente="casa_banho" data-item="teto" data-subitem="exaustores">Exaustor danificado/deteriorado</option>
                                            </optgroup>
                                        </optgroup>
                                    </select>
                                
                                    <div id="outroContainer" style="display: none; margin-top: 10px;">
                                        <label for="outroTexto">Descreva o problema:</label>
                                        <input type="text" id="outroTexto" name="outroTexto" />
                                    </div>
                                </div><br>
                                <div class="campo-form">
                                    <label for="tipoManutencao"><i class="fas fa-tools"></i> Manutenção feita:</label>
                                    <select id="tipoManutencao" name="tipoManutencao">
                                        <option value=""></option>
                                        <option value="outro">📝 Outro</option>
                                        <option value="allSet">All set</option>
                                        <option value="manutencaoFeita">Manutenção feita</option>
                                        <option value="retirarCama">Retirar cama</option>
                                        <option value="retirarBerço">Retirar berço</option>
                                        <option value="funcionaNormalmente">Funciona normalmente</option>
                                        <option value="cofreAbertoComPinkey">Cofre aberto com pinkey</option>
                                        <option value="trocadoPorOutroNovo">Trocado(a) por outro(a) (Novo)</option>
                                        <option value="pilhasTrocadas">Pilhas trocadas (Novo)</option>
                                        <option value="encaminhadoParaEmpresaTerceira">Encaminhado para empresa terceira</option>
                                        <option value="desentupido">Desentupido(a)</option>
                                        <option value="resetFeito">Reset feito</option>
                                        <option value="pinturaFeita">Pintura feita</option>
                                        <option value="limpezaFeita">Limpeza feita</option>
                                        <option value="vedacaoRefeita">Vedação refeita</option>
                                        <option value="lubrificacaoRefeita">Lubrificação feita</option>
                                        <option value="movelReparado">Reparo feito</option>
                                        <option value="sincroniaFeita">Sincronia feita</option>
                                        <option value="configuracaoFeita">Configuração feita</option>
                                        <option value="recolocadoNoLugar">Recolocado no lugar</option>                                    
                                    </select>
                                    <div id="outroTipoContainer" style="display: none; margin-top: 10px;">
                                        <label for="outroTipoTexto">Descreva o problema:</label>
                                        <input type="text" id="outroTipoTexto" name="outroTipoTexto" />
                                    </div>
                                </div><br>
                                <div class="campo-form">
                                    <label for="obsManutencao"><i class="fas fa-comment-dots"></i> Observações:</label>
                                    <textarea id="obsManutencao" name="obsManutencao"></textarea>
                                </div><br>
                                <div class="campo-form">
                                    <label for="fotoManutencao"><i class="fas fa-paperclip"></i> Anexos:</label>
                                    <input type="file" id="fotoManutencao" name="fotoManutencao" onchange="previewImage(event, 'img-fotoManutencao')">
                                    <img id="img-fotoManutencao" src="default.jpg"><br>
                                </div>
                                <div class="extra-opcoes">
                                    <button type="button" class="btn-expandir" onclick="toggleExtras()" style="display: block;" title= "Mais opções">➕<span> Mais opções</span></button>
                                    <div id="extras-container" style="display:none;">

                                        <!-- Checkout -->
                                        <label>
                                            Checkout
                                            <label class="toggle-switch">
                                                <input type="checkbox" id="checkoutToggle" onchange="toggleDate('checkoutDate', this.checked)">
                                                <span class="slider"></span>
                                            </label>
                                        </label>
                                        <input type="date" id="checkoutDate" style="display:none;">

                                        <!-- Lembrete -->
                                        <label>
                                            Lembrete
                                            <label class="toggle-switch">
                                                <input type="checkbox" id="lembreteToggle" onchange="toggleDate('lembreteDate', this.checked)">
                                                <span class="slider"></span>
                                            </label>
                                        </label>
                                        <input type="date" id="lembreteDate" style="display:none;">
                                        <input type="time" id="lembreteHora" style="display:none;">

                                        <!-- Prioridade -->
                                        <label>
                                            Prioridade
                                            <label class="toggle-switch">
                                                <input type="checkbox" id="prioridadeToggle">
                                                <span class="slider"></span>
                                            </label>
                                        </label>
                                        <!-- Replay -->
                                        <label>
                                            Replay
                                            <label class="toggle-switch">
                                                <input type="checkbox" id="replayToggle">
                                                <span class="slider"></span>
                                            </label>
                                        </label>
                                    </div>
                                </div>

                                <div class="botoes-form">
                                    <button type="button" onclick="salvarManutencao('pendente')" class="botao-pendente" title= "Salvar em manutenções pendentes">🔴 Pendente</button>
                                    <?php if ($nivel === 'admin'): ?>
                                    <button type="button" onclick="salvarManutencao('finalizada')" class="botao-finalizada" title= "Salvar em manutenções finalizadas">✅ Finalizada</button>
                                    <?php endif; ?>
                                </div><br>
                            </form>
                        </section>
                        <!--Fast-->
                        <section id="formularioFast" style="display: none;">
                                <p><b>Recados rápidos</b></p>
                                <table class="tabela-fast" id="tabela-fast" data-titulo="Recados">
                                    <colgroup>
                                        <col style="width: 20%;">
                                        <col style="width: 10%;">
                                        <col style="width: 60%;">
                                        <col style="width: 10%;">
                                    </colgroup>
                                    <thead>
                                        <tr>
                                            <th>Data</th>
                                            <th>Local</th>
                                            <th>Recado</th>
                                            <th>Excluir</th>
                                        </tr>
                                    </thead>
                                    <tbody id="historicoFast"></tbody>
                                </table>

                            <form id="cadastroFast" action="php/salvar_fast.php" method="POST">
                                
                                <div class="campo-form">
                                    <label for="localFast"><i class="fas fa-map-marker-alt"></i> Local:</label>
                                    <select id="localFast" name="localFast">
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
                                        <option value="terracogat1">Terraço</option>
                                        <option value="corredor_gat2">Corredor - Gat 2</option>
                                        <option value="terracogat2">Terraço - Gat 2</option>
                                        <option value="escada_emergencia_Gat2">Escada emergência Gat 2</option>                                                                        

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
                                        <option value="605">605</option>
                                        <option value="606">606</option>
                                        <option value="607">607</option>
                                        <option value="608">608</option>
                                        <option value="area_tecnica">Área Técnica</option>
                                        <option value="oficio_6">Ofício Housekeeping</option>
                                    </select>
                                </div> 
                                <div class="campo-form">
                                    <label for="recadoFast"><i class="fas fa-comment-dots"></i>Recado:</label>
                                    <textarea name="recadoFast" id="recadoFast"></textarea>
                                </div>
                                <div class="botoes-form">
                                    <button type="button" onclick="salvarFast()" class="botao-finalizada" title="Salvar recado"> Salvar</button>
                                </div> 
                            </form>
                        </section>
                        <button title="Recados rápidos" class="btn-expandir" id="buttonFast" onclick="mostrarFast()">0<span>Nenhum recado</span></button>
                    </div>
                </div>

                </div>
                </div>
                </div>

                <div id="pendentes"><!-- tabela carregada pelo JavaScript -->
                </div>

                <div id="finalizadas" hidden><!-- tabela carregada pelo JavaScript -->
                </div>
                
                    <!-- Modal de edição -->
                        <div id="modalEdicaoManutencao">
                            
                            <h3 style="text-align:center; margin-top:0;"><i class="fas fa-tools"></i> Alterar Manutenção</h3>
                            
                            <form id="formEdicaoManutencao" enctype="multipart/form-data">
                                <input type="hidden" id="editIdManutencao">
                                <input type="hidden" id="editRemoverImagemManutencao" name="removerImagem" value="0">

                                <label><i class="fas fa-calendar-alt"></i> Data: 
                                    <input type="date" id="editDataManutencao" required>
                                </label><br><br>

                                <label><i class="fas fa-exclamation-circle"></i> Problema: 
                                    <select id="editProblemaManutencao" name="editProblemaManutencao" required>
                                        <option value=""></option>
                                        <option value="outro">📝 Outro</option>
                                        <optgroup label="Tarefas de manutencão">
                                            <option value="medicaoLegionella">Medição de legionella</option>
                                            <option value="medicaoAgua">Medição de água</option>
                                            <option value="carroRoupa">Levar carro de roupa</option>
                                            <option value="limpezaGelo">Limpeza de máquina de gelo</option>
                                            <option value="limpezaLustre">Limpeza de lustres</option>
                                        </optgroup>
                                        <optgroup label="Fora dos quartos">
                                            <option value="aspiradorQuebrado">Aspirador não funciona</option>
                                            <option value="aspiradorSaturado">Troca de saco do aspirador</option>
                                            <option value="computadorQuebrado">Computador não funciona</option>
                                            <option value="vending">Vending machine não funciona</option>
                                            <option value="trocaProduto">Troca de refil de produto de limpeza</option>
                                            <option value="camaExtra">Colocar cama extra</option>
                                            <option value="berco">Colocar berço</option>
                                            <option value="inseto">Verificação insetos</option>
                                        </optgroup>
                                        <optgroup label="--- Quarto ---">
                                            <optgroup label="🚪 Porta - Quarto">
                                                    <option value="naoFecha"data-ambiente="quarto" data-item="porta" data-subitem="condicoes">Não fecha bem</option>
                                                    <option value="desnivelada"data-ambiente="quarto" data-item="porta" data-subitem="condicoes">Desnivelada</option>
                                                    <option value="danificadaPorta"data-ambiente="quarto" data-item="porta" data-subitem="condicoes">Danificada/deteriorada</option>
                                                    <option value="danificadaguarnicao"data-ambiente="quarto" data-item="porta" data-subitem="guarnicoes">Guarnição danificada/deteriorada</option>  
                                                    <option value="danificadafechadura"data-ambiente="quarto" data-item="porta" data-subitem="fechadura">Fechadura danificada/deteriorada</option>
                                                    <option value="manutencaoFeita"data-ambiente="quarto" data-item="porta" data-subitem="macanetas">Maçaneta danificada/deteriorada</option>
                                                    <option value="pilhasTrocadas"data-ambiente="quarto" data-item="porta" data-subitem="pilhas">Sinal vermelho piscante (Sem bateria)
                                                    </option>
                                            </optgroup>

                                            <optgroup label="🧱 Parede - Quarto">
                                                <option value="manchadaParede"data-ambiente="quarto" data-item="parede" data-subitem="condicoes">Manchada</option>
                                                <option value="danificadaParede"data-ambiente="quarto" data-item="parede" data-subitem="condicoes">Danificada/deteriorada</option>
                                                <option value="infiltracaoParede"data-ambiente="quarto" data-item="parede" data-subitem="condicoes">Infiltração</option>
                                            </optgroup>

                                            <optgroup label="💡 Interruptor - Quarto">
                                                <option value="interruptorNaoFunciona"data-ambiente="quarto" data-item="parede" data-subitem="interruptores">Não funciona</option>
                                                <option value="interruptorDanificado"data-ambiente="quarto" data-item="parede" data-subitem="interruptores">Danificado/deteriorado</option>
                                            </optgroup>

                                            <optgroup label="🧥 Cabides - Quarto">
                                                <option value="cabidesDanificados"data-ambiente="quarto" data-item="parede" data-subitem="cabides">Danificados/deteriorados</option>
                                                <option value="cabidesDesapertados"data-ambiente="quarto" data-item="parede" data-subitem="cabides">Desapertados</option>
                                                <option value="cabidesArrancados"data-ambiente="quarto" data-item="parede" data-subitem="cabides">Arrancados</option>
                                            </optgroup>

                                            <optgroup label="🪞 Espelho - Quarto">
                                                <option value="EspelhoDanificado"data-ambiente="quarto" data-item="parede" data-subitem="espelho">Danificado/deteriorado</option>
                                                <option value="EspelhoDescolado"data-ambiente="quarto" data-item="parede" data-subitem="espelho">Descolado</option>
                                                <option value="EspelhoDesapertado"data-ambiente="quarto" data-item="parede" data-subitem="espelho">Desapertado</option>
                                            </optgroup>

                                            <optgroup label="❄️ Ar Condicionado">
                                                <option value="acDanificado"data-ambiente="quarto" data-item="parede" data-subitem="ar_condicionado">Danificado/deteriorado</option>
                                                <option value="acNaoLiga"data-ambiente="quarto" data-item="parede" data-subitem="ar_condicionado">Não liga/desliga</option>
                                                <option value="acNaoEsfria"data-ambiente="quarto" data-item="parede" data-subitem="ar_condicionado">Não esfria/esquenta</option>
                                                <option value="acBarulho"data-ambiente="quarto" data-item="parede" data-subitem="ar_condicionado">Barulho</option>
                                            </optgroup>

                                            <optgroup label="❄️️️ Grelha A/C">
                                                <option value="grelhaAcDanificado"data-ambiente="quarto" data-item="parede" data-subitem="grelha">Danificada/deteriorada</option>
                                                <option value="grelhaAcSolta"data-ambiente="quarto" data-item="parede" data-subitem="grelha">Solta</option>
                                                <option value="grelhaAcSuja"data-ambiente="quarto" data-item="parede" data-subitem="grelha">Suja</option>
                                            </optgroup>

                                            <optgroup label="⚡ Tampas Elétricas">
                                                <option value="tampasDanificado"data-ambiente="quarto" data-item="parede" data-subitem="tampas">Danificada/deteriorada</option>
                                                <option value="tampasDesapertadas"data-ambiente="quarto" data-item="parede" data-subitem="tampas">Desapertadas</option>
                                            </optgroup>

                                            <optgroup label="📏 Varão e cortinas">
                                                <option value="lavarCortina"data-ambiente="quarto" data-item="parede" data-subitem="varao_cortinas">Retira de cortina para lavagem</option>
                                                <option value="varaoDesapertado"data-ambiente="quarto" data-item="parede" data-subitem="varao_cortinas">Desapertado</option>
                                                <option value="varaoCaido"data-ambiente="quarto" data-item="parede" data-subitem="varao_cortinas">Caído</option>
                                            </optgroup>

                                            <optgroup label="🔌 Tomadas">
                                                <option value="tomadasNaoFuncionam"data-ambiente="quarto" data-item="parede" data-subitem="tomadas">Não funcionam</option>
                                                <option value="tomadasDanificadas"data-ambiente="quarto" data-item="parede" data-subitem="tomadas">Danificadas/deterioradas</option>
                                                <option value="tomadasPlug"data-ambiente="quarto" data-item="parede" data-subitem="tomadas">Plug preso</option>
                                            </optgroup>

                                            <optgroup label="⚡ Quadro de luz">
                                                <option value="quadroBarulho"data-ambiente="quarto" data-item="parede" data-subitem="quadro_luz">Barulho</option>
                                                <option value="quadroDanificado"data-ambiente="quarto" data-item="parede" data-subitem="quadro_luz">Danificado/deteriorado</option>
                                            </optgroup>

                                            <optgroup label="🪟 Janela - Quarto">
                                                <option value="janelaNaoFecha"data-ambiente="quarto" data-item="janela" data-subitem="condicoes">Não fecha bem</option>                                    
                                                <option value="janelaMacanetaDanificada"data-ambiente="quarto" data-item="janelas" data-subitem="travas">Maçaneta danificada/deteriorada</option>
                                                <option value="janelaTrava"data-ambiente="quarto" data-item="janelas" data-subitem="travas">Trava danificada/deteriorada</option>
                                                <option value="danificadaJanela"data-ambiente="quarto" data-item="janela" data-subitem="condicoes">Danificada/deteriorada</option>
                                                <option value="janelaVedacao"data-ambiente="quarto" data-item="janelas" data-subitem="vedacao">Entra água (vedação deteriorada)</option>
                                                <option value="janelaVaranda"data-ambiente="quarto" data-item="janelas" data-subitem="varanda">Varanda danificada/suja/deteriorada</option>
                                            </optgroup>

                                            <optgroup label="🟩 Corrimão verde">
                                                <option value="corrimaoDanificado"data-ambiente="quarto" data-item="janelas" data-subitem="corrimao_verde">Danificado/deteriorado</option>
                                            </optgroup>

                                            <optgroup label="💡 Luzes">
                                                <option value="luzPiscando"data-ambiente="quarto" data-item="luzes" data-subitem="foto_luz">Piscando</option>
                                                <option value="luzCaida"data-ambiente="quarto" data-item="luzes" data-subitem="foto_luz">Lâmpada caída</option>
                                                <option value="luzFotoNaoFunciona"data-ambiente="quarto" data-item="luzes" data-subitem="foto_luz">(Foto): Não funciona</option>
                                                <option value="luzTopoNaoFunciona"data-ambiente="quarto" data-item="luzes" data-subitem="topo">(Topo): Não funciona</option>
                                                <option value="luzLeituraNaoFunciona"data-ambiente="quarto" data-item="luzes" data-subitem="leitura">(Leitura): Não funciona</option>
                                                <option value="luzNoturnaNaoFunciona"data-ambiente="quarto" data-item="luzes" data-subitem="noturna">(Noturna): Não funciona</option>
                                                <option value="luzMesaNaoFunciona"data-ambiente="quarto" data-item="luzes" data-subitem="mesa">(Mesa): Não funciona</option>
                                                <option value="luzVerdeNaoFunciona"data-ambiente="quarto" data-item="luzes" data-subitem="verde">(Verde): Não funciona</option>
                                                <option value="luzCbNaoFunciona"data-ambiente="casa_banho" data-item="luzes" data-subitem="condicoes">(Casa de banho): Não funciona</option>
                                            </optgroup>

                                            <optgroup label="🧱 Piso - Quarto">
                                                <option value="pisoManchado"data-ambiente="quarto" data-item="piso" data-subitem="condicoes">Manchado</option>
                                                <option value="pisoDanificado"data-ambiente="quarto" data-item="piso" data-subitem="condicoes">Danificado/deteriorado</option>
                                                <option value="pisoStopperDanificado"data-ambiente="quarto" data-item="piso" data-subitem="stopper">Stopper danificado/deteriorado</option>
                                                <option value="pisoStopperSolto"data-ambiente="quarto" data-item="piso" data-subitem="stopper">Stopper solto</option>
                                                <option value="pisoRodape"data-ambiente="quarto" data-item="piso" data-subitem="rodape">Rodapé</option>
                                            </optgroup>

                                            <optgroup label="🛑 Teto - Quarto">
                                                <option value="tetoDanificado"data-ambiente="quarto" data-item="teto" data-subitem="condicoes">Deteriorado/deteriorado</option>
                                                <option value="sensorIncendioSujo"data-ambiente="quarto" data-item="teto" data-subitem="sensor_incendio">Sensor de incêndio sujo</option>
                                                <option value="sensorIncendioDanificado"data-ambiente="quarto" data-item="teto" data-subitem="sensor_incendio">Sensor de incêndio danificado/deteriorado</option>
                                            </optgroup>

                                            <optgroup label="🔒 Cofre">
                                                <option value="cofreTrancado"data-ambiente="quarto" data-item="moveis" data-subitem="cofre">Trancado</option>
                                                <option value="cofreDanificado"data-ambiente="quarto" data-item="moveis" data-subitem="cofre">Danificado/Deteriorado</option>
                                                <option value="cofrePilhasDescarregadas"data-ambiente="quarto" data-item="moveis" data-subitem="cofre">Pilhas descarregadas</option>
                                            </optgroup>

                                            <optgroup label="📺 TV">
                                                <option value="tvNaoFunciona"data-ambiente="quarto" data-item="moveis" data-subitem="tv">Não funciona</option>
                                                <option value="tvDanificada"data-ambiente="quarto" data-item="moveis" data-subitem="tv">Danificada/Deteriorada</option>
                                                <option value="tvCanaisForaSintonia"data-ambiente="quarto" data-item="moveis" data-subitem="tv">Canais fora de sintonia</option>
                                                <option value="tvCanaisChuviscos"data-ambiente="quarto" data-item="moveis" data-subitem="tv">Canais com chuviscos</option>
                                                <option value="tvControleSemPilhas"data-ambiente="quarto" data-item="moveis" data-subitem="controle">Controle remoto sem pilhas</option>
                                                <option value="tvControleDanificado"data-ambiente="quarto" data-item="moveis" data-subitem="controle">Controle remoto danificado/deteriorado</option>
                                            </optgroup>

                                            <optgroup label="📞 Telefone">
                                                <option value="telefoneNaoFunciona"data-ambiente="quarto" data-item="moveis" data-subitem="telefone">Não funciona</option>
                                                <option value="telefoneDanificado"data-ambiente="quarto" data-item="moveis" data-subitem="telefone">Danificado/Deteriorado</option>
                                            </optgroup>

                                            <optgroup label="️️️️️️️️️🛏️️ Cama">
                                                <option value="camaPeDesapertado"data-ambiente="quarto" data-item="moveis" data-subitem="cama">Pé desapertado</option>
                                                <option value="camaDanificada"data-ambiente="quarto" data-item="moveis" data-subitem="cama">Danificada/Deteriorada</option>
                                            </optgroup>

                                            
                                            <optgroup label="🛏️ Móveis">
                                                <option value="cabideQuebrado"data-ambiente="quarto" data-item="moveis" data-subitem="condicoes">Deteriorados/danificados</option>
                                                <option value="cabideQuebrado"data-ambiente="quarto" data-item="moveis" data-subitem="cabides">Cabides deteriorados/danificados</option>
                                                <option value="lixeiraQuebrado"data-ambiente="quarto" data-item="moveis" data-subitem="condicoes">Lixeira deteriorada/danificada</option>
                                            </optgroup>´
                                        </optgroup>

                                        <optgroup label="--- Casa de banho ---">

                                            <optgroup label="🚪 Porta - Casa de banho">
                                                    <option value="naoCBFecha"data-ambiente="casa_banho" data-item="porta" data-subitem="condicoes">Não fecha bem</option>
                                                    <option value="desniveladaCB"data-ambiente="casa_banho" data-item="porta" data-subitem="condicoes">Desnivelada</option>
                                                    <option value="danificadaCBPorta"data-ambiente="casa_banho" data-item="porta" data-subitem="condicoes">Danificada/deteriorada</option>
                                                    <option value="danificadaCBguarnicao"data-ambiente="casa_banho" data-item="porta" data-subitem="guarnicoes">Guarnição danificada/deteriorada</option>  
                                                    <option value="danificadaCBfechadura"data-ambiente="casa_banho" data-item="porta" data-subitem="fechadura">Fechadura danificada/deteriorada</option>
                                                    <option value="manutencaoCBFeita"data-ambiente="casa_banho" data-item="porta" data-subitem="macanetas">Maçaneta danificada/deteriorada</option>
                                                    
                                            </optgroup>

                                            <optgroup label="🧱 Parede - Casa de banho">
                                                <option value="manchadaCBParede"data-ambiente="casa_banho" data-item="parede" data-subitem="condicoes">Manchada</option>
                                                <option value="danificadaCBParede"data-ambiente="casa_banho" data-item="parede" data-subitem="condicoes">Danificada/deteriorada</option>
                                                <option value="infiltracaoCBParede"data-ambiente="casa_banho" data-item="parede" data-subitem="condicoes">Infiltração</option>
                                                <option value="suporteToalhasDanificado"data-ambiente="casa_banho" data-item="paredes" data-subitem="suporte_toalhas">Suporte de toalhas danificado/deteriorado</option>
                                                <option value="suportePHDanificado"data-ambiente="casa_banho" data-item="paredes" data-subitem="suporte_papel">Suporte de papel higiênico danificado/deteriorado</option>
                                            </optgroup>

                                            <optgroup label="🪟 Janela - Casa de banho">
                                                <option value="janelaCBNaoFecha"data-ambiente="casa_banho" data-item="janela" data-subitem="condicoes">Não fecha bem</option>                                    
                                                <option value="janelaCBMacanetaDanificada"data-ambiente="casa_banho" data-item="janelas" data-subitem="travas">Maçaneta danificada/deteriorada</option>
                                                <option value="janelaCBTrava"data-ambiente="casa_banho" data-item="janelas" data-subitem="travas">Trava danificada/deteriorada</option>
                                                <option value="danificadaCBJanela">Danificada/deteriorada</option>
                                                <option value="janelaCBVedacao"data-ambiente="casa_banho" data-item="janelas" data-subitem="vedacao">Entra água (vedação deteriorada)</option>
                                                <option value="persianacbDanificada"data-ambiente="casa_banho" data-item="janela" data-subitem="condicoes">Persiana danificada/deteriorada</option>
                                                <option value="persianacbCaida"data-ambiente="casa_banho" data-item="janela" data-subitem="condicoes">Persiana caída</option>
                                            </optgroup>

                                            <optgroup label="💨 Secador">
                                                <option value="secadorNaoFunciona"data-ambiente="casa_banho" data-item="paredes" data-subitem="secador">Não funciona</option>
                                                <option value="secadorDanificado"data-ambiente="casa_banho" data-item="paredes" data-subitem="secador">Danificado/Deteriorado</option>
                                            </optgroup>

                                            <optgroup label="🚽 Sanita">
                                                <option value="sanitaEntupida"data-ambiente="casa_banho" data-item="paredes" data-subitem="sanita">Entupida</option>
                                                <option value="sanitaTampaSolta"data-ambiente="casa_banho" data-item="paredes" data-subitem="sanita">Tampa solta</option>
                                                <option value="sanitaDanificada"data-ambiente="casa_banho" data-item="paredes" data-subitem="sanita">Danificada/deteriorada</option>
                                            </optgroup>

                                            <optgroup label="🚽 Autoclismo">
                                                <option value="autoclismoNaoParaAgua"data-ambiente="casa_banho" data-item="paredes" data-subitem="autoclismo">Não para água</option>
                                                <option value="autoclismoBarulho"data-ambiente="casa_banho" data-item="paredes" data-subitem="autoclismo">Barulho</option>
                                                <option value="autoclismoDanificado"data-ambiente="casa_banho" data-item="paredes" data-subitem="autoclismo">Danificado/Deteriorado</option>
                                                <option value="autoclismoNaoFunciona"data-ambiente="casa_banho" data-item="paredes" data-subitem="autoclismo">Não funciona</option>
                                            </optgroup>

                                            <optgroup label="🧹 Piaçaba">
                                                <option value="piacabaDanificada"data-ambiente="casa_banho" data-item="paredes" data-subitem="piacaba">Danificada/deteriorada</option>
                                                <option value="piacabaDesapertada"data-ambiente="casa_banho" data-item="paredes" data-subitem="piacaba">Desapertada</option>
                                            </optgroup>
                                            
                                            <optgroup label="🔘 Válvulas">
                                                <option value="valvulasDanificadas"data-ambiente="casa_banho" data-item="paredes" data-subitem="valvulas">Danificadas/deterioradas</option>
                                            </optgroup>
                                            <optgroup label="🚰 Lavatório">
                                                <option value="lavatorioSemAguaQuenteFria"data-ambiente="casa_banho" data-item="lavatorio" data-subitem="condicoes">Sem água quente/fria</option>
                                                <option value="lavatorioEntupido"data-ambiente="casa_banho" data-item="lavatorio" data-subitem="condicoes">Entupido</option>
                                                <option value="lavatorioVazamento"data-ambiente="casa_banho" data-item="lavatorio" data-subitem="condicoes">Vazamento</option>
                                                <option value="lavatorioTorneiraDanificada"data-ambiente="casa_banho" data-item="lavatorio" data-subitem="torneira">Torneira danificada/deteriorada</option>
                                                <option value="lavatorioSifaoDanificado"data-ambiente="casa_banho" data-item="lavatorio" data-subitem="sifao">Sifão danificado/deteriorado</option>
                                                <option value="suporteProdutosDanificado"data-ambiente="casa_banho" data-item="lavatorio" data-subitem="suporte_creme">Suporte de gel/sabão/creme danificado/deteriorado</option>
                                                <option value="suporteProdutosDesapertado"data-ambiente="casa_banho" data-item="lavatorio" data-subitem="suporte_creme">Suporte de gel/sabão/creme desapertado</option>
                                                <option value="suporteProdutosTroca"data-ambiente="casa_banho" data-item="lavatorio" data-subitem="suporte_creme">Troca de produto</option>
                                            </optgroup>

                                            <optgroup label="🪞 Espelho"> 
                                                <option value="EspelhoDanificado"data-ambiente="casa_banho" data-item="lavatorio" data-subitem="espelho">Danificado/deteriorado</option>
                                                <option value="EspelhoDescolado"data-ambiente="casa_banho" data-item="lavatorio" data-subitem="espelho">Descolado</option>
                                                <option value="EspelhoDesapertado"data-ambiente="casa_banho" data-item="lavatorio" data-subitem="espelho">Desapertado</option>
                                            </optgroup>


                                            <optgroup label="🚿 Banho">   
                                                <option value="banhoSemAguaQuenteFria"data-ambiente="casa_banho" data-item="banho" data-subitem="condicoes">Sem água quente/fria</option>
                                                <option value="banhoChuveiroDanificado"data-ambiente="casa_banho" data-item="banho" data-subitem="chuveiro">Chuveiro danificado/deteriorado</option>
                                                <option value="banhoSemVazaoAgua"data-ambiente="casa_banho" data-item="banho" data-subitem="condicoes">Sem vazão de água</option>
                                                <option value="banhoVazamento"data-ambiente="casa_banho" data-item="banho" data-subitem="condicoes">Vazamento</option>
                                                <option value="banhoMangueiraDanificada"data-ambiente="casa_banho" data-item="banho" data-subitem="mangueira">Mangueira danificada/deteriorada</option>
                                                <option value="banhoRegistroDanificado"data-ambiente="casa_banho" data-item="banho" data-subitem="registro">Valvula danificada/deteriorada</option>
                                                <option value="banhoRaloEntupido"data-ambiente="casa_banho" data-item="banho" data-subitem="condicoes">Ralo entupido</option>
                                                <option value="banhoSuporteCortinasDanificado"data-ambiente="casa_banho" data-item="banho" data-subitem="condicoes">Suporte de cortinas danificado/deteriorado</option>
                                                <option value="banhoRedutorPressaoDanificado"data-ambiente="casa_banho" data-item="banho" data-subitem="redutor_pressao">Redutor de pressão danificado/deteriorado</option>
                                            </optgroup>

                                            <optgroup label="🧱 Piso - Casa de banho">
                                                <option value="pisoManchado"data-ambiente="casa_banho" data-item="piso" data-subitem="condicoes">Manchado</option>
                                                <option value="pisoCBDanificado"data-ambiente="casa_banho" data-item="piso" data-subitem="condicoes">Danificado/deteriorado</option>
                                                <option value="StopperCBDanificado"data-ambiente="casa_banho" data-item="piso" data-subitem="condicoes">Stopper danificado/deteriorado</option>
                                                <option value="StopperCBSolto"data-ambiente="casa_banho" data-item="piso" data-subitem="condicoes">Stopper solto</option>
                                                <option value="tampaDanificada"data-ambiente="casa_banho" data-item="piso" data-subitem="condicoes">Tampa danificada/deteriorada</option>
                                            </optgroup>

                                            <optgroup label="🛑 Teto - Casa de banho">
                                                <option value="tetoCBDanificado"data-ambiente="casa_banho" data-item="teto" data-subitem="condicoes">Danificado/deteriorado</option>
                                                <option value="alcapaoDanificado"data-ambiente="quarto" data-item="teto" data-subitem="sensor_incendio">Alçapão danificado/deteriorado</option>
                                                <option value="exaustorSujo"data-ambiente="casa_banho" data-item="teto" data-subitem="exaustores">Exaustor sujo</option>
                                                <option value="exaustorDanificado"data-ambiente="casa_banho" data-item="teto" data-subitem="exaustores">Exaustor danificado/deteriorado</option>
                                            </optgroup>
                                        </optgroup>
                                    </select>
                                    <div id="editOutroContainer" style="display: none; margin-top: 10px;">
                                        <label for="editOutroContainer">Descreva o problema:</label>
                                        <input type="text" id="editOutroTexto" name="editOutroTexto" />
                                    </div>                                    
                                </label><br><br>

                                <label><i class="fas fa-cogs"></i> Manutenção feita:
                                    <select id="editTipoManutencao" name="editTipoManutencao">
                                        <option value=""></option>
                                        <option value="outro">📝 Outro</option>
                                        <option value="allSet">All set</option>
                                        <option value="manutencaoFeita">Manutenção feita</option>
                                        <option value="retirarCama">Retirar cama</option>
                                        <option value="retirarBerço">Retirar berço</option>
                                        <option value="resetFeito">Reset feito</option>
                                        <option value="pilhasTrocadas">Pilhas trocadas</option>
                                        <option value="pinturaFeita">Pintura feita</option>
                                        <option value="funcionaNormalmente">Funciona normalmente</option>
                                        <option value="cofreAbertoComPinkey">Cofre aberto com pinkey</option>
                                        <option value="trocadoPorOutroNovo">Trocado(a) por outro(a) novo(a)</option>
                                        <option value="recolocadoNoLugar">Recolocado no lugar</option>
                                        <option value="limpezaFeita">Limpeza feita</option>
                                        <option value="vedacaoRefeita">Vedação refeita</option>
                                        <option value="lubrificacaoRefeita">Lubrificação feita</option>
                                        <option value="encaminhadoParaEmpresaTerceira">Encaminhado para empresa terceira</option>
                                        <option value="movelReparado">Móvel reparado</option>
                                        <option value="sincroniaFeita">Sincronia feita</option>
                                        <option value="configuracaoFeita">Configuração feita</option>
                                        <option value="desentupido">Desentupido(a)</option>
                                    </select>
                                    <div id="editOutroTipoContainer" style="display: none; margin-top: 10px;">
                                        <label for="editOutroTipoContainer">Descreva o problema:</label>
                                        <input type="text" id="editOutroTipoTexto" name="editOutroTipoTexto" />
                                    </div>  
                                </label><br><br>

                                <label><i class="fas fa-comment-alt"></i> Observações:
                                    <input type="text" id="editObsManutencao">
                                </label><br><br>

                                <label><i class="fas fa-image"></i> Anexo: 
                                    <input type="file" id="editImagemManutencao" name="fotoManutencao" onchange="previewImage(event, 'img-editManutencao')">
                                    <img id="img-editManutencao" src="default.jpg" style="max-width:100px;"><br>
                                </label><br><br>

                                <img id="imagemAtualManutencao" src="" alt="Imagem atual" style="max-width:250px; display:none; border:solid black; border-radius: 5px; margin-top:10px;">
                                <button type="button" id="btnRemoverImagemManutencao" class="botao-vermelho" style="display:none; margin-bottom:10px;">Remover Imagem</button>
                                
                                <div class="extra-opcoes">
                                    <button type="button" class="btn-expandir" onclick="toggleEditExtras()" style="display: block;" title= "Mais opções">➕<span> Mais opções</span></button>
                                    <div class="extras-container" id="editExtrasContainer" style="display: none; justify-content: center; gap: 10px; margin: 15px 0;">
                                        <!-- Checkout -->
                                        <label>
                                            Checkout
                                            <label class="toggle-switch">
                                                <input type="checkbox" id="editCheckoutToggle" onchange="toggleEditDate('editCheckoutDate', this.checked)">
                                                <span class="slider"></span>
                                            </label>
                                            <input type="date" id="editCheckoutDate" style="display: none;">
                                        </label>

                                        <!-- Lembrete -->
                                        <label>
                                            Lembrete
                                            <label class="toggle-switch">
                                                <input type="checkbox" id="editLembreteToggle" onchange="toggleEditDate('editLembreteDate', this.checked)">
                                                <span class="slider"></span>
                                            </label>
                                            <input type="date" id="editLembreteDate" style="display: none;">
                                            <input type="time" id="editLembreteHora" style="display: none;">
                                        </label>

                                        <!-- Prioridade -->
                                        <label>
                                            Prioridade
                                            <label class="toggle-switch">
                                                <input type="checkbox" id="editPrioridadeToggle">
                                                <span class="slider"></span>
                                            </label>
                                        </label>
                                        <!-- Replay -->
                                        <label>
                                            Replay
                                            <label class="toggle-switch">
                                                <input type="checkbox" id="replayToggle">
                                                <span class="slider"></span>
                                            </label>
                                        </label>
                                    </div>
                                </div>

                                <div style="display: flex; justify-content: space-between; margin-top: 20px;">
                                    <button type="submit" class="botao-verde" title= "Salvar alterações">💾 Salvar</button>
                                    <button type="button" class="botao-vermelho" onclick="fecharModalManutencao()" title= "Cancelar alterações">❌ Cancelar</button>
                                </div>
                            </form>
                        </div>        

                <!-- Container para alertas tipo modal -->
                
                    <div id="containerAlertas" style="
                        position: fixed;
                        bottom: 20px;
                        right: 20px;
                        display: flex;
                        flex-direction: column-reverse;
                        gap: 10px;
                        border-radius: 10px;
                        box-shadow: 0 0 10px #000;
                        z-index: 9999;">
                    </div>
            </section>  
        </main>
        <div id="barraContextual" class="barra-contextual">
            <div class="barra-contextual-info"><span id="contadorSelecionados">0 selecionados</span></div>
            <div class="barra-contextual-acoes">
                <button type="button" id="btnEditarManutencaoSelecionada" class="btn-contextual" title="Editar detalhes"><i class="fa-solid fa-pen-to-square" aria-hidden="true"></i> Editar</button>
                <button type="button" id="btnStatusManutencaoSelecionada" class="btn-contextual" title="Alterar estado"><i class="fa-solid fa-arrow-right-arrow-left" aria-hidden="true"></i> Finalizar</button>
                <button type="button" id="btnReplayManutencaoSelecionada" class="btn-contextual" title="Executar replay"><i class="fa-solid fa-repeat" aria-hidden="true"></i> Replay</button>
                <?php if ($nivel === 'admin'): ?>
                <button type="button" id="btnExcluirSelecionados" class="btn-contextual btn-contextual-excluir" title="Excluir selecionados"><i class="fa-solid fa-trash-can" aria-hidden="true"></i> Excluir</button>
                <?php endif; ?>
                <button type="button" id="btnFecharContextual" class="btn-contextual-fechar" title="Cancelar seleção" aria-label="Fechar barra">×</button>
            </div>
        </div>
        <div id="mensagemStatus" class="toast"></div>
        <div id="gatman-toast-container"><!-- Popup de Novidades GatMan --></div>
        <!-- Scripts -->
        <script>
            const nivelAcesso = "<?php echo $_SESSION['nivel_acesso'] ?? ''; ?>";
            const nomeUsuario = "<?php echo htmlspecialchars($_SESSION['usuario_nome'] ?? '', ENT_QUOTES); ?>";
        </script>
        <script src="js/common.js"></script>
        <script src="https://cdn.datatables.net/3.1.3/js/dataTables.js"></script>
        <script src="https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js"></script>
        <script src="https://cdn.datatables.net/buttons/4.1.2/js/dataTables.buttons.min.js"></script>
        <script src="https://cdn.datatables.net/buttons/4.1.2/js/buttons.html5.min.js"></script>
        <script src="https://cdn.datatables.net/buttons/4.1.2/js/buttons.print.min.js"></script>
        <script src="js/manutencoes.js"></script>
        <!--Tradutor 
        <script src="https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit"></script>-->
        <script src="js/config.js"></script>
        <script src="js/fast.js"></script>
        <script>ativarOtimizacaoDeImagens({maxDim: 800, quality: 0.7, forceJpeg: true, onlyIfBiggerThanKB: 150});</script>    
        <script>
            document.addEventListener("DOMContentLoaded", () => {
                ativarLightbox();
            });
        </script>

        <div id="lightboxOverlay" style="display:none; position:fixed; top:0; left:0; right:0; bottom:0; background:rgba(0,0,0,0.9); justify-content:center; align-items:center; z-index:9999; flex-direction:column;">
            
            <button id="lightboxClose" style="position:absolute; top:15px; right:20px; font-size:2rem; background:none; color:white; border:none; cursor:pointer;">
                &times;
            </button>

            <button id="lightboxPrev" style="position:absolute; left:20px; font-size:2rem; background:none; color:white; border:none; cursor:pointer;">
                <i class="fas fa-chevron-left"></i>
            </button>

            <img id="lightboxImage" src="" style="max-width:90%; max-height:80%; margin-bottom:10px;">

            <button id="lightboxNext" style="position:absolute; right:20px; font-size:2rem; background:none; color:white; border:none; cursor:pointer;">
                <i class="fas fa-chevron-right"></i>
            </button>

            <!-- Contador -->
            <div id="lightboxCounter" style="color:white; margin-bottom:8px; font-size:1rem;"></div>

            <!-- Miniaturas -->
            <div id="lightboxThumbs" style="display:flex; gap:10px; overflow-x:auto; max-width:90%; padding:10px; justify-content:center;"></div>
        </div>

    </body>
</html>
