<?php
header('Content-Type: application/json; charset=utf-8');
session_start();

if (!isset($_SESSION['usuario_id']) || ($_SESSION['nivel_acesso'] ?? '') !== 'admin') {
    http_response_code(403);
    echo json_encode(['success' => false, 'message' => 'Apenas administradores podem excluir inspeções.']);
    exit;
}

require_once __DIR__ . '/conexao.php';
require_once __DIR__ . '/log.php';

try {
    $payload = json_decode(file_get_contents('php://input'), true);
    $ids = $payload['ids'] ?? [];
    if (!is_array($ids)) $ids = [$ids];
    $ids = array_values(array_unique(array_filter(array_map('intval', $ids), static fn($id) => $id > 0)));

    if (!$ids) {
        http_response_code(400);
        echo json_encode(['success' => false, 'message' => 'Selecione ao menos uma inspeção válida.']);
        exit;
    }

    $placeholders = implode(',', array_fill(0, count($ids), '?'));
    $pdo->beginTransaction();
    $stmt = $pdo->prepare("DELETE FROM inspecoes WHERE id IN ($placeholders)");
    $stmt->execute($ids);
    $excluidos = $stmt->rowCount();

    if ($excluidos === 0) {
        $pdo->rollBack();
        http_response_code(404);
        echo json_encode(['success' => false, 'message' => 'Nenhuma das inspeções selecionadas foi encontrada.']);
        exit;
    }

    registrarLog(
        $pdo,
        $_SESSION['usuario_id'],
        $_SESSION['usuario_nome'] ?? 'Desconhecido',
        'DELETE',
        'Inspeções',
        "excluiu $excluidos inspeção(ões) de quartos."
    );
    $pdo->commit();

    echo json_encode([
        'success' => true,
        'message' => $excluidos === 1 ? 'Inspeção excluída com sucesso.' : "$excluidos inspeções excluídas com sucesso.",
        'excluidos' => $excluidos
    ]);
} catch (Throwable $e) {
    if (isset($pdo) && $pdo->inTransaction()) $pdo->rollBack();
    error_log('Erro ao excluir inspeções: ' . $e->getMessage());
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Não foi possível excluir as inspeções.']);
}
