<?php
header('Content-Type: application/json; charset=utf-8');
require_once __DIR__ . '/verifica_login.php';
require_once __DIR__ . '/conexao.php';
require_once __DIR__ . '/log.php';
require_once __DIR__ . '/garantir_tabela_protecao_emergencia.php';
try {
    if (($_SESSION['nivel_acesso'] ?? '') !== 'admin') { http_response_code(403); throw new RuntimeException('Apenas administradores podem cadastrar registros.'); }
    garantirTabelaProtecaoEmergencia($pdo);
    $entrada = json_decode(file_get_contents('php://input'), true) ?? [];
    $tipo = $entrada['tipo_registro'] ?? '';
    $codigo = trim($entrada['equipamento_codigo'] ?? '');
    $edificio = trim($entrada['edificio'] ?? '');
    $andar = trim($entrada['andar'] ?? '');
    $setor = trim($entrada['setor'] ?? '');
    $item = trim($entrada['item'] ?? '');
    $data = $entrada['data'] ?? date('Y-m-d');
    if (!in_array($tipo, ['inspecao', 'manutencao'], true) || !$codigo || !$edificio || !$andar || !$item) throw new RuntimeException('Selecione um equipamento válido.');
    if (!preg_match('/^\d{4}-\d{2}-\d{2}$/', $data)) throw new RuntimeException('Informe uma data válida.');
    $status = $tipo === 'inspecao' ? ($entrada['status'] ?? '') : null;
    if ($tipo === 'inspecao' && !in_array($status, ['bom', 'ruim', 'atencao'], true)) throw new RuntimeException('Selecione o estado do equipamento.');
    $stmt = $pdo->prepare('INSERT INTO seguranca_protecao_registros (tipo_registro, data, equipamento_codigo, edificio, andar, setor, item, status, modelo, observacoes, manutencao, tecnico, usuario) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)');
    $stmt->execute([$tipo, $data, $codigo, $edificio, $andar, $setor, $item, $status, trim($entrada['modelo'] ?? ''), trim($entrada['observacoes'] ?? ''), trim($entrada['manutencao'] ?? ''), trim($entrada['tecnico'] ?? ''), $_SESSION['usuario_nome'] ?? 'Desconhecido']);
    registrarLog($pdo, $_SESSION['usuario_id'] ?? 0, $_SESSION['usuario_nome'] ?? 'Desconhecido', 'CREATE', 'Proteção e emergência', ($tipo === 'inspecao' ? 'registrou uma inspeção de ' : 'registrou uma manutenção de ') . $item . '.');
    echo json_encode(['success' => true, 'message' => 'Registro salvo.'], JSON_UNESCAPED_UNICODE);
} catch (Throwable $erro) {
    if (http_response_code() < 400) http_response_code(400);
    echo json_encode(['success' => false, 'message' => $erro->getMessage()], JSON_UNESCAPED_UNICODE);
}
