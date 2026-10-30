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
    <meta name="description" content="Controle de pragas - GatMan">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css">    
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/photoswipe@5.4.4/dist/photoswipe.css">
    <link rel="stylesheet" href="css/main.css">  
    <link rel="stylesheet" href="css/apontamentos.css">
    <link rel="icon" type="image/gif" href="favicon.gif">
    <title>GatMan - Controle de pragas</title>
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

                    <i class="fa-solid fa-bug"></i>

                    <div class="titulo-pagina-texto">
                        <h2>Controle de pragas</h2>
                        <p>Histórico das inspeções preventivas e corretivas registradas no GatMan.</p>
                    </div>

                </div>


                <!-- BARRA DE AÇÕES -->

                <div class="barra-acoes">

                    <?php if ($nivel === 'admin'): ?>

                        <button
                            type="button"
                            class="btn-novo"
                            title="Controle de pragas"
                            onclick="abrirModalElevadores()"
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

        <!-- Galeria global do GatMan -->
        <div id="modalGaleria" class="galeria-gatman" onclick="fecharImagem(event)">
            <div class="galeria-conteudo">

                <button
                    type="button"
                    class="galeria-fechar"
                    onclick="fecharImagem()"
                    aria-label="Fechar galeria"
                >&times;</button>

                <button
                    type="button"
                    id="btnAnterior"
                    class="galeria-seta galeria-anterior"
                    onclick="trocarImagem(-1)"
                    aria-label="Imagem anterior"
                >&#10094;</button>

                <img
                    id="imagemGaleria"
                    class="galeria-imagem-principal"
                    src=""
                    alt="Foto da manutenção"
                >

                <button
                    type="button"
                    id="btnProximo"
                    class="galeria-seta galeria-proximo"
                    onclick="trocarImagem(1)"
                    aria-label="Próxima imagem"
                >&#10095;</button>

                <div id="miniaturasGaleria" class="galeria-miniaturas"></div>

            </div>
        </div>

    </main>
