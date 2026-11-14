<?php
session_start();
header('Content-Type: application/json; charset=utf-8');

function responderFotoManutencao(int $status, array $dados): never
{
    http_response_code($status);
    echo json_encode($dados, JSON_UNESCAPED_UNICODE);
    exit;
}

if (empty($_SESSION['usuario_id'])) responderFotoManutencao(401, ['sucesso' => false, 'mensagem' => 'Sessão expirada. Entre novamente.']);
if (($_SESSION['nivel_acesso'] ?? '') !== 'admin') responderFotoManutencao(403, ['sucesso' => false, 'mensagem' => 'Apenas administradores podem alterar fotografias.']);
if ($_SERVER['REQUEST_METHOD'] !== 'POST') responderFotoManutencao(405, ['sucesso' => false, 'mensagem' => 'Método não permitido.']);

$id = filter_input(INPUT_POST, 'id', FILTER_VALIDATE_INT);
$arquivo = $_FILES['foto'] ?? null;
if (!$id || $id < 1 || !$arquivo || $arquivo['error'] !== UPLOAD_ERR_OK || $arquivo['size'] < 1 || $arquivo['size'] > 10 * 1024 * 1024) {
    responderFotoManutencao(400, ['sucesso' => false, 'mensagem' => 'Imagem ou registro inválido.']);
}

$mime = (new finfo(FILEINFO_MIME_TYPE))->file($arquivo['tmp_name']);
$extensoes = ['image/jpeg' => 'jpg', 'image/png' => 'png', 'image/webp' => 'webp'];
if (!isset($extensoes[$mime]) || @getimagesize($arquivo['tmp_name']) === false) {
    responderFotoManutencao(415, ['sucesso' => false, 'mensagem' => 'Use uma imagem JPG, PNG ou WebP de até 10 MB.']);
}

require_once __DIR__ . '/conexao.php';

try {
    $consulta = $pdo->prepare('SELECT imagem FROM manutencoes WHERE id = ? LIMIT 1');
    $consulta->execute([$id]);
    $imagemAnterior = $consulta->fetchColumn();
    if ($imagemAnterior === false) responderFotoManutencao(404, ['sucesso' => false, 'mensagem' => 'Manutenção não encontrada.']);

    $pastaRelativa = 'imagens/manutencoes/';
    $pastaAbsoluta = dirname(__DIR__) . DIRECTORY_SEPARATOR . 'imagens' . DIRECTORY_SEPARATOR . 'manutencoes';
    if (!is_dir($pastaAbsoluta) && !mkdir($pastaAbsoluta, 0755, true) && !is_dir($pastaAbsoluta)) {
        responderFotoManutencao(500, ['sucesso' => false, 'mensagem' => 'Não foi possível preparar a pasta de imagens.']);
    }

    $nomeArquivo = 'manutencao_' . bin2hex(random_bytes(12)) . '.' . $extensoes[$mime];
    $destino = $pastaAbsoluta . DIRECTORY_SEPARATOR . $nomeArquivo;
    $caminhoBanco = $pastaRelativa . $nomeArquivo;
    if (!move_uploaded_file($arquivo['tmp_name'], $destino)) {
        responderFotoManutencao(500, ['sucesso' => false, 'mensagem' => 'Não foi possível guardar a fotografia.']);
    }

    try {
        $pdo->beginTransaction();
        $update = $pdo->prepare('UPDATE manutencoes SET imagem = ? WHERE id = ?');
        $update->execute([$caminhoBanco, $id]);
        $pdo->commit();
    } catch (Throwable $erro) {
        if ($pdo->inTransaction()) $pdo->rollBack();
        if (is_file($destino)) @unlink($destino);
        throw $erro;
    }

    if (is_string($imagemAnterior) && preg_match('~^imagens/manutencoes/(?:img_|manutencao_)[A-Za-z0-9._-]+$~', $imagemAnterior)) {
        $anterior = dirname(__DIR__) . DIRECTORY_SEPARATOR . str_replace('/', DIRECTORY_SEPARATOR, $imagemAnterior);
        $realPasta = realpath($pastaAbsoluta);
        $realAnterior = realpath($anterior);
        if ($realPasta && $realAnterior && dirname($realAnterior) === $realPasta && is_file($realAnterior)) @unlink($realAnterior);
    }

    responderFotoManutencao(200, ['sucesso' => true, 'mensagem' => 'Fotografia atualizada.', 'imagem' => $caminhoBanco]);
} catch (Throwable $erro) {
    error_log('Erro ao substituir foto de manutenção: ' . $erro->getMessage());
    responderFotoManutencao(500, ['sucesso' => false, 'mensagem' => 'Ocorreu um erro ao substituir a foto.']);
}
