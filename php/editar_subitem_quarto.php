<?php
if (session_status() !== PHP_SESSION_ACTIVE) session_start();
header('Content-Type: application/json; charset=utf-8');
require __DIR__ . '/conexao.php';
require_once __DIR__ . '/garantir_usuario_quartos.php';

function responderEdicaoSubitem(int $status, array $dados): void {
    http_response_code($status);
    echo json_encode($dados, JSON_UNESCAPED_UNICODE);
    exit;
}

if (empty($_SESSION['usuario_id'])) {
    responderEdicaoSubitem(401, ['sucesso' => false, 'mensagem' => 'Sessão expirada. Entre novamente.']);
}
if (($_SESSION['nivel_acesso'] ?? '') !== 'admin' && ($_SESSION['usuario_nome'] ?? '') !== 'Wagner Cardoso') {
    responderEdicaoSubitem(403, ['sucesso' => false, 'mensagem' => 'Você não tem permissão para editar este subitem.']);
}

try {
    garantirColunaUsuarioQuartos($pdo);
    $entrada = json_decode(file_get_contents('php://input'), true) ?: [];
    $id = filter_var($entrada['id'] ?? null, FILTER_VALIDATE_INT);
    $campo = (string)($entrada['campo'] ?? '');
    $valor = trim((string)($entrada['valor'] ?? ''));
    if (!in_array($campo, ['status', 'observacoes', 'pintura', 'quantidade_funcionando'], true)) {
        responderEdicaoSubitem(400, ['sucesso' => false, 'mensagem' => 'Subitem ou campo inválido.']);
    }
    if ($campo === 'status' && !in_array($valor, ['novo', 'bom', 'ruim', 'manutencao', 'n/a'], true)) {
        responderEdicaoSubitem(422, ['sucesso' => false, 'mensagem' => 'Status inválido.']);
    }

    if ($campo === 'pintura' && !in_array($valor, ['', 'sim', 'nao'], true)) {
        responderEdicaoSubitem(422, ['sucesso' => false, 'mensagem' => 'Selecione Sim ou Não para pintura.']);
    }
    if ($campo === 'quantidade_funcionando' && (!ctype_digit($valor) || (int)$valor > 8)) {
        responderEdicaoSubitem(422, ['sucesso' => false, 'mensagem' => 'Informe uma quantidade entre 0 e 8.']);
    }
    if ($id && $campo === 'status') {
        $verificar = $pdo->prepare('SELECT local, item_type, subitem FROM quartos_itens WHERE id = ?');
        $verificar->execute([$id]);
        $subitemAtual = $verificar->fetch(PDO::FETCH_ASSOC);
        $tiposAutomaticos = ['quarto' => ['porta', 'parede', 'janelas', 'teto'], 'casa_banho' => ['porta', 'paredes', 'janela', 'teto']];
        if ($subitemAtual && trim((string)$subitemAtual['subitem']) === 'condicoes' && in_array($subitemAtual['item_type'], $tiposAutomaticos[$subitemAtual['local']] ?? [], true)) {
            responderEdicaoSubitem(422, ['sucesso' => false, 'mensagem' => 'O status das condições gerais é calculado automaticamente.']);
        }
    }
    if (!$id) {
        $identificador = is_array($entrada['identificador'] ?? null) ? $entrada['identificador'] : [];
        $quartoId = filter_var($identificador['quarto_id'] ?? null, FILTER_VALIDATE_INT);
        $local = trim((string)($identificador['local'] ?? ''));
        $itemType = trim((string)($identificador['item_type'] ?? ''));
        $subitem = trim((string)($identificador['subitem'] ?? ''));
        $tiposAutomaticos = ['quarto' => ['porta', 'parede', 'janelas', 'teto'], 'casa_banho' => ['porta', 'paredes', 'janela', 'teto']];
        if (!$quartoId || !in_array($itemType, $tiposAutomaticos[$local] ?? [], true) || $subitem !== 'condicoes' || !in_array($campo, ['pintura', 'observacoes'], true)) {
            responderEdicaoSubitem(400, ['sucesso' => false, 'mensagem' => 'Identificação do subitem invÃ¡lida.']);
        }
        $buscar = $pdo->prepare("SELECT id FROM quartos_itens WHERE quarto_id = ? AND local = ? AND item_type = ? AND COALESCE(NULLIF(TRIM(subitem), ''), '') = ? LIMIT 1");
        $buscar->execute([$quartoId, $local, $itemType, $subitem]);
        $id = (int)($buscar->fetchColumn() ?: 0);
        if (!$id) {
            $pintura = $campo === 'pintura' && $valor !== '' ? $valor : null;
            $observacoes = $campo === 'observacoes' ? $valor : '';
            $inserir = $pdo->prepare("INSERT INTO quartos_itens (quarto_id, local, item_type, subitem, status, pintura, observacoes, data_registro, usuario_nome) VALUES (?, ?, ?, ?, 'N/A', ?, ?, NOW(), ?)");
            $inserir->execute([$quartoId, $local, $itemType, $subitem, $pintura, $observacoes, $_SESSION['usuario_nome'] ?? 'Desconhecido']);
            responderEdicaoSubitem(200, ['sucesso' => true, 'mensagem' => 'Subitem atualizado.']);
        }
    }

    $valorPersistido = $campo === 'quantidade_funcionando' ? (int)$valor : ($campo === 'pintura' && $valor === '' ? null : $valor);
    $stmt = $pdo->prepare("UPDATE quartos_itens SET {$campo} = ?, data_registro = NOW(), usuario_nome = ? WHERE id = ?");
    $stmt->execute([$valorPersistido, $_SESSION['usuario_nome'] ?? 'Desconhecido', $id]);
    if ($stmt->rowCount() === 0) {
        $check = $pdo->prepare('SELECT id FROM quartos_itens WHERE id = ?');
        $check->execute([$id]);
        if (!$check->fetchColumn()) responderEdicaoSubitem(404, ['sucesso' => false, 'mensagem' => 'Subitem não encontrado.']);
    }

    responderEdicaoSubitem(200, ['sucesso' => true, 'mensagem' => 'Subitem atualizado.']);
} catch (Throwable $erro) {
    error_log('Erro ao editar subitem de quarto: ' . $erro->getMessage());
    responderEdicaoSubitem(500, ['sucesso' => false, 'mensagem' => 'Não foi possível atualizar o subitem.']);
}