<!-- 
    <main>
        <section id="pragas">
            <div id="divisorH2">
                <h2>Controle de pragas</h2>
            </div>

            <div class="top-bar">
                <?php if ($nivel === 'admin'): ?>
                <button class="active" title="Cadastro de inspeção" onclick="mostrarSecao('cadastro')">📝 Cadastro</button>
                <?php endif; ?>
                <button title="Histórico de inspeções" onclick="mostrarSecao('historico')">🗂️ Histórico</button>
            </div>

            <div id="cadastro" style="display: block;">
                <?php if ($nivel === 'admin'): ?>
                <div id="divisorH3">
                    <h3>Cadastro de visita</h3>
                </div>

                <div class="form-container">

                    <!-- Linha principal -->
                    <div class="linha-form">
                        <div class="campo-form">
                            <label for="data">Data:</label>
                            <input type="date" id="data" name="data">
                        </div>

                        <div class="campo-form">
                            <label for="tipoPragas">Tipo:</label>
                            <select id="tipoPragas" onchange="mostrarCamposExtras()">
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
                            <label for="fotoPragas"><i class="fas fa-paperclip"></i> Anexos:</label>
                            <input type="file" id="fotoPragas" name="fotoPragas" onchange="previewImage(event, 'imageReview', 'removerImagemPreview')">
                            <img id="imageReview" src="default.jpg"><br>
                            <button type=button class="salvar-btn" style="display: none;" id="removerImagemPreview" onclick="removerPreview('fotoPragas', 'imageReview', 'removerImagemPreview')">Remover imagem</button>
                        </div>
                        
                        <div class="botoes-form">
                            <button title="Salvar inspeção" class="salvar-btn" onclick="salvarInspecao()">💾 Salvar</button>
                        </div>
                    </div> <!-- fecha linha-form -->

                    <!-- Campos extras (aparecem se for corretiva) -->
                    <div id="camposCorretiva" style="display: none;">
                        <div class="campo-form">
                            <label for="motivo">Motivo:</label>
                            <input type="text" id="motivo" name="motivo" placeholder="Descreva o motivo">
                        </div>

                        <div class="campo-form">
                            <label for="localPragas">Local:</label>
                            <select id="localPragas" name="localPragas">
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
                            <label for="empresaPragas">Empresa:</label>
                            <select id="empresaPragas" onchange="mostrarCampoOutraEmpresa()">
                                <option value="">Selecione a empresa</option>
                                <option value="prevcontrol">Prev & Control</option>
                                <option value="bugzero">BugZero</option>
                                <option value="outra">📝 Outra</option>
                            </select>
                        </div>

                        <div class="campo-form" id="campoOutraEmpresa" style="display: none;">
                            <label for="outraEmpresa">Informe o nome da empresa:</label>
                            <input type="text" id="outraEmpresa" placeholder="Digite o nome">
                        </div>
                    </div> <!-- fecha camposCorretiva -->
                </div> <!-- fecha form-container -->
                <?php endif; ?>
            </div> <!-- fecha cadastro 

                <!-- edit form 
                <div id= "editFormContainer"class="editFormContainer" style= "display:none;">
                    <h3 style="text-align:center; margin-top:0;"><i class="fas fa-tools"></i> Alterar Inspeção de pragas</h3>
                    <!-- Linha principal -->
                    <input type="hidden" id="editId" name="id">

                    <div class="linha-form">
                        <div class="campo-form">
                            <label for="editData">Data:</label>
                            <input type="date" id="editData" name="data">
                        </div>

                        <div class="campo-form">
                            <label for="editTipoPragas">Tipo:</label>
                            <select id="editTipoPragas">
                                <option value="">Selecione o tipo</option>
                                <option value="preventiva">Preventiva</option>
                                <option value="corretiva">Corretiva</option>
                            </select>
                        </div>
                        <div class="campo-form">
                            <label for="editObs">Observações:</label>
                            <input type="editText" id="editObs" name="obs">
                        </div>

                        <div class="botoes-form">
                            <button title="Cancelar alterações" class="salvar-btn" onclick="fecharEditInspecao()">❌ Cancelar</button>
                            <button title="Salvar inspeção" class="salvar-btn" onclick="editSalvarInspecao()">💾 Salvar</button>
                        </div>
                    </div> <!-- fecha linha-form -->

                    <!-- Campos extras (aparecem se for corretiva) -->
                    <div id="editCamposCorretiva" style="display: flex;">
                        <div class="campo-form">
                            <label for="editMotivo">Motivo:</label>
                            <input type="text" id="editMotivo" name="motivo" placeholder="Descreva o motivo">
                        </div>

                        <div class="campo-form">
                            <label for="editLocalPragas">Local:</label>
                            <select id="editLocalPragas" name="localPragas">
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
                            <label for="editEmpresaPragas">Empresa:</label>
                            <select id="editEmpresaPragas" onchange="mostrarCampoOutraEmpresa()">
                                <option value="">Selecione a empresa</option>
                                <option value="prevcontrol">Prev & Control</option>
                                <option value="bugzero">BugZero</option>
                                <option value="outra">📝 Outra</option>
                            </select>
                        </div>

                        <div class="campo-form" id="editCampoOutraEmpresa" style="display: none;">
                            <label for="editOutraEmpresa">Informe o nome da empresa:</label>
                            <input type="text" id="editOutraEmpresa" placeholder="Digite o nome">
                        </div>
                    </div>
                    <div class="campo-form">
                        <label for="editFotoPragas"><i class="fas fa-paperclip"></i> Anexos:</label>
                        <input type="file" id="editFotoPragas" name="editFotoPragas" onchange="previewImage(event, 'editImageReview')">
                        <img id="editImageReview" src="default.jpg"><br>
                        <button type=button class="salvar-btn" value="0"  id="removerImagem" onclick="removerPreview('editFotoPragas', 'editImageReview', 'removerImagem')">Remover imagem</button>
                    </div> <!-- fecha camposCorretiva -->
                </div> <!-- fecha form-container 
            <div id="historico" style="display: none;"></div>

            <!-- Galeria 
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
    <div id="gatman-toast-container">Popup de Novidades GatMan -->

    <!-- Scripts -->
    <script>
        const nivelAcesso = "<?php echo $_SESSION['nivel_acesso'] ?? ''; ?>";
        const nomeUsuario = "<?php echo htmlspecialchars($_SESSION['usuario_nome'] ?? '', ENT_QUOTES); ?>";
    </script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js"></script>
    <script src="js/common.js"></script>
    <script src="js/pragas.js"></script>  
    <script src="js/config.js" defer></script>
	<!--Comentar linha abaixo 
    <script src="https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit"></script>-->
    <!--<script src="js/config.js"></script>-->
    <script>ativarOtimizacaoDeImagens({maxDim: 800, quality: 0.7, forceJpeg: true, onlyIfBiggerThanKB: 150});</script>    
 
            
</body>
</html>