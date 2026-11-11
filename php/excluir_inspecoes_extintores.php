<?php
header('Content-Type: application/json; charset=utf-8');
require_once __DIR__ . '/conexao.php';
require_once __DIR__ . '/log.php';
session_start();
try {
    if (($_SESSION['nivel_acesso'] ?? '') !== 'admin') { http_response_code(403); throw new RuntimeException('Apenas administradores podem excluir inspeções.'); }
    $entrada = json_decode(file_get_contents('php://input'), true);
    $ids = array_values(array_unique(array_filter(array_map('intval', $entrada['ids'] ?? []), static fn($id) => $id > 0)));
    if (!$ids) throw new RuntimeException('Nenhuma inspeção foi selecionada.');
    $marks = implode(',', array_fill(0, count($ids), '?'));
    $stmt = $pdo->prepare("DELETE FROM inspecao_extintores WHERE id IN ($marks)");
    $stmt->execute($ids);
    $quantidade = $stmt->rowCount();
    registrarLog($pdo, $_SESSION['usuario_id'] ?? 0, $_SESSION['usuario_nome'] ?? 'Desconhecido', 'DELETE', 'Inspeções - Extintores', "excluiu $quantidade inspeção(ões) de extintores.");
    echo json_encode(['success' => true, 'deleted' => $quantidade, 'message' => 'Inspeções excluídas.'], JSON_UNESCAPED_UNICODE);
} catch (Throwable $erro) {
    if (http_response_code() < 400) http_response_code(400);
    echo json_encode(['success' => false, 'message' => $erro->getMessage()], JSON_UNESCAPED_UNICODE);
}
