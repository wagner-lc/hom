<?php
header('Content-Type: application/json; charset=utf-8');
require_once __DIR__ . '/conexao.php';
require_once __DIR__ . '/log.php';
session_start();

try {
    if (($_SESSION['nivel_acesso'] ?? '') !== 'admin') {
        http_response_code(403);
        throw new RuntimeException('Apenas administradores podem excluir registros da Central.');
    }
    $entrada = json_decode(file_get_contents('php://input'), true);
    $ids = array_values(array_unique(array_filter(array_map('intval', $entrada['ids'] ?? []), static fn($id) => $id > 0)));
    if (!$ids) throw new RuntimeException('Nenhum registro foi selecionado.');

    $placeholders = implode(',', array_fill(0, count($ids), '?'));
    $pdo->beginTransaction();
    $stmt = $pdo->prepare("DELETE FROM alarmes WHERE id IN ($placeholders)");
    $stmt->execute($ids);
    $quantidade = $stmt->rowCount();
    registrarLog($pdo, $_SESSION['usuario_id'] ?? 0, $_SESSION['usuario_nome'] ?? 'Desconhecido', 'DELETE', 'Central de incêndio', "excluiu $quantidade registro(s) da Central.");
    $pdo->commit();
    echo json_encode(['success' => true, 'deleted' => $quantidade, 'message' => 'Registros excluídos.'], JSON_UNESCAPED_UNICODE);
} catch (Throwable $erro) {
    if ($pdo->inTransaction()) $pdo->rollBack();
    if (http_response_code() < 400) http_response_code(400);
    echo json_encode(['success' => false, 'message' => $erro->getMessage()], JSON_UNESCAPED_UNICODE);
}
