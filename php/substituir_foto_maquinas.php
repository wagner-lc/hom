
<?php

session_start();

header('Content-Type: application/json; charset=utf-8');

function responder(int $status, array $dados): never
{
    http_response_code($status);
    echo json_encode($dados, JSON_UNESCAPED_UNICODE);
    exit;
}

// =========================================
// 1. VALIDAR SESSÃO E PERMISSÃO
// =========================================

if (empty($_SESSION['usuario_id'])) {
    responder(401, [
        'sucesso' => false,
        'mensagem' => 'Sua sessão expirou. Entre novamente.'
    ]);
}

if (($_SESSION['nivel_acesso'] ?? '') !== 'admin') {
    responder(403, [
        'sucesso' => false,
        'mensagem' => 'Você não tem permissão para substituir fotos.'
    ]);
}

// =========================================
// 2. VALIDAR REQUISIÇÃO
// =========================================

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    responder(405, [
        'sucesso' => false,
        'mensagem' => 'Método não permitido.'
    ]);
}

$id = filter_input(INPUT_POST, 'id', FILTER_VALIDATE_INT);

if (!$id || $id < 1) {
    responder(400, [
        'sucesso' => false,
        'mensagem' => 'ID da inspeção inválido.'
    ]);
}

if (
    !isset($_FILES['foto']) ||
    $_FILES['foto']['error'] !== UPLOAD_ERR_OK
) {
    responder(400, [
        'sucesso' => false,
        'mensagem' => 'Não foi possível receber a foto editada.'
    ]);
}

// =========================================
// 3. VALIDAR IMAGEM
// =========================================

$arquivo = $_FILES['foto'];

$limiteBytes = 10 * 1024 * 1024;

if ($arquivo['size'] < 1 || $arquivo['size'] > $limiteBytes) {
    responder(400, [
        'sucesso' => false,
        'mensagem' => 'A imagem deve ter até 10 MB.'
    ]);
}

$finfo = new finfo(FILEINFO_MIME_TYPE);
$mime = $finfo->file($arquivo['tmp_name']);

$tiposPermitidos = [
    'image/jpeg' => 'jpg',
    'image/png'  => 'png',
    'image/webp' => 'webp'
];

if (!isset($tiposPermitidos[$mime])) {
    responder(415, [
        'sucesso' => false,
        'mensagem' => 'Formato inválido. Use JPG, PNG ou WebP.'
    ]);
}

if (@getimagesize($arquivo['tmp_name']) === false) {
    responder(400, [
        'sucesso' => false,
        'mensagem' => 'O arquivo enviado não é uma imagem válida.'
    ]);
}

// =========================================
// 4. CONEXÃO
// =========================================

require_once __DIR__ . '/conexao.php';

if (!isset($pdo) || !$pdo instanceof PDO) {
    responder(500, [
        'sucesso' => false,
        'mensagem' => 'Não foi possível conectar ao banco de dados.'
    ]);
}

try {

    // =========================================
    // 5. BUSCAR INSPEÇÃO
    // =========================================

    $consulta = $pdo->prepare("
        SELECT id, imagem
        FROM maquinas
        WHERE id = :id
        LIMIT 1
    ");

    $consulta->execute(['id' => $id]);

    $registro = $consulta->fetch(PDO::FETCH_ASSOC);

    if (!$registro) {
        responder(404, [
            'sucesso' => false,
            'mensagem' => 'Inspeção não encontrada.'
        ]);
    }

    // =========================================
    // 6. PREPARAR NOVA IMAGEM
    // =========================================

    $pastaRelativa = 'imagens/maquinas/';

    $pastaAbsoluta = dirname(__DIR__)
        . DIRECTORY_SEPARATOR
        . 'imagens'
        . DIRECTORY_SEPARATOR
        . 'maquinas';

    if (!is_dir($pastaAbsoluta) || !is_writable($pastaAbsoluta)) {
        responder(500, [
            'sucesso' => false,
            'mensagem' => 'A pasta de imagens não existe ou não permite gravação.'
        ]);
    }

    $nomeArquivo = bin2hex(random_bytes(16))
        . '.' . $tiposPermitidos[$mime];

    $destinoAbsoluto = $pastaAbsoluta
        . DIRECTORY_SEPARATOR
        . $nomeArquivo;

    $caminhoBanco = $pastaRelativa . $nomeArquivo;

    // =========================================
    // 7. SALVAR NOVA IMAGEM
    // =========================================

    if (!move_uploaded_file($arquivo['tmp_name'], $destinoAbsoluto)) {
        responder(500, [
            'sucesso' => false,
            'mensagem' => 'Não foi possível salvar a nova imagem.'
        ]);
    }

    try {

        $pdo->beginTransaction();

        $atualizacao = $pdo->prepare("
            UPDATE maquinas
            SET imagem = :imagem
            WHERE id = :id
        ");

        $atualizacao->execute([
            'imagem' => $caminhoBanco,
            'id' => $id
        ]);

        $pdo->commit();

    } catch (Throwable $erro) {

        if ($pdo->inTransaction()) {
            $pdo->rollBack();
        }

        if (is_file($destinoAbsoluto)) {
            @unlink($destinoAbsoluto);
        }

        throw $erro;
    }

    // =========================================
    // 8. REMOVER IMAGEM ANTERIOR
    // =========================================

    $imagemAnterior = (string) ($registro['imagem'] ?? '');

    if (
        $imagemAnterior !== '' &&
        $imagemAnterior !== $caminhoBanco &&
        str_starts_with($imagemAnterior, $pastaRelativa) &&
        !str_contains($imagemAnterior, '..') &&
        !str_contains($imagemAnterior, '\\')
    ) {

        $caminhoAnterior = dirname(__DIR__)
            . DIRECTORY_SEPARATOR
            . str_replace('/', DIRECTORY_SEPARATOR, $imagemAnterior);

        $realPasta = realpath($pastaAbsoluta);
        $realAnterior = realpath($caminhoAnterior);

        if (
            $realPasta !== false &&
            $realAnterior !== false &&
            is_file($realAnterior) &&
            dirname($realAnterior) === $realPasta
        ) {
            if (!@unlink($realAnterior)) {
                error_log(
                    'GatMan: não foi possível remover a foto anterior '
                    . 'da inspeção ' . $id
                );
            }
        }
    }

    // =========================================
    // 9. RESPOSTA
    // =========================================

    responder(200, [
        'sucesso' => true,
        'mensagem' => 'Foto substituída com sucesso.',
        'id' => (int) $id,
        'imagem' => $caminhoBanco
    ]);

} catch (Throwable $erro) {

    error_log(
        'Erro ao substituir foto de máquinas: ' . $erro->getMessage()
    );

    responder(500, [
        'sucesso' => false,
        'mensagem' => 'Ocorreu um erro ao substituir a foto.'
    ]);
}
