<?php
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store, no-cache, must-revalidate, max-age=0');
header('Pragma: no-cache');
require_once __DIR__ . '/config_sistema.php';

define('GATMAN_STATUS_CHECK', true);

try {
    require __DIR__ . '/conexao.php';
    $pdo->query('SELECT 1')->fetchColumn();
    echo json_encode(['online' => true, 'versao' => $versaoSistema], JSON_UNESCAPED_UNICODE);
} catch (Throwable $erro) {
    error_log('GatMan: verificação de estado do sistema falhou: ' . $erro->getMessage());
    http_response_code(503);
    echo json_encode(['online' => false, 'versao' => $versaoSistema], JSON_UNESCAPED_UNICODE);
}
