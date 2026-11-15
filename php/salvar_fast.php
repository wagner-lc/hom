<?php
header('Content-Type: application/json; charset=utf-8');
require_once __DIR__ . '/conexao.php';
require_once __DIR__ . '/garantir_colunas_fast.php';
session_start();
date_default_timezone_set('Europe/Lisbon');

if (empty($_SESSION['usuario_id'])) {
    http_response_code(401);
    echo json_encode(['sucesso' => false, 'success' => false, 'erro' => 'Sessão expirada.']);
    exit;
}

function dataFastOuNula(string $valor, bool $comHora = false): ?string
{
    $valor = trim($valor);
    if ($valor === '') return null;
    $valor = str_replace('T', ' ', $valor);
    if (!$comHora) {
        if (!preg_match('/^\d{4}-\d{2}-\d{2}$/', $valor)) throw new InvalidArgumentException('Data inválida.');
        [$ano, $mes, $dia] = array_map('intval', explode('-', $valor));
        if (!checkdate($mes, $dia, $ano)) throw new InvalidArgumentException('Data inválida.');
        return $valor;
    }
    if (strlen($valor) === 16) $valor .= ':00';
    if (!preg_match('/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/', $valor)) throw new InvalidArgumentException('Horário do lembrete inválido.');
    return $valor;
}

try {
    garantirColunasFast($pdo);
    $data = dataFastOuNula((string)($_POST['data'] ?? '')) ?? date('Y-m-d');
    $local = trim((string)($_POST['local'] ?? $_POST['localFast'] ?? ''));
    $recado = trim((string)($_POST['recado'] ?? $_POST['recadoFast'] ?? ''));
    $checkout = dataFastOuNula((string)($_POST['checkout'] ?? ''));
    $lembrete = dataFastOuNula((string)($_POST['lembrete'] ?? ''), true);

    if ($local === '' || $recado === '') throw new InvalidArgumentException('Informe o local e o recado.');

    $stmt = $pdo->prepare('INSERT INTO fast_recados (data_recado, local, recado, checkout, lembrete) VALUES (:data, :local, :recado, :checkout, :lembrete)');
    $stmt->execute([':data' => $data, ':local' => $local, ':recado' => $recado, ':checkout' => $checkout, ':lembrete' => $lembrete]);
    echo json_encode(['sucesso' => true, 'success' => true, 'id' => (int)$pdo->lastInsertId()], JSON_UNESCAPED_UNICODE);
} catch (InvalidArgumentException $erro) {
    http_response_code(400);
    echo json_encode(['sucesso' => false, 'success' => false, 'erro' => $erro->getMessage()], JSON_UNESCAPED_UNICODE);
} catch (Throwable $erro) {
    http_response_code(500);
    echo json_encode(['sucesso' => false, 'success' => false, 'erro' => 'Não foi possível salvar o recado.'], JSON_UNESCAPED_UNICODE);
}
