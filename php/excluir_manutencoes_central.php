<?php
header('Content-Type: application/json; charset=utf-8');
require_once __DIR__ . '/conexao.php';
require_once __DIR__ . '/log.php';
require_once __DIR__ . '/garantir_tabela_manutencoes_central.php';
session_start();
try {
    if (($_SESSION['nivel_acesso'] ?? '') !== 'admin') { http_response_code(403); throw new RuntimeException('Apenas administradores podem excluir manutenções.'); }
    garantirTabelaManutencoesCentral($pdo);
    $entrada = json_decode(file_get_contents('php://input'), true);
    $ids = array_values(array_unique(array_filter(array_map('intval', $entrada['ids'] ?? []), static fn($id) => $id > 0)));
    if (!$ids) throw new RuntimeException('Nenhuma manutenção foi selecionada.');
    $placeholders = implode(',', array_fill(0, count($ids), '?'));
    $pdo->beginTransaction();
    $buscar = $pdo->prepare("SELECT id, manutencao, imagem FROM manutencoes_central WHERE id IN ($placeholders)");
    $buscar->execute($ids);
    $registros = $buscar->fetchAll(PDO::FETCH_ASSOC);
    $del = $pdo->prepare("DELETE FROM manutencoes_central WHERE id IN ($placeholders)");
    $del->execute($ids);
    foreach ($registros as $registro) {
        $arquivo = dirname(__DIR__) . '/' . ltrim((string)($registro['imagem'] ?? ''), '/');
        if ($registro['imagem'] && str_starts_with(realpath(dirname($arquivo)) ?: '', realpath(dirname(__DIR__) . '/imagens') ?: '\0') && is_file($arquivo)) @unlink($arquivo);
        registrarLog($pdo, $_SESSION['usuario_id'] ?? 0, $_SESSION['usuario_nome'] ?? 'Desconhecido', 'DELETE', 'Manutenções - Central de incêndio', 'excluiu uma manutenção da Central.');
    }
    $quantidade = $del->rowCount();
    $pdo->commit();
    echo json_encode(['success' => true, 'deleted' => $quantidade, 'message' => 'Manutenções excluídas.'], JSON_UNESCAPED_UNICODE);
} catch (Throwable $erro) {
    if ($pdo->inTransaction()) $pdo->rollBack();
    if (http_response_code() < 400) http_response_code(400);
    echo json_encode(['success' => false, 'message' => $erro->getMessage()], JSON_UNESCAPED_UNICODE);
}
