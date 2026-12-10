<?php
require 'conexao.php';
header('Content-Type: application/json; charset=utf-8');

try {
    $stmt = $pdo->query("SELECT COALESCE(NULLIF(TRIM(status), ''), 'n/a') AS status, COUNT(*) AS quantidade FROM quartos_itens GROUP BY COALESCE(NULLIF(TRIM(status), ''), 'n/a')");
    echo json_encode(['success' => true, 'dados' => $stmt->fetchAll(PDO::FETCH_ASSOC)], JSON_UNESCAPED_UNICODE);
} catch (Throwable $erro) {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Não foi possível consultar os status dos quartos.'], JSON_UNESCAPED_UNICODE);
}
