<?php
if (session_status() !== PHP_SESSION_ACTIVE) {
    session_start();
}
header('Content-Type: application/json; charset=utf-8');

function responderSubstituicaoGaleria(int $codigo, array $dados): never
{
    http_response_code($codigo);
    echo json_encode($dados, JSON_UNESCAPED_UNICODE);
    exit;
}

if (empty($_SESSION['usuario_id'])) {
    responderSubstituicaoGaleria(401, ['sucesso' => false, 'mensagem' => 'Sua sessão expirou. Entre novamente.']);
}
if (($_SESSION['nivel_acesso'] ?? '') !== 'admin') {
    responderSubstituicaoGaleria(403, ['sucesso' => false, 'mensagem' => 'Você não tem permissão para substituir fotos.']);
}
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    responderSubstituicaoGaleria(405, ['sucesso' => false, 'mensagem' => 'Método não permitido.']);
}

$id = filter_input(INPUT_POST, 'id', FILTER_VALIDATE_INT, ['options' => ['min_range' => 1]]);
$campoFoto = $_POST['campoFoto'] ?? '';
$colunasPermitidas = ['foto_antes' => 'antes', 'foto_depois' => 'depois'];
if (!$id || !isset($colunasPermitidas[$campoFoto])) {
    responderSubstituicaoGaleria(400, ['sucesso' => false, 'mensagem' => 'Item ou tipo de foto inválido.']);
}
if (!isset($_FILES['foto']) || $_FILES['foto']['error'] !== UPLOAD_ERR_OK || !is_uploaded_file($_FILES['foto']['tmp_name'])) {
    responderSubstituicaoGaleria(400, ['sucesso' => false, 'mensagem' => 'Não foi possível receber a foto editada.']);
}

$foto = $_FILES['foto'];
if ($foto['size'] < 1 || $foto['size'] > 10 * 1024 * 1024) {
    responderSubstituicaoGaleria(400, ['sucesso' => false, 'mensagem' => 'A imagem deve ter até 10 MB.']);
}
$mime = (new finfo(FILEINFO_MIME_TYPE))->file($foto['tmp_name']);
if ($mime !== 'image/jpeg' || @getimagesize($foto['tmp_name']) === false) {
    responderSubstituicaoGaleria(415, ['sucesso' => false, 'mensagem' => 'A imagem editada deve ser um JPEG válido.']);
}

require_once __DIR__ . '/conexao.php';
require_once __DIR__ . '/log.php';

$arquivoNovo = null;
try {
    $stmt = $pdo->prepare('SELECT id, titulo, foto_antes, foto_depois FROM galeria WHERE id = ? LIMIT 1');
    $stmt->execute([$id]);
    $registro = $stmt->fetch(PDO::FETCH_ASSOC);
    if (!$registro) {
        responderSubstituicaoGaleria(404, ['sucesso' => false, 'mensagem' => 'Item da galeria não encontrado.']);
    }

    $pasta = realpath(__DIR__ . '/../imagens/galeria');
    if (!$pasta || !is_dir($pasta) || !is_writable($pasta)) {
        throw new RuntimeException('A pasta de imagens da galeria não permite gravação.');
    }

    $nomeNovo = $colunasPermitidas[$campoFoto] . '_' . bin2hex(random_bytes(16)) . '.jpg';
    $arquivoNovo = $pasta . DIRECTORY_SEPARATOR . $nomeNovo;
    if (!move_uploaded_file($foto['tmp_name'], $arquivoNovo)) {
        throw new RuntimeException('Não foi possível salvar a nova imagem.');
    }

    $atualizar = $pdo->prepare("UPDATE galeria SET `$campoFoto` = ? WHERE id = ?");
    $atualizar->execute([$nomeNovo, $id]);
    if ($atualizar->rowCount() < 1 && $registro[$campoFoto] !== $nomeNovo) {
        throw new RuntimeException('Não foi possível atualizar a foto no registro.');
    }

    $nomeAntigo = (string) ($registro[$campoFoto] ?? '');
    if ($nomeAntigo !== '' && basename($nomeAntigo) === $nomeAntigo && preg_match('/^(antes|depois)_[a-zA-Z0-9_-]+\.jpg$/', $nomeAntigo)) {
        $arquivoAntigo = realpath($pasta . DIRECTORY_SEPARATOR . $nomeAntigo);
        if ($arquivoAntigo && is_file($arquivoAntigo) && dirname($arquivoAntigo) === $pasta) {
            @unlink($arquivoAntigo);
        }
    }

    try {
        registrarLog(
            $pdo,
            $_SESSION['usuario_id'],
            $_SESSION['usuario_nome'] ?? 'Desconhecido',
            'UPDATE',
            'Galeria',
            'substituiu a foto ' . ($campoFoto === 'foto_antes' ? 'Antes' : 'Depois') . ' do item ' . ($registro['titulo'] ?: $id) . '.'
        );
    } catch (Throwable $erroLog) {
        error_log('Não foi possível registar substituição de foto da galeria: ' . $erroLog->getMessage());
    }

    responderSubstituicaoGaleria(200, [
        'sucesso' => true,
        'mensagem' => 'Foto substituída com sucesso.',
        'id' => (int) $id,
        'imagem' => 'php/arquivo_galeria.php?nome=' . rawurlencode($nomeNovo)
    ]);
} catch (Throwable $erro) {
    if ($arquivoNovo && is_file($arquivoNovo)) {
        @unlink($arquivoNovo);
    }
    error_log('Erro ao substituir foto da galeria: ' . $erro->getMessage());
    responderSubstituicaoGaleria(500, ['sucesso' => false, 'mensagem' => 'Não foi possível substituir a foto da galeria.']);
}
