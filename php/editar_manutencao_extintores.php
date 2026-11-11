<?php
header('Content-Type: application/json; charset=utf-8');
require_once __DIR__ . '/conexao.php';
require_once __DIR__ . '/log.php';
require_once __DIR__ . '/garantir_tabela_manutencoes_extintores.php';
session_start();
try {
    if (($_SESSION['nivel_acesso'] ?? '') !== 'admin') { http_response_code(403); throw new RuntimeException('Apenas administradores podem editar manutenções.'); }
    garantirTabelaManutencoesExtintores($pdo);
    $entrada = json_decode(file_get_contents('php://input'), true);
    $colunas = ['data' => 'data', 'local' => 'local', 'manutencao' => 'manutencao', 'tecnico' => 'tecnico', 'obs' => 'obs'];
    $pdo->beginTransaction();
    foreach (($entrada['alteracoes'] ?? []) as $item) {
        $id = filter_var($item['id'] ?? null, FILTER_VALIDATE_INT);
        $coluna = $item['coluna'] ?? '';
        if (!$id || !isset($colunas[$coluna]) || is_array($item['valor'] ?? null)) throw new RuntimeException('Alteração inválida.');
        $stmt = $pdo->prepare('UPDATE manutencoes_extintores SET `' . $colunas[$coluna] . '` = ? WHERE id = ?');
        $stmt->execute([(string)($item['valor'] ?? ''), $id]);
    }
    $pdo->commit();
    registrarLog($pdo, $_SESSION['usuario_id'] ?? 0, $_SESSION['usuario_nome'] ?? 'Desconhecido', 'UPDATE', 'Manutenções - Extintores', 'editou a tabela de manutenções de extintores.');
    echo json_encode(['success' => true, 'message' => 'Alterações salvas.'], JSON_UNESCAPED_UNICODE);
} catch (Throwable $erro) {
    if ($pdo->inTransaction()) $pdo->rollBack();
    if (http_response_code() < 400) http_response_code(400);
    echo json_encode(['success' => false, 'message' => $erro->getMessage()], JSON_UNESCAPED_UNICODE);
}
