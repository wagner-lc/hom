<?php
header('Content-Type: application/json; charset=utf-8');
session_start();

if (empty($_SESSION['usuario_id'])) {
    http_response_code(401);
    echo json_encode(['success' => false, 'message' => 'Sessão expirada.']);
    exit;
}

require_once __DIR__ . '/conexao.php';

try {
    $pdo->exec("
        CREATE TABLE IF NOT EXISTS filtros_hvac_tipos (
            local VARCHAR(150) NOT NULL PRIMARY KEY,
            tipo VARCHAR(150) NOT NULL DEFAULT '',
            atualizado_por VARCHAR(150) DEFAULT NULL,
            atualizado_em TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
    ");

    $entrada = json_decode(file_get_contents('php://input'), true) ?: [];
    $padrao = $entrada['padrao'] ?? [];
    if (is_array($padrao)) {
        $stmt = $pdo->prepare('INSERT IGNORE INTO filtros_hvac_tipos (local, tipo) VALUES (?, ?)');
        foreach ($padrao as $item) {
            if (!is_array($item)) {
                continue;
            }
            $local = trim((string) ($item['local'] ?? ''));
            $tipo = trim((string) ($item['tipo'] ?? ''));
            $tamanhoLocal = function_exists('mb_strlen') ? mb_strlen($local, 'UTF-8') : strlen($local);
            $tamanhoTipo = function_exists('mb_strlen') ? mb_strlen($tipo, 'UTF-8') : strlen($tipo);
            if ($local === '' || $tamanhoLocal > 150 || $tamanhoTipo > 150) {
                continue;
            }
            $stmt->execute([$local, $tipo]);
        }
    }

    $dados = $pdo->query('SELECT local, tipo FROM filtros_hvac_tipos ORDER BY local')->fetchAll(PDO::FETCH_ASSOC);
    echo json_encode(['success' => true, 'dados' => $dados], JSON_UNESCAPED_UNICODE);
} catch (Throwable $erro) {
    error_log('Erro ao carregar tipos de filtro HVAC: ' . $erro->getMessage());
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Não foi possível carregar os tipos de filtro.']);
}
