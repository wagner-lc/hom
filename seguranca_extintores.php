<?php
require_once "php/verifica_login.php";
require_once "php/conexao.php";

$nivel = $_SESSION['nivel_acesso'] ?? '';
$nome = $_SESSION['usuario_nome'] ?? '';
$extintores = $pdo->query("SELECT id, grupo, local, identificacao, tipo, shaking, selo, pressao, recarga, manutencao, proxima_manutencao FROM extintores ORDER BY grupo, local, id")->fetchAll(PDO::FETCH_ASSOC);

function escaparExtintor($valor): string {
    return htmlspecialchars((string)($valor ?? ''), ENT_QUOTES, 'UTF-8');
}

function dataExtintor($valor): string {
    if (!$valor || str_starts_with((string)$valor, '0000-00-00')) return '';
    $timestamp = strtotime((string)$valor);
    return $timestamp ? date('d/m/Y', $timestamp) : (string)$valor;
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
    <meta name="description" content="Gestão dos extintores de incêndio - HOM">
    <link rel="icon" type="image/png" href="favicon.png">
    <link rel="stylesheet" href="css/main.css">
    <link rel="stylesheet" href="css/apontamentos.css">
    <link rel="stylesheet" href="https://cdn.datatables.net/3.1.3/css/dataTables.dataTables.css">
    <link rel="stylesheet" href="https://cdn.datatables.net/buttons/4.1.2/css/buttons.dataTables.min.css">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css">
    <title>HOM - Extintores</title>
</head>
<body>
<header>
    <div id="infoLinha"><span id="dataAtual">Carregando data...</span><span id="clima" style="display:none;"></span></div>
    <div id="headerHOM"></div>
</header>
<nav id="menuNav" class="menuNav"></nav>
<main>
    <section id="segurancaExtintores">
        <div class="breadcrumb-hom"></div>
        <div class="cabecalho-pagina">
            <div class="titulo-pagina">
                <i class="fa-solid fa-fire-extinguisher icone-slide"></i>
                <div class="titulo-pagina-texto">
                    <h2>Extintores</h2>
                    <p>Inventário, inspeções e manutenções dos extintores.</p>
                </div>
            </div>
            <div class="barra-acoes">
                <?php if ($nivel === 'admin'): ?>
                    <button type="button" class="btn-novo" id="btnNovo"><span>＋</span> Novo</button>
                <?php endif; ?>
            </div>
        </div>

        <div id="seletorSegurancaExtintores"></div>

        <section id="paginaExtintores">
            <div id="conteudoExtintores">
                <div class="card-conteudo">
                    <div class="barra-tabela">
                        <div class="busca-tabela"><i class="fa-solid fa-magnifying-glass"></i><input type="search" id="buscaTabelaExtintores" placeholder="Pesquisar..." aria-label="Pesquisar extintores"></div>
                        <div class="acoes-tabela" id="acoesTabelaExtintores"></div>
                    </div>
                    <div id="filtrosTabelaExtintores" class="filtros-hom"></div>
                    <div class="tabela-container">
                        <table id="tabelaSegurancaExtintores" class="tabela-hom tabela-extintores" data-titulo="Extintores">
                            <thead><tr><th>Local</th><th>Identificação</th><th>Tipo</th><th>Cor do selo</th><th>Pressão</th><th>Recarga</th><th>Manutenção</th><th>Próxima manutenção</th></tr></thead>
                            <tbody>
                            <?php foreach ($extintores as $item): ?>
                                <tr data-id="<?= (int)$item['id'] ?>">
                                    <td><?= escaparExtintor($item['local']) ?></td>
                                    <td class="editavel" data-coluna="identificacao"><?= escaparExtintor($item['identificacao']) ?></td>
                                    <td class="editavel" data-coluna="tipo"><?= escaparExtintor($item['tipo']) ?></td>
                                    <td class="editavel" data-coluna="selo"><?= escaparExtintor($item['selo']) ?></td>
                                    <td class="editavel" data-coluna="pressao"><?= escaparExtintor($item['pressao']) ?></td>
                                    <td class="editavel" data-coluna="recarga"><?= escaparExtintor(dataExtintor($item['recarga'])) ?></td>
                                    <td class="editavel" data-coluna="manutencao"><?= escaparExtintor(dataExtintor($item['manutencao'])) ?></td>
                                    <td class="editavel" data-coluna="proxima_manutencao"><?= escaparExtintor(dataExtintor($item['proxima_manutencao'])) ?></td>
                                </tr>
                            <?php endforeach; ?>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </section>

        <section id="paginaInspecoesExtintores" hidden><div id="conteudoInspecoesExtintores"></div></section>
        <section id="paginaManutencoesExtintores" hidden><div id="conteudoManutencoesExtintores"></div></section>
    </section>
</main>
    <?php require __DIR__ . '/includes/rodape.php'; ?>

<div id="barraContextualInspecoesExtintores" class="barra-contextual">
    <div class="barra-contextual-info"><span id="contadorInspecoesExtintores">0 selecionados</span></div>
    <div class="barra-contextual-acoes">
        <?php if ($nivel === 'admin'): ?><button type="button" id="btnExcluirInspecoesExtintores" class="btn-contextual btn-contextual-excluir" title="Excluir selecionados">🗑 Excluir</button><?php endif; ?>
        <button type="button" id="btnFecharInspecoesExtintores" class="btn-contextual-fechar" title="Cancelar seleção">×</button>
    </div>
</div>
<div id="barraContextualManutencoesExtintores" class="barra-contextual">
    <div class="barra-contextual-info"><span id="contadorManutencoesExtintores">0 selecionados</span></div>
    <div class="barra-contextual-acoes">
        <?php if ($nivel === 'admin'): ?><button type="button" id="btnExcluirManutencoesExtintores" class="btn-contextual btn-contextual-excluir" title="Excluir selecionados">🗑 Excluir</button><?php endif; ?>
        <button type="button" id="btnFecharManutencoesExtintores" class="btn-contextual-fechar" title="Cancelar seleção">×</button>
    </div>
</div>

<div id="mensagemStatus" class="toast"></div>
<div id="hom-toast-container"></div>
<script>
    const nivelAcesso = <?= json_encode($nivel) ?>;
    const nomeUsuario = <?= json_encode($nome) ?>;
    window.locaisSegurancaExtintores = <?= json_encode(array_map(static fn($item) => ['grupo' => $item['grupo'], 'local' => $item['local']], $extintores), JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT) ?>;
</script>
<script src="js/common.js"></script>
<script src="https://cdn.datatables.net/3.1.3/js/dataTables.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js"></script>
<script src="https://cdn.datatables.net/buttons/4.1.2/js/dataTables.buttons.min.js"></script>
<script src="https://cdn.datatables.net/buttons/4.1.2/js/buttons.html5.min.js"></script>
<script src="https://cdn.datatables.net/buttons/4.1.2/js/buttons.print.min.js"></script>
<script src="js/seguranca_extintores.js"></script>
<script src="js/config.js" defer></script>
</body>
</html>
