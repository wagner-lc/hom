<?php
require_once "php/verifica_login.php";

$nivel = $_SESSION['nivel_acesso'] ?? '';
$nome = $_SESSION['usuario_nome'] ?? '';
$userId = $_SESSION['usuario_id'] ?? null;
$userPref = ['language' => 'pt', 'theme' => 'light'];

if ($userId) {
    require_once "php/conexao.php";
    $stmt = $pdo->prepare("SELECT language, theme FROM user_preferences WHERE user_id = ?");
    $stmt->execute([$userId]);
    $preferencias = $stmt->fetch(PDO::FETCH_ASSOC);
    if ($preferencias) {
        $userPref = array_merge($userPref, $preferencias);
    } else {
        $stmt = $pdo->prepare("INSERT INTO user_preferences (user_id, language, theme, updated_at) VALUES (?, 'pt', 'light', NOW())");
        $stmt->execute([$userId]);
    }
}
?>
<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <script src="js/manifesto-pwa.js"></script>
    <noscript><link rel="manifest" href="manifest.webmanifest"></noscript>
    <link rel="apple-touch-icon" sizes="180x180" href="imagens/pwa/hom-apple-180.png">
    <meta name="apple-mobile-web-app-capable" content="yes">
    <meta name="apple-mobile-web-app-title" content="HOM">
    <meta name="theme-color" content="#007c4c">
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="Galeria de registos fotográficos do HOM.">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css">
    <link rel="stylesheet" href="css/main.css">
    <link rel="stylesheet" href="css/galeria.css">
    <link rel="stylesheet" href="https://cdn.datatables.net/3.1.3/css/dataTables.dataTables.css">
    <link rel="stylesheet" href="https://cdn.datatables.net/buttons/4.1.2/css/buttons.dataTables.min.css">
    <link rel="icon" type="image/png" href="favicon.png">
    <title>HOM - Galeria</title>
</head>
<body data-lang="<?= htmlspecialchars($userPref['language'], ENT_QUOTES, 'UTF-8') ?>" data-theme="<?= htmlspecialchars($userPref['theme'], ENT_QUOTES, 'UTF-8') ?>">
    <header>
        <div id="infoLinha"><span id="dataAtual">Carregando data...</span><span id="clima" style="display:none">Carregando clima...</span></div>
        <div id="headerHOM"></div>
    </header>
    <nav id="menuNav" class="menuNav"></nav>
    <main>
        <section id="paginaGaleria">
            <div class="breadcrumb-hom"></div>
            <div class="cabecalho-pagina">
                <div class="titulo-pagina">
                    <i class="fa-solid fa-images icone-slide"></i>
                    <div class="titulo-pagina-texto">
                        <h2>Galeria</h2>
                        <p>Registos fotográficos de intervenções e melhorias.</p>
                    </div>
                </div>
            </div>

            <div class="galeria-toolbar">
                <div id="seletorGaleria"></div>
                <?php if ($nivel === 'admin'): ?>
                    <button type="button" class="btn-novo" id="btnNovoGaleria" aria-label="Novo item"><span aria-hidden="true">+</span> Novo item</button>
                <?php endif; ?>
            </div>

            <section id="vistaGaleria" class="galeria-vista-conteudo" aria-label="Itens da galeria">
                <div id="cardsGaleria" class="cards-galeria" aria-live="polite"></div>
            </section>

            <section id="vistaLista" class="galeria-vista-conteudo" aria-label="Lista dos itens da galeria" hidden>
                    <div class="card-conteudo">
                        <div class="barra-tabela">
                            <div class="busca-tabela">
                                <i class="fa-solid fa-magnifying-glass" aria-hidden="true"></i>
                                <input type="search" id="buscaGaleria" placeholder="Pesquisar itens..." aria-label="Pesquisar itens da galeria">
                            </div>
                            <div class="acoes-tabela" id="acoesGaleria"></div>
                        </div>
                        <div id="filtrosGaleria" class="filtros-hom"></div>
                        <div class="tabela-container">
                            <table id="tabelaGaleria" class="tabela-hom" data-titulo="Galeria HOM">
                                <thead><tr><th>Data</th><th>Usuário</th><th>Título</th><th>Descrição</th><th>Foto antes</th><th>Foto depois</th></tr></thead>
                                <tbody></tbody>
                            </table>
                        </div>
                    </div>
            </section>

            <?php if ($nivel === 'admin'): ?>
                <div id="barraContextual" class="barra-contextual">
                    <div class="barra-contextual-info"><span id="contadorSelecionados">0 selecionados</span></div>
                    <div class="barra-contextual-acoes">
                        <button type="button" id="btnExcluirSelecionados" class="btn-contextual btn-contextual-excluir" title="Excluir selecionados"><i class="fa-solid fa-trash-can" aria-hidden="true"></i> Excluir</button>
                        <button type="button" id="btnFecharContextual" class="btn-contextual-fechar" title="Cancelar seleção" aria-label="Fechar barra">×</button>
                    </div>
                </div>
            <?php endif; ?>
        </section>
    </main>
    <?php require __DIR__ . '/includes/rodape.php'; ?>
    <div id="mensagemStatus" class="toast"></div>
    <div id="hom-toast-container"></div>
    <script>const nivelAcesso = "<?= htmlspecialchars($nivel, ENT_QUOTES, 'UTF-8') ?>"; const nomeUsuario = "<?= htmlspecialchars($nome, ENT_QUOTES, 'UTF-8') ?>";</script>
    <script src="https://cdn.datatables.net/3.1.3/js/dataTables.js"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js"></script>
    <script src="https://cdn.datatables.net/buttons/4.1.2/js/dataTables.buttons.min.js"></script>
    <script src="https://cdn.datatables.net/buttons/4.1.2/js/buttons.html5.min.js"></script>
    <script src="https://cdn.datatables.net/buttons/4.1.2/js/buttons.print.min.js"></script>
    <script src="js/common.js"></script>
    <script src="js/config.js" defer></script>
    <script src="js/galeria.js"></script>
</body>
</html>
