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
    if (!$id || !in_array($campo, ['status', 'observacoes'], true)) {
        responderEdicaoSubitem(400, ['sucesso' => false, 'mensagem' => 'Subitem ou campo inválido.']);
    }
    if ($campo === 'status' && !in_array($valor, ['novo', 'bom', 'ruim', 'manutencao', 'n/a'], true)) {
        responderEdicaoSubitem(422, ['sucesso' => false, 'mensagem' => 'Status inválido.']);
    }

    $stmt = $pdo->prepare("UPDATE quartos_itens SET {$campo} = ?, data_registro = NOW(), usuario_nome = ? WHERE id = ?");
    $stmt->execute([$valor, $_SESSION['usuario_nome'] ?? 'Desconhecido', $id]);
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
