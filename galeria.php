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
        <meta name="description" content="Descrição breve do site GatMan">
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css">
        <link rel="stylesheet" href="css/galeria.css">
        <link rel="stylesheet" href="css/main.css">
        <link rel="icon" type="image/gif" href="favicon.gif">
        <title>GatMan - Galeria</title>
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
        <main>
            <section>
                <div id="divisorH2">
                    <h2>Galeria</h2>
                </div>

                <div class="top-bar">
                    <?php if ($nivel === 'admin'): ?>
                    <button title= "Novo item" onclick="mostrarSecao('novo')">+ Novo</button>
                    <?php endif; ?>
                    <button title= "Galeria completa" class="active" onclick="alternarListaGaleria('galeria')">🖼️ Galeria</button>
                    <?php if ($nivel === 'admin'): ?>
                    <button title= "Galeria em lista"onclick="alternarListaGaleria('lista')">📋 Lista</button>
                	<?php endif; ?>
                </div>

                <!-- Miolo que troca -->
                <div id="conteudo">

                    <!-- NOVO -->
                    <div id="novo" style="display:none;">
                        <form id="formNovo" enctype="multipart/form-data">
                            <label>Foto Antes*</label>
                            <div class="upload-box" id="dropAntes">
                            <input type="file" name="fotoAntes" accept="image/*" required hidden
                                    onchange="previewImage(event, 'img-fotoGaleria')">
                            <div class="upload-placeholder">
                                <span class="plus">+</span>
                                <p>Arraste ou clique aqui</p>
                            </div>
                            <img id="img-fotoGaleria" src="default.jpg" alt="Preview antes">
                            </div>

                            <label>Foto Depois*</label>
                            <div class="upload-box" id="dropDepois">
                            <input type="file" name="fotoDepois" accept="image/*" required hidden
                                    onchange="previewImage(event, 'img-fotoGaleria2')">
                            <div class="upload-placeholder">
                                <span class="plus">+</span>
                                <p>Arraste ou clique aqui</p>
                            </div>
                            <img id="img-fotoGaleria2" src="default.jpg" alt="Preview depois">
                            </div>

                            <label>Data*</label>
                            <input type="date" name="data" required>

                            <label>Título*</label>
                            <input type="text" name="titulo" required>

                            <label>Descrição</label>
                            <textarea name="descricao" rows="3"></textarea>

                            <div class="form-actions">
                                <button type="button" class="btn-ghost" title= "Fechar" onclick="alternarListaGaleria('galeria')">❌ Cancelar</button>
                                <button type="submit" class="btn-primary"title= "Salvar item">💾 Salvar</button>
                            </div>
                        </form>
                    </div>

                    <!-- GALERIA -->
                    <div id="galeria" style="display:block;">
                        <!-- Cards da galeria via JS -->
                        <div id="cardsGaleria" class="cards-galeria"></div>
                    </div>

                    <!-- LISTA -->
                    <div id="lista" style="display:none;">
                        <h2>Lista</h2>
                        <table>
                            <thead>
                                <tr><th>ID</th><th>Data</th></tr>
                            </thead>
                            <tbody>
                            </tbody>
                        </table>
                    </div>
                    <!-- Modal de edição -->
                    <div id="modalEdicao" class="modal" style="display:none;">
                        <div class="modal-content">
                            <span class="fechar" onclick="fecharModalEdicao()">&times;</span>
                            <h2>✏️ Editar Item</h2>
                            <form id="formEditar">
                            <label>Título:</label>
                            <input type="text" name="titulo" id="editTitulo">

                            <label>Data:</label>
                            <input type="date" name="data" id="editData">

                            <label>Descrição:</label>
                            <textarea name="descricao" id="editDescricao"></textarea>

                            <label>Foto Antes:</label>
                            <input type="file" name="fotoAntes" id="editFotoAntes" accept="image/*">
                            <img id="previewAntesEdit" style="max-width:100%;margin-top:5px;">

                            <label>Foto Depois:</label>
                            <input type="file" name="fotoDepois" id="editFotoDepois" accept="image/*">
                            <img id="previewDepoisEdit" style="max-width:100%;margin-top:5px;">

                            <input type="hidden" id="editId" name="id">
                            <button class="btn-expandir editar" title= "Fechar edição">✏️ <span>Editar</span></button>
                            <button type="button" class="btn-ghost" title= "Fechar edição" onclick="fecharModalEdicao()">❌ Cancelar</button>
                            <button type="submit" class="btn-primary" title= "Salvar edição">💾 Salvar</button>
                            </form>
                        </div>
                    </div>

                </div>
            </section>

    
        </main>
        <div id="mensagemStatus" class="toast"></div>
        <div id="gatman-toast-container"><!-- Popup de Novidades GatMan -->
        <!--<nav class="mobile-nav">
            <a href="manutencoes.php"class="active"><i class="fa-solid fa-house"></i><span>Home</span></a>
            <a href="inspecao.php" ><i class="fa-solid fa-screwdriver-wrench"></i><span>Manut.</span></a>
            <a href="quartos.php"><i class="fa-solid fa-list-check"></i><span>Tarefas</span></a>
            <a href="inspecao.php"><i class="fa-solid fa-clipboard-check"></i><span>Inspeções</span></a>
            <a href="config.php"><i class="fa-solid fa-gear"></i><span>Config</span></a>
        </nav>
        <!-- Scripts -->
        <script>
            const nivelAcesso = "<?php echo $_SESSION['nivel_acesso'] ?? ''; ?>";
            const nomeUsuario = "<?php echo htmlspecialchars($_SESSION['usuario_nome'] ?? '', ENT_QUOTES); ?>";
        </script>
        <script src="https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js"></script>
        <script src="js/common.js"></script>
        <!--Comentar linha abaixo 
    <script src="https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit"></script>-->
    	<script src="js/config.js"></script>
        <script src="js/galeria.js"></script>
        <script>mostrarClimaComFrase();</script>
        <script>menuNav();</script>
        <script>ativarOtimizacaoDeImagens({maxDim: 900, quality: 0.8, forceJpeg: true, onlyIfBiggerThanKB: 150});</script>    
        <script>
            document.addEventListener("DOMContentLoaded", () => {
                ativarLightbox();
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
