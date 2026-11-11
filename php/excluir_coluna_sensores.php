<?php
header('Content-Type: application/json; charset=utf-8');
require_once __DIR__ . '/conexao.php';
require_once __DIR__ . '/log.php';
session_start();

try {
    if (($_SESSION['nivel_acesso'] ?? '') !== 'admin') {
        http_response_code(403);
        throw new RuntimeException('Apenas administradores podem excluir meses.');
    }
    if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
        http_response_code(405);
        throw new RuntimeException('Método não permitido.');
    }
    $input = json_decode(file_get_contents('php://input'), true);
    $mes = $input['mes'] ?? '';
    if (!is_string($mes) || !preg_match('/^\d{4}-(0[1-9]|1[0-2])$/', $mes)) {
        throw new RuntimeException('Mês inválido.');
    }
    $inicio = $mes . '-01';
    $fim = (new DateTimeImmutable($inicio))->modify('+1 month')->format('Y-m-d');

    $pdo->beginTransaction();
    $stmt = $pdo->prepare('DELETE FROM inspecao_sensores WHERE data >= :inicio AND data < :fim');
    $stmt->execute([':inicio' => $inicio, ':fim' => $fim]);
    $apagados = $stmt->rowCount();
    if (!$apagados) throw new RuntimeException('Não existem registros nesse mês.');
    registrarLog($pdo, $_SESSION['usuario_id'] ?? 0, $_SESSION['usuario_nome'] ?? 'Desconhecido', 'DELETE', 'Inspeções de sensores', "excluiu {$apagados} registros de {$mes}.");
    $pdo->commit();
    echo json_encode(['success' => true, 'deleted' => $apagados], JSON_UNESCAPED_UNICODE);
} catch (Throwable $erro) {
    if ($pdo->inTransaction()) $pdo->rollBack();
    if (http_response_code() < 400) http_response_code(400);
    echo json_encode(['success' => false, 'message' => $erro->getMessage()], JSON_UNESCAPED_UNICODE);
}
