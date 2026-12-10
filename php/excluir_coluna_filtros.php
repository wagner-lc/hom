<?php
header('Content-Type: application/json; charset=utf-8');
require_once __DIR__ . '/conexao.php';
require_once __DIR__ . '/log.php';
session_start();

try {
    if (($_SESSION['nivel_acesso'] ?? '') !== 'admin') {
        http_response_code(403);
        throw new RuntimeException('Apenas administradores podem excluir ciclos.');
    }
    if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
        http_response_code(405);
        throw new RuntimeException('Método não permitido.');
    }
    $input = json_decode(file_get_contents('php://input'), true);
    $ids = array_values(array_unique(array_filter(array_map('intval', $input['ids'] ?? []), static fn($id) => $id > 0)));
    if (!$ids) throw new RuntimeException('Nenhum registro válido foi informado.');

    $pdo->beginTransaction();
    $placeholders = implode(',', array_fill(0, count($ids), '?'));
    $stmt = $pdo->prepare("DELETE FROM inspecao_filtros WHERE id IN ($placeholders)");
    $stmt->execute($ids);
    $apagados = $stmt->rowCount();
    if (!$apagados) throw new RuntimeException('Os registros selecionados já não existem.');
    registrarLog($pdo, $_SESSION['usuario_id'] ?? 0, $_SESSION['usuario_nome'] ?? 'Desconhecido', 'DELETE', 'Filtros HVAC', "excluiu {$apagados} registros de um ciclo de filtros.");
    $pdo->commit();
    echo json_encode(['success' => true, 'deleted' => $apagados], JSON_UNESCAPED_UNICODE);
} catch (Throwable $erro) {
    if ($pdo->inTransaction()) $pdo->rollBack();
    if (http_response_code() < 400) http_response_code(400);
    echo json_encode(['success' => false, 'message' => $erro->getMessage()], JSON_UNESCAPED_UNICODE);
}
