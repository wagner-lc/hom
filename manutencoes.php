<?php
require_once "php/verifica_login.php";
$nivel = $_SESSION['nivel_acesso'] ?? '';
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
    <meta name="description" content="Manutenções HOM">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css">
    <link rel="stylesheet" href="css/config.css">
    <link rel="stylesheet" href="https://cdn.datatables.net/3.1.3/css/dataTables.dataTables.css">
    <link rel="stylesheet" href="https://cdn.datatables.net/buttons/4.1.2/css/buttons.dataTables.min.css">
    <link rel="stylesheet" href="css/main.css">
    <link rel="stylesheet" href="css/manutencoes.css">
    <link rel="icon" type="image/png" href="favicon.png">
    <title>HOM - Manutenções</title>
</head>
<body>
    <header>
        <div id="infoLinha">
            <span id="dataAtual">Carregando data...</span>
            <span id="clima" style="display: none;">Carregando clima...</span>
        </div>
        <div id="headerHOM"></div>
    </header>
    <nav id="menuNav" class="menuNav"></nav>
    <main>
        <section id="manutencoes">
            <div class="breadcrumb-hom"></div>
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
            <section id="pendentes"></section>
            <section id="finalizadas" hidden></section>
        </section>
    </main>
    <?php require __DIR__ . '/includes/rodape.php'; ?>
    <div id="barraContextual" class="barra-contextual">
        <div class="barra-contextual-info"><span id="contadorSelecionados">0 selecionados</span></div>
        <div class="barra-contextual-acoes">
            <button type="button" id="btnStatusManutencaoSelecionada" class="btn-contextual" title="Alterar estado"><i class="fa-solid fa-arrow-right-arrow-left" aria-hidden="true"></i> Finalizar</button>
            <button type="button" id="btnReplayManutencaoSelecionada" class="btn-contextual" title="Executar replay"><i class="fa-solid fa-repeat" aria-hidden="true"></i> Replay</button>
            <?php if ($nivel === 'admin'): ?>
            <button type="button" id="btnProgramacaoManutencaoSelecionada" class="btn-contextual" title="Editar programação"><i class="fa-solid fa-calendar-days" aria-hidden="true"></i> Programação</button>
            <button type="button" id="btnExcluirSelecionados" class="btn-contextual btn-contextual-excluir" title="Excluir selecionados"><i class="fa-solid fa-trash-can" aria-hidden="true"></i> Excluir</button>
            <?php endif; ?>
            <button type="button" id="btnFecharContextual" class="btn-contextual-fechar" title="Cancelar seleção" aria-label="Fechar barra">×</button>
        </div>
    </div>
    <div id="mensagemStatus" class="toast"></div>
    <div id="hom-toast-container"></div>
    <script>
        const nivelAcesso = "<?php echo htmlspecialchars($nivel, ENT_QUOTES); ?>";
        const nomeUsuario = "<?php echo htmlspecialchars($_SESSION['usuario_nome'] ?? '', ENT_QUOTES); ?>";
    </script>
    <script src="js/common.js"></script>
    <script src="https://cdn.datatables.net/3.1.3/js/dataTables.js"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js"></script>
    <script src="https://cdn.datatables.net/buttons/4.1.2/js/dataTables.buttons.min.js"></script>
    <script src="https://cdn.datatables.net/buttons/4.1.2/js/buttons.html5.min.js"></script>
    <script src="https://cdn.datatables.net/buttons/4.1.2/js/buttons.print.min.js"></script>
    <script src="js/manutencoes.js"></script>
    <script src="js/config.js"></script>
</body>
</html>
