<?php
header('Content-Type: application/json; charset=utf-8');
require_once __DIR__ . '/conexao.php';
require_once __DIR__ . '/garantir_colunas_fast.php';
session_start();

if (empty($_SESSION['usuario_id'])) {
    http_response_code(401);
    echo json_encode(['sucesso' => false, 'success' => false, 'erro' => 'Sessão expirada.']);
    exit;
}

try {
    garantirColunasFast($pdo);
    $stmt = $pdo->query('SELECT id, COALESCE(data_recado, DATE(data_criacao)) AS data, local, recado, checkout, lembrete, lembrete_proximo, lembrete_silenciado, lembrete_ultima_interacao, lembrete_ultima_acao FROM fast_recados ORDER BY COALESCE(data_recado, DATE(data_criacao)) DESC, id DESC');
    echo json_encode(['sucesso' => true, 'success' => true, 'dados' => $stmt->fetchAll(PDO::FETCH_ASSOC)], JSON_UNESCAPED_UNICODE);
} catch (Throwable $erro) {
    http_response_code(500);
    echo json_encode(['sucesso' => false, 'success' => false, 'erro' => 'Não foi possível carregar os recados.'], JSON_UNESCAPED_UNICODE);
}
