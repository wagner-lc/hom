<?php
require_once "php/verifica_login.php";
session_start();
date_default_timezone_set('Europe/Lisbon');
require_once "php/conexao.php";


/* ================================
   FILTROS
================================ */

$where = [];
$params = [];

if (!empty($_GET['usuario'])) {
    $where[] = "usuario_nome = :usuario";
    $params[':usuario'] = $_GET['usuario'];
}

if (!empty($_GET['modulo'])) {
    $where[] = "modulo = :modulo";
    $params[':modulo'] = $_GET['modulo'];
}

if (!empty($_GET['data_inicio'])) {
    $where[] = "DATE(data_hora) >= :data_inicio";
    $params[':data_inicio'] = $_GET['data_inicio'];
}

if (!empty($_GET['data_fim'])) {
    $where[] = "DATE(data_hora) <= :data_fim";
    $params[':data_fim'] = $_GET['data_fim'];
}

/* ================================
   QUERY BASE
================================ */

$sqlBase = "
    FROM log_atividades
";

if ($where) {
    $sqlBase .= " WHERE " . implode(" AND ", $where);
}

/* ================================
   PAGINAÇÃO
================================ */

$porPagina = 20;
$paginaAtual = isset($_GET['pagina']) ? (int)$_GET['pagina'] : 1;
if ($paginaAtual < 1) $paginaAtual = 1;

$offset = ($paginaAtual - 1) * $porPagina;

/* ================================
   TOTAL REGISTROS (COM FILTRO)
================================ */

$countSql = "SELECT COUNT(*) " . $sqlBase;
$stmtCount = $pdo->prepare($countSql);
$stmtCount->execute($params);
$total = $stmtCount->fetchColumn();
$totalPaginas = ceil($total / $porPagina);

/* ================================
   BUSCAR REGISTROS
================================ */

$sql = "
    SELECT usuario_nome, acao, modulo, descricao, data_hora
    " . $sqlBase . "
    ORDER BY data_hora DESC
    LIMIT $porPagina OFFSET $offset
";

$stmt = $pdo->prepare($sql);
$stmt->execute($params);
$registros = $stmt->fetchAll(PDO::FETCH_ASSOC);

/* ================================
   BUSCAR USUÁRIOS E MÓDULOS
================================ */

$usuarios = $pdo->query("SELECT DISTINCT usuario_nome FROM log_atividades ORDER BY usuario_nome")->fetchAll(PDO::FETCH_ASSOC);
$modulos = $pdo->query("SELECT DISTINCT modulo FROM log_atividades ORDER BY modulo")->fetchAll(PDO::FETCH_ASSOC);

function detectarModulo($texto) {
    $texto = strtolower(
        iconv('UTF-8', 'ASCII//TRANSLIT', $texto)
    );

    if (str_contains($texto, 'manutencoes')) return 'manutencoes';
    if (str_contains($texto, 'inspecao')) return 'inspecao';
    if (str_contains($texto, 'status')) return 'status';
    if (str_contains($texto, 'legionella')) return 'legionella';
    if (str_contains($texto, 'gas')) return 'gas';
    if (str_contains($texto, 'filtros')) return 'filtros';
    if (str_contains($texto, 'sensores')) return 'sensores';
    if (str_contains($texto, 'alarmes')) return 'alarmes';
    if (str_contains($texto, 'elevadores')) return 'elevadores';
    if (str_contains($texto, 'pragas')) return 'pragas';
    if (str_contains($texto, 'extintor')) return 'extintores';
    if (str_contains($texto, 'galeria')) return 'galeria';
    if (str_contains($texto, 'config')) return 'config';

    return 'outros';
}


?>

