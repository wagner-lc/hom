<?php
require_once __DIR__ . '/verifica_login.php';
require_once __DIR__ . '/conexao.php';

header('Content-Type: application/json; charset=utf-8');

try {
    // Registros de log não possuem exclusão automática; a tela pode exportar o histórico completo.
    $limite = filter_input(INPUT_GET, 'limite', FILTER_VALIDATE_INT, ['options' => ['min_range' => 1, 'max_range' => 100]]);
    $sql = 'SELECT id, usuario_nome, acao, modulo, descricao, data_hora
            FROM log_atividades
            ORDER BY data_hora DESC, id DESC';
    if ($limite !== false && $limite !== null) $sql .= ' LIMIT ' . (int) $limite;
    $stmt = $pdo->query($sql);
    echo json_encode(['sucesso' => true, 'dados' => $stmt->fetchAll(PDO::FETCH_ASSOC)], JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
} catch (Throwable $erro) {
    error_log('GatMan: erro ao carregar Diário de bordo: ' . $erro->getMessage());
    http_response_code(500);
    echo json_encode(['sucesso' => false, 'erro' => 'Não foi possível carregar o Diário de bordo.'], JSON_UNESCAPED_UNICODE);
}
