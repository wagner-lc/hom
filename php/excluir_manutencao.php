<?php
header('Content-Type: application/json; charset=utf-8');
session_start();

if (!isset($_SESSION['usuario_id']) || ($_SESSION['nivel_acesso'] ?? '') !== 'admin') {
    http_response_code(403);
    echo json_encode(['success' => false, 'sucesso' => false, 'message' => 'Apenas administradores podem excluir manutenções.']);
    exit;
}

require_once __DIR__ . '/conexao.php';
require_once __DIR__ . '/log.php';

try {
    $dados = json_decode(file_get_contents('php://input'), true) ?? [];
    $idsRecebidos = $dados['ids'] ?? [$dados['id'] ?? null];
    if (!is_array($idsRecebidos)) $idsRecebidos = [$idsRecebidos];
    $ids = array_values(array_unique(array_filter(array_map('intval', $idsRecebidos), static fn($id) => $id > 0)));

    if (!$ids) {
        http_response_code(400);
        echo json_encode(['success' => false, 'sucesso' => false, 'message' => 'Selecione ao menos uma manutenção válida.']);
        exit;
    }

    $placeholders = implode(',', array_fill(0, count($ids), '?'));
    $select = $pdo->prepare("SELECT id, problema, imagem FROM manutencoes WHERE id IN ($placeholders)");
    $select->execute($ids);
    $registros = $select->fetchAll(PDO::FETCH_ASSOC);
    if (!$registros) {
        http_response_code(404);
        echo json_encode(['success' => false, 'sucesso' => false, 'message' => 'Nenhuma manutenção selecionada foi encontrada.']);
        exit;
    }

    $pdo->beginTransaction();
    $delete = $pdo->prepare("DELETE FROM manutencoes WHERE id IN ($placeholders)");
    $delete->execute($ids);
    $excluidos = $delete->rowCount();
    if ($excluidos < 1) {
        $pdo->rollBack();
        throw new RuntimeException('Não foi possível excluir as manutenções selecionadas.');
    }

    registrarLog(
        $pdo,
        $_SESSION['usuario_id'],
        $_SESSION['usuario_nome'] ?? 'Desconhecido',
        'DELETE',
        'Manutenções',
        "excluiu $excluidos manutenção(ões)."
    );
    $pdo->commit();

    foreach ($registros as $registro) {
        $imagem = (string)($registro['imagem'] ?? '');
        if ($imagem === '') continue;
        $caminho = realpath(__DIR__ . '/../' . ltrim($imagem, '/\\'));
        $pastaPermitida = realpath(__DIR__ . '/../imagens');
        if ($caminho && $pastaPermitida && str_starts_with($caminho, $pastaPermitida . DIRECTORY_SEPARATOR) && is_file($caminho)) {
            @unlink($caminho);
        }
    }

    $mensagem = $excluidos === 1 ? 'Manutenção excluída com sucesso.' : "$excluidos manutenções excluídas com sucesso.";
    echo json_encode(['success' => true, 'sucesso' => true, 'message' => $mensagem, 'excluidos' => $excluidos]);
} catch (Throwable $e) {
    if (isset($pdo) && $pdo->inTransaction()) $pdo->rollBack();
    error_log('Erro ao excluir manutenção: ' . $e->getMessage());
    http_response_code(500);
    echo json_encode(['success' => false, 'sucesso' => false, 'message' => 'Não foi possível excluir as manutenções selecionadas.', 'erro' => 'Não foi possível excluir as manutenções selecionadas.']);
}
