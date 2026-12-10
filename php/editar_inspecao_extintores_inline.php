<?php
header('Content-Type: application/json; charset=utf-8');
require_once __DIR__ . '/conexao.php';
require_once __DIR__ . '/log.php';
session_start();
try {
    if (($_SESSION['nivel_acesso'] ?? '') !== 'admin') { http_response_code(403); throw new RuntimeException('Apenas administradores podem editar inspeções.'); }
    $entrada = json_decode(file_get_contents('php://input'), true);
    $colunas = ['data' => 'data', 'feito_por' => 'feito_por', 'mudancas' => 'mudancas', 'observacao' => 'observacao'];
    $alteracoes = $entrada['alteracoes'] ?? [];
    if (!is_array($alteracoes) || !$alteracoes) throw new RuntimeException('Nenhuma alteração recebida.');
    $pdo->beginTransaction();
    foreach ($alteracoes as $item) {
        $id = filter_var($item['id'] ?? null, FILTER_VALIDATE_INT);
        $coluna = $item['coluna'] ?? '';
        $valor = $item['valor'] ?? '';
        if (!$id || !isset($colunas[$coluna]) || is_array($valor) || is_object($valor)) throw new RuntimeException('Alteração inválida.');
        if ($coluna === 'mudancas') $valor = ['Sim' => 'sim', 'Não' => 'nao'][$valor] ?? $valor;
        $stmt = $pdo->prepare('UPDATE inspecao_extintores SET `' . $colunas[$coluna] . '` = ? WHERE id = ?');
        $stmt->execute([(string)$valor, $id]);
    }
    $pdo->commit();
    registrarLog($pdo, $_SESSION['usuario_id'] ?? 0, $_SESSION['usuario_nome'] ?? 'Desconhecido', 'UPDATE', 'Inspeções - Extintores', 'editou o histórico de inspeções de extintores.');
    echo json_encode(['success' => true, 'message' => 'Alterações salvas.'], JSON_UNESCAPED_UNICODE);
} catch (Throwable $erro) {
    if ($pdo->inTransaction()) $pdo->rollBack();
    if (http_response_code() < 400) http_response_code(400);
    echo json_encode(['success' => false, 'message' => $erro->getMessage()], JSON_UNESCAPED_UNICODE);
}