<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="GatMan - Diário de bordo">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css">
    <link rel="stylesheet" href="css/main.css">  
    <link rel="stylesheet" href="css/config.css">
    <link rel="icon" type="image/gif" href="favicon.gif">
    <title>GatMan - Diário de bordo</title>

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
        <section id="diario-bordo">

        <div id="divisorH2">
          <h2>📘 Diário de Bordo</h2>
        </div>

        <!-- ============================
             FILTROS
        ================================ -->

        <form method="GET" class="filtros-diario">

        <select name="usuario">
          <option value="">Todos usuários</option>
          <?php foreach ($usuarios as $u): ?>
            <option value="<?= htmlspecialchars($u['usuario_nome']) ?>"
              <?= ($_GET['usuario'] ?? '') == $u['usuario_nome'] ? 'selected' : '' ?>>
              <?= htmlspecialchars($u['usuario_nome']) ?>
            </option>
          <?php endforeach; ?>
        </select>

        <select name="modulo">
          <option value="">Todos módulos</option>
          <?php foreach ($modulos as $m): ?>
            <option value="<?= htmlspecialchars($m['modulo']) ?>"
              <?= ($_GET['modulo'] ?? '') == $m['modulo'] ? 'selected' : '' ?>>
              <?= htmlspecialchars($m['modulo']) ?>
            </option>
          <?php endforeach; ?>
        </select>

        <input type="date" name="data_inicio" value="<?= $_GET['data_inicio'] ?? '' ?>">
        <input type="date" name="data_fim" value="<?= $_GET['data_fim'] ?? '' ?>">

        <div class="botoes-filtro">
            <button type="submit" class="btn-filtrar">Filtrar</button>
            <a href="diario.php" class="btn-limpar">Limpar</a>
        </div>

        </form>

        <!-- ============================
             TIMELINE
        ================================ -->

        <div class="timeline">

        <?php
        $dataAtual = null;

        foreach ($registros as $r):

            $dataRegistro = date('Y-m-d', strtotime($r['data_hora']));
			$hora = date('H:i', strtotime($r['data_hora'] . ' +8 hours'));

            if ($dataAtual !== $dataRegistro):
                $dataAtual = $dataRegistro;
        ?>
            <div class="data-grupo">
                📅 <?= date('d/m/Y', strtotime($dataRegistro)); ?>
            </div>
        <?php endif; 

            /* Cor por ação */
            $classeAcao = 'acao-default';
            if (stripos($r['acao'], 'DELETE') !== false) $classeAcao = 'acao-delete';
            elseif (stripos($r['acao'], 'UPDATE') !== false) $classeAcao = 'acao-update';
            elseif (stripos($r['acao'], 'INSERT') !== false || stripos($r['acao'], 'CREATE') !== false) $classeAcao = 'acao-create';
            elseif (stripos($r['acao'], 'LOGIN') !== false) $classeAcao = 'acao-login';

        ?>
        <?php
        $moduloBase = detectarModulo($r['modulo']);
        $classeModulo = "modulo-" . $moduloBase;
        ?>
            <div class="linha-evento">
                <span class="bolinha <?= $classeAcao ?>"></span>
                <span class="hora"><?= $hora ?></span>
                <span class="texto">
                <span class="badge-modulo <?= $classeModulo ?>">
                    <?= htmlspecialchars($r['modulo']) ?>
                </span>
                    <?= htmlspecialchars($r['usuario_nome']) ?>
                    <?= htmlspecialchars($r['descricao']) ?>
                </span>
            </div>

        <?php endforeach; ?>

        <?php if (empty($registros)): ?>
            <p style="margin-top:20px;">Nenhum registro encontrado.</p>
        <?php endif; ?>

        </div>

        <!-- ============================
             PAGINAÇÃO
        ================================ -->

        <?php if ($totalPaginas > 1): ?>
        <div class="paginacao">
        <?php for ($i = 1; $i <= $totalPaginas; $i++): ?>
            <a href="?<?= http_build_query(array_merge($_GET, ['pagina' => $i])) ?>"
               class="<?= $i == $paginaAtual ? 'ativa' : '' ?>">
               <?= $i ?>
            </a>
        <?php endfor; ?>
        </div>
        <?php endif; ?>

        </section>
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
    <script src="js/config.js" defer></script>
	<!--Comentar linha abaixo 
    <script src="https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit"></script>-->
    <!--<script src="js/config.js"></script>-->
    <script>ativarOtimizacaoDeImagens({maxDim: 800, quality: 0.7, forceJpeg: true, onlyIfBiggerThanKB: 150});</script>    
 
 
</body>
</html>