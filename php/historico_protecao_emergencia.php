<?php
header('Content-Type: application/json; charset=utf-8');
require_once __DIR__ . '/verifica_login.php';
require_once __DIR__ . '/conexao.php';
require_once __DIR__ . '/garantir_tabela_protecao_emergencia.php';
try {
    garantirTabelaProtecaoEmergencia($pdo);
    $stmt = $pdo->query('SELECT id, tipo_registro, data, equipamento_codigo, edificio, andar, setor, item, status, modelo, observacoes, manutencao, tecnico, usuario, imagem FROM seguranca_protecao_registros ORDER BY data DESC, id DESC');
    echo json_encode(['success' => true, 'dados' => $stmt->fetchAll(PDO::FETCH_ASSOC)], JSON_UNESCAPED_UNICODE);
} catch (Throwable $erro) {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Não foi possível carregar o histórico de proteção e emergência.'], JSON_UNESCAPED_UNICODE);
}
