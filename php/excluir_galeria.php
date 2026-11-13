<?php
if (session_status() !== PHP_SESSION_ACTIVE) session_start();
header('Content-Type: application/json; charset=utf-8');

if (($_SESSION['nivel_acesso'] ?? '') !== 'admin') {
    http_response_code(403);
    echo json_encode(['success' => false, 'message' => 'Apenas administradores podem excluir itens da galeria.'], JSON_UNESCAPED_UNICODE);
    exit;
}

require_once __DIR__ . '/conexao.php';
require_once __DIR__ . '/log.php';

try {
    $dados = json_decode(file_get_contents('php://input'), true);
    $ids = $dados['ids'] ?? [];
    if (!is_array($ids) || !$ids) throw new InvalidArgumentException('Selecione pelo menos um item.');

    $ids = array_values(array_unique(array_filter(array_map('intval', $ids), static fn($id) => $id > 0)));
    if (!$ids) throw new InvalidArgumentException('Os identificadores selecionados são inválidos.');

    $marcadores = implode(',', array_fill(0, count($ids), '?'));
    $stmt = $pdo->prepare("SELECT id, titulo, foto_antes, foto_depois FROM galeria WHERE id IN ($marcadores)");
    $stmt->execute($ids);
    $registros = $stmt->fetchAll(PDO::FETCH_ASSOC);
    if (!$registros) throw new RuntimeException('Os itens selecionados não foram encontrados.');

    $pdo->beginTransaction();
    $excluir = $pdo->prepare('DELETE FROM galeria WHERE id = ?');
    foreach ($registros as $registro) {
        $excluir->execute([$registro['id']]);
        if ($excluir->rowCount() !== 1) throw new RuntimeException('Não foi possível excluir um dos itens selecionados.');
        registrarLog(
            $pdo,
            $_SESSION['usuario_id'] ?? 0,
            $_SESSION['usuario_nome'] ?? 'Desconhecido',
            'DELETE',
            'Galeria',
            'excluiu o item ' . ($registro['titulo'] ?: 'Sem título') . ' da galeria.'
        );
    }
    $pdo->commit();

    $pasta = realpath(__DIR__ . '/../imagens/galeria/');
    if ($pasta) {
        foreach ($registros as $registro) {
            foreach ([$registro['foto_antes'], $registro['foto_depois']] as $nomeArquivo) {
                if (!$nomeArquivo || basename($nomeArquivo) !== $nomeArquivo) continue;
                $arquivo = realpath($pasta . DIRECTORY_SEPARATOR . $nomeArquivo);
                if ($arquivo && is_file($arquivo) && str_starts_with($arquivo, $pasta . DIRECTORY_SEPARATOR)) @unlink($arquivo);
            }
        }
    }

    echo json_encode(['success' => true, 'message' => count($registros) === 1 ? 'Item excluído com sucesso.' : count($registros) . ' itens excluídos com sucesso.'], JSON_UNESCAPED_UNICODE);
} catch (Throwable $erro) {
    if ($pdo->inTransaction()) $pdo->rollBack();
    http_response_code($erro instanceof InvalidArgumentException ? 422 : 500);
    error_log('Erro ao excluir itens da galeria: ' . $erro->getMessage());
    echo json_encode(['success' => false, 'message' => $erro instanceof InvalidArgumentException ? $erro->getMessage() : 'Não foi possível excluir os itens da galeria.'], JSON_UNESCAPED_UNICODE);
}
