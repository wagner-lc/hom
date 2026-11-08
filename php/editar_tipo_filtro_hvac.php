<?php
header('Content-Type: application/json; charset=utf-8');
session_start();

if (empty($_SESSION['usuario_id'])) {
    http_response_code(401);
    echo json_encode(['success' => false, 'message' => 'Sessão expirada.']);
    exit;
}

if (($_SESSION['nivel_acesso'] ?? '') !== 'admin') {
    http_response_code(403);
    echo json_encode(['success' => false, 'message' => 'Apenas administradores podem editar os tipos de filtro.']);
    exit;
}

require_once __DIR__ . '/conexao.php';
require_once __DIR__ . '/log.php';

try {
    $entrada = json_decode(file_get_contents('php://input'), true);
    $local = trim((string) ($entrada['local'] ?? ''));
    $tipo = trim((string) ($entrada['tipo'] ?? ''));

    $tamanhoLocal = function_exists('mb_strlen') ? mb_strlen($local, 'UTF-8') : strlen($local);
    $tamanhoTipo = function_exists('mb_strlen') ? mb_strlen($tipo, 'UTF-8') : strlen($tipo);
    if ($local === '' || $tamanhoLocal > 150 || $tamanhoTipo > 150) {
        throw new InvalidArgumentException('Local ou tipo de filtro inválido.');
    }

    $stmt = $pdo->prepare('UPDATE filtros_hvac_tipos SET tipo = ?, atualizado_por = ? WHERE local = ?');
    $stmt->execute([$tipo, $_SESSION['usuario_nome'] ?? 'Desconhecido', $local]);

    if ($stmt->rowCount() === 0) {
        $verificar = $pdo->prepare('SELECT 1 FROM filtros_hvac_tipos WHERE local = ?');
        $verificar->execute([$local]);
        if (!$verificar->fetchColumn()) {
            throw new RuntimeException('Local não encontrado na tabela de tipos de filtro.');
        }
    } else {
        registrarLog(
            $pdo,
            $_SESSION['usuario_id'],
            $_SESSION['usuario_nome'] ?? 'Desconhecido',
            'UPDATE',
            'Apontamentos - Tipos de filtros HVAC',
            "alterou o tipo de filtro do local $local."
        );
    }

    echo json_encode(['success' => true, 'message' => 'Tipo de filtro atualizado.'], JSON_UNESCAPED_UNICODE);
} catch (Throwable $erro) {
    error_log('Erro ao editar tipo de filtro HVAC: ' . $erro->getMessage());
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => $erro->getMessage()], JSON_UNESCAPED_UNICODE);
}
