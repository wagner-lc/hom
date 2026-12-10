<?php
session_start();
header('Content-Type: application/json; charset=utf-8');

function responderExcluirFotoManutencao(int $status, array $dados): never
{
    http_response_code($status);
    echo json_encode($dados, JSON_UNESCAPED_UNICODE);
    exit;
}

if (empty($_SESSION['usuario_id'])) responderExcluirFotoManutencao(401, ['sucesso' => false, 'mensagem' => 'Sessão expirada. Entre novamente.']);
if (($_SESSION['nivel_acesso'] ?? '') !== 'admin') responderExcluirFotoManutencao(403, ['sucesso' => false, 'mensagem' => 'Apenas administradores podem excluir fotografias.']);
if ($_SERVER['REQUEST_METHOD'] !== 'POST') responderExcluirFotoManutencao(405, ['sucesso' => false, 'mensagem' => 'Método não permitido.']);

$id = filter_input(INPUT_POST, 'id', FILTER_VALIDATE_INT);
if (!$id || $id < 1) responderExcluirFotoManutencao(400, ['sucesso' => false, 'mensagem' => 'Registro inválido.']);

require_once __DIR__ . '/conexao.php';

try {
    $consulta = $pdo->prepare('SELECT imagem FROM manutencoes WHERE id = ? LIMIT 1');
    $consulta->execute([$id]);
    $imagem = $consulta->fetchColumn();
    if ($imagem === false) responderExcluirFotoManutencao(404, ['sucesso' => false, 'mensagem' => 'Manutenção não encontrada.']);

    $pdo->beginTransaction();
    $update = $pdo->prepare('UPDATE manutencoes SET imagem = NULL WHERE id = ?');
    $update->execute([$id]);
    $pdo->commit();

    if (is_string($imagem) && preg_match('~^imagens/manutencoes/(?:img_|manutencao_)[A-Za-z0-9._-]+$~', $imagem)) {
        $pasta = realpath(dirname(__DIR__) . DIRECTORY_SEPARATOR . 'imagens' . DIRECTORY_SEPARATOR . 'manutencoes');
        $arquivo = realpath(dirname(__DIR__) . DIRECTORY_SEPARATOR . str_replace('/', DIRECTORY_SEPARATOR, $imagem));
        if ($pasta && $arquivo && dirname($arquivo) === $pasta && is_file($arquivo)) @unlink($arquivo);
    }

    responderExcluirFotoManutencao(200, ['sucesso' => true, 'mensagem' => 'Fotografia excluída.']);
} catch (Throwable $erro) {
    if ($pdo->inTransaction()) $pdo->rollBack();
    error_log('Erro ao excluir foto de manutenção: ' . $erro->getMessage());
    responderExcluirFotoManutencao(500, ['sucesso' => false, 'mensagem' => 'Ocorreu um erro ao excluir a foto.']);
}
