<?php
header('Content-Type: application/json; charset=utf-8');
require_once __DIR__ . '/conexao.php';
require_once __DIR__ . '/garantir_tabela_manutencoes_extintores.php';
try {
    garantirTabelaManutencoesExtintores($pdo);
    $stmt = $pdo->query('SELECT id, data, local, manutencao, tecnico, usuario, obs, imagem FROM manutencoes_extintores ORDER BY data DESC, id DESC');
    echo json_encode(['success' => true, 'dados' => $stmt->fetchAll(PDO::FETCH_ASSOC)], JSON_UNESCAPED_UNICODE);
} catch (Throwable $erro) {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Erro ao carregar o histórico de manutenções dos extintores.'], JSON_UNESCAPED_UNICODE);
}
