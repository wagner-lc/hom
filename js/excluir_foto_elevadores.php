
<?php

session_start();

header('Content-Type: application/json; charset=utf-8');

function responder(int $status, array $dados): never
{
    http_response_code($status);
    echo json_encode($dados, JSON_UNESCAPED_UNICODE);
    exit;
}

// 1. Validar sessão e permissão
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

// 2. Aceitar somente POST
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
        'mensagem' => 'ID da manutenção inválido.'
    ]);
}

// 3. IMPORTANTE:
// Copie para cá o require_once EXATO do
// substituir_foto_elevadores.php, que já funciona.
require_once __DIR__ . '/../conexao.php';

// 4. Buscar a imagem vinculada à manutenção
try {
    if (!isset($pdo) || !$pdo instanceof PDO) {
        throw new RuntimeException('Conexão PDO não encontrada.');
    }

    $consulta = $pdo->prepare(
        'SELECT id, imagem FROM elevadores WHERE id = :id LIMIT 1'
    );
    $consulta->execute(['id' => $id]);

    $registro = $consulta->fetch(PDO::FETCH_ASSOC);

    if (!$registro) {
        responder(404, [
            'sucesso' => false,
            'mensagem' => 'Manutenção não encontrada.'
        ]);
    }

    $imagem = (string) ($registro['imagem'] ?? '');

    if ($imagem === '') {
        responder(400, [
            'sucesso' => false,
            'mensagem' => 'Esta manutenção não possui uma foto vinculada.'
        ]);
    }

    // 5. Validar que o caminho pertence à pasta de elevadores
    $prefixo = 'imagens/elevadores/';

    if (
        str_contains($imagem, '\\') ||
        str_contains($imagem, '..') ||
        !str_starts_with($imagem, $prefixo)
    ) {
        error_log('GatMan: caminho de imagem inválido no registro ' . $id);

        responder(400, [
            'sucesso' => false,
            'mensagem' => 'O caminho da imagem não é válido.'
        ]);
    }

    $pasta = realpath(
        dirname(__DIR__) . DIRECTORY_SEPARATOR
        . 'imagens' . DIRECTORY_SEPARATOR . 'elevadores'
    );

    $caminhoArquivo = dirname(__DIR__) . DIRECTORY_SEPARATOR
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

    // 6. Limpar somente a coluna da imagem.
    // O registro da manutenção permanece no banco.
    $atualizacao = $pdo->prepare(
        'UPDATE elevadores SET imagem = NULL WHERE id = :id'
    );

    $atualizacao->execute(['id' => $id]);

    if ($atualizacao->rowCount() !== 1) {
        responder(500, [
            'sucesso' => false,
            'mensagem' => 'Não foi possível atualizar o registro.'
        ]);
    }

    // 7. Excluir o arquivo depois de limpar o caminho no banco
    if (!@unlink($arquivoReal)) {
        error_log(
            'GatMan: caminho da foto limpo, mas o arquivo não pôde '
            . 'ser excluído. Registro ' . $id
        );

        responder(200, [
            'sucesso' => true,
            'mensagem' => 'O vínculo da foto foi removido, mas não foi possível apagar o arquivo. Verifique as permissões da pasta.',
            'arquivo_excluido' => false,
            'id' => (int) $id
        ]);
    }

    responder(200, [
        'sucesso' => true,
        'mensagem' => 'Foto excluída. A manutenção foi preservada.',
        'arquivo_excluido' => true,
        'id' => (int) $id
    ]);

} catch (Throwable $erro) {
    error_log(
        'Erro ao excluir foto de elevadores: ' . $erro->getMessage()
    );

    responder(500, [
        'sucesso' => false,
        'mensagem' => 'Ocorreu um erro ao excluir a foto.'
    ]);
}
