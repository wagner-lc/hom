<?php
header('Content-Type: application/json; charset=utf-8');
require_once __DIR__ . '/conexao.php';
require_once __DIR__ . '/garantir_colunas_lembrete.php';
require_once __DIR__ . '/garantir_colunas_fast.php';
session_start();

if (empty($_SESSION['usuario_id'])) {
    http_response_code(401);
    echo json_encode(['sucesso' => false, 'erro' => 'Sessão expirada.']);
    exit;
}

try {
    garantirColunasLembrete($pdo);
    garantirColunasFast($pdo);
    $consultaManutencoes = $pdo->query("SELECT id, local, problema, lembrete, lembrete_proximo, lembrete_silenciado, 'manutencao' AS tipo_lembrete FROM manutencoes WHERE status = 'pendente' AND lembrete IS NOT NULL AND COALESCE(lembrete_silenciado, 0) = 0 AND (replay IS NULL OR replay <> 1 OR data <= CURDATE())");
    $consultaRecados = $pdo->query("SELECT id, local, recado, lembrete, lembrete_proximo, lembrete_silenciado, 'recado' AS tipo_lembrete FROM fast_recados WHERE lembrete IS NOT NULL AND COALESCE(lembrete_silenciado, 0) = 0");
    $lembretes = array_merge($consultaManutencoes->fetchAll(PDO::FETCH_ASSOC), $consultaRecados->fetchAll(PDO::FETCH_ASSOC));
    usort($lembretes, static fn($a, $b) => strcmp((string)($a['lembrete_proximo'] ?: $a['lembrete']), (string)($b['lembrete_proximo'] ?: $b['lembrete'])));
    echo json_encode(['sucesso' => true, 'lembretes' => $lembretes], JSON_UNESCAPED_UNICODE);
} catch (Throwable $erro) {
    http_response_code(500);
    echo json_encode(['sucesso' => false, 'erro' => 'Não foi possível carregar os lembretes.']);
}
