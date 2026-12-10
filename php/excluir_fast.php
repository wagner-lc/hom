<?php
header('Content-Type: application/json; charset=utf-8');
require_once __DIR__ . '/conexao.php';
session_start();

if (empty($_SESSION['usuario_id'])) {
    http_response_code(401);
    echo json_encode(['success' => false, 'sucesso' => false, 'message' => 'Sessão expirada.']);
    exit;
}

$payload = json_decode(file_get_contents('php://input'), true);
$ids = $payload['ids'] ?? [];
if (!$ids && isset($_POST['id'])) $ids = [$_POST['id']];
$ids = array_values(array_unique(array_filter(array_map('intval', (array)$ids), static fn($id) => $id > 0)));

if (!$ids) {
    http_response_code(400);
    echo json_encode(['success' => false, 'sucesso' => false, 'message' => 'Selecione ao menos um recado.']);
    exit;
}

try {
    $marcadores = implode(',', array_fill(0, count($ids), '?'));
    $stmt = $pdo->prepare("DELETE FROM fast_recados WHERE id IN ($marcadores)");
    $stmt->execute($ids);
    echo json_encode(['success' => true, 'sucesso' => true, 'message' => 'Recados excluídos com sucesso.']);
} catch (Throwable $erro) {
    http_response_code(500);
    echo json_encode(['success' => false, 'sucesso' => false, 'message' => 'Não foi possível excluir os recados.']);
}
