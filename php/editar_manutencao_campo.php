<?php
header('Content-Type: application/json; charset=utf-8');
session_start();

if (!isset($_SESSION['usuario_id']) || ($_SESSION['nivel_acesso'] ?? '') !== 'admin') {
    http_response_code(403);
    echo json_encode(['success' => false, 'message' => 'Apenas administradores podem editar manutenções.']);
    exit;
}

require_once __DIR__ . '/conexao.php';
require_once __DIR__ . '/log.php';

try {
    $dados = json_decode(file_get_contents('php://input'), true);
    $alteracoes = $dados['alteracoes'] ?? [];
    if (!is_array($alteracoes) || !$alteracoes) {
        http_response_code(400);
        echo json_encode(['success' => false, 'message' => 'Nenhuma alteração válida foi enviada.']);
        exit;
    }

    $colunas = ['data', 'local', 'problema', 'tipo', 'observacoes'];
    $pdo->beginTransaction();
    $atualizadas = 0;

    foreach ($alteracoes as $alteracao) {
        $id = filter_var($alteracao['id'] ?? null, FILTER_VALIDATE_INT);
        $coluna = (string)($alteracao['coluna'] ?? '');
        $valor = trim((string)($alteracao['valor'] ?? ''));
        if (!$id || !in_array($coluna, $colunas, true)) continue;

        if ($coluna === 'data') {
            $data = DateTime::createFromFormat('!Y-m-d', $valor);
            if (!$data || $data->format('Y-m-d') !== $valor) {
                throw new InvalidArgumentException('Informe uma data válida.');
            }
        }

        $sql = sprintf('UPDATE manutencoes SET `%s` = ? WHERE id = ?', $coluna);
        $stmt = $pdo->prepare($sql);
        $stmt->execute([$valor, $id]);
        $atualizadas += $stmt->rowCount();
    }

    if ($atualizadas === 0) {
        $pdo->rollBack();
        echo json_encode(['success' => true, 'message' => 'Nenhum valor foi alterado.']);
        exit;
    }

    registrarLog(
        $pdo,
        $_SESSION['usuario_id'],
        $_SESSION['usuario_nome'] ?? 'Desconhecido',
        'UPDATE',
        'Manutenções',
        "editou $atualizadas campo(s) de manutenção pela tabela."
    );
    $pdo->commit();

    echo json_encode(['success' => true, 'message' => 'Alterações salvas com sucesso.']);
} catch (Throwable $e) {
    if (isset($pdo) && $pdo->inTransaction()) $pdo->rollBack();
    error_log('Erro ao editar manutenção pela tabela: ' . $e->getMessage());
    http_response_code($e instanceof InvalidArgumentException ? 400 : 500);
    echo json_encode(['success' => false, 'message' => $e->getMessage()]);
}
