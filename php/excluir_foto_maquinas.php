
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
        'mensagem' => 'Você não tem permissão para excluir fotos.'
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

// =========================================
// 3. CONEXÃO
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
    // 4. BUSCAR IMAGEM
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

    $imagem = (string) ($registro['imagem'] ?? '');

    if ($imagem === '') {
        responder(400, [
            'sucesso' => false,
            'mensagem' => 'Esta inspeção não possui uma foto vinculada.'
        ]);
    }

    // =========================================
    // 5. VALIDAR CAMINHO
    // =========================================

    $prefixo = 'imagens/maquinas/';

    if (
        str_contains($imagem, '\\') ||
        str_contains($imagem, '..') ||
        !str_starts_with($imagem, $prefixo)
    ) {
        responder(400, [
            'sucesso' => false,
            'mensagem' => 'O caminho da imagem não é válido.'
        ]);
    }

    $pasta = realpath(
        dirname(__DIR__)
        . DIRECTORY_SEPARATOR
        . 'imagens'
        . DIRECTORY_SEPARATOR
        . 'maquinas'
    );

    $caminhoArquivo = dirname(__DIR__)
        . DIRECTORY_SEPARATOR
        . str_replace('/', DIRECTORY_SEPARATOR, $imagem);

    $arquivoReal = realpath($caminhoArquivo);

    if (
        $pasta === false ||
        $arquivoReal === false ||
        !is_file($arquivoReal) ||
        dirname($arquivoReal) !== $pasta
    ) {
        responder(404, [
            'sucesso' => false,
            'mensagem' => 'O arquivo da foto não foi encontrado na pasta esperada.'
        ]);
    }

    // =========================================
    // 6. LIMPAR VÍNCULO NO BANCO
    // =========================================

    $atualizacao = $pdo->prepare("
        UPDATE maquinas
        SET imagem = NULL
        WHERE id = :id
    ");

    $atualizacao->execute(['id' => $id]);

    // =========================================
    // 7. EXCLUIR ARQUIVO
    // =========================================

    if (!@unlink($arquivoReal)) {

        error_log(
            'GatMan: caminho da foto limpo, mas o arquivo não pôde '
            . 'ser excluído. Inspeção ' . $id
        );

        responder(200, [
            'sucesso' => true,
            'mensagem' => 'O vínculo da foto foi removido, mas não foi possível apagar o arquivo. Verifique as permissões da pasta.',
            'arquivo_excluido' => false,
            'id' => (int) $id
        ]);
    }

    // =========================================
    // 8. RESPOSTA
    // =========================================

    responder(200, [
        'sucesso' => true,
        'mensagem' => 'Foto excluída. A inspeção foi preservada.',
        'arquivo_excluido' => true,
        'id' => (int) $id
    ]);

} catch (Throwable $erro) {

    error_log(
        'Erro ao excluir foto de máquinas: ' . $erro->getMessage()
    );

    responder(500, [
        'sucesso' => false,
        'mensagem' => 'Ocorreu um erro ao excluir a foto.'
    ]);
}
