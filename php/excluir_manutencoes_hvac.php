
<?php

header('Content-Type: application/json; charset=utf-8');

require_once __DIR__ . '/conexao.php';
session_start();
require_once __DIR__ . '/log.php';

$usuarioId = $_SESSION['usuario_id'] ?? 0;
$nome = $_SESSION['usuario_nome'] ?? 'Desconhecido';

try {

    // 1. Validar sessão e permissão
    if (empty($usuarioId)) {
        http_response_code(401);
        throw new Exception('Sua sessão expirou. Entre novamente.');
    }

    if (($_SESSION['nivel_acesso'] ?? '') !== 'admin') {
        http_response_code(403);
        throw new Exception('Você não tem permissão para excluir manutenções.');
    }

    if (!$pdo instanceof PDO) {
        throw new Exception('Erro na conexão com o banco de dados.');
    }

    // 2. Receber IDs pela URL ou JSON
    $entradaJson = json_decode(file_get_contents('php://input'), true);

    if (isset($entradaJson['ids']) && is_array($entradaJson['ids'])) {
        $ids = $entradaJson['ids'];
    } elseif (isset($_GET['id'])) {
        $ids = [$_GET['id']];
    } else {
        throw new Exception('Nenhum registro foi informado.');
    }

    // 3. Validar e normalizar IDs
    $ids = array_values(array_unique(array_filter(
        array_map(
            fn($id) => filter_var($id, FILTER_VALIDATE_INT),
            $ids
        ),
        fn($id) => $id !== false && $id > 0
    )));

    if (empty($ids)) {
        throw new Exception('IDs inválidos ou não fornecidos.');
    }

    // 4. Preparar caminhos permitidos para as fotos
    $pastaFotos = realpath(
        dirname(__DIR__) . DIRECTORY_SEPARATOR . 'imagens' . DIRECTORY_SEPARATOR . 'hvac'
    );

    // 5. Iniciar transação
    $pdo->beginTransaction();

    $buscar = $pdo->prepare("
        SELECT id, local, tecnico, manutencao, imagem
        FROM manutencoes_hvac
        WHERE id = ?
    ");

    $excluir = $pdo->prepare("
        DELETE FROM manutencoes_hvac
        WHERE id = ?
    ");

    $excluidos = 0;
    $fotosParaExcluir = [];

    foreach ($ids as $id) {

        $buscar->execute([$id]);
        $registro = $buscar->fetch(PDO::FETCH_ASSOC);

        if (!$registro) {
            continue;
        }

        $excluir->execute([$id]);

        if ($excluir->rowCount() > 0) {

            $excluidos++;

            registrarLog(
                $pdo,
                $usuarioId,
                $nome,
                'DELETE',
                'Apontamentos - Manutenção HVAC',
                'deletou a manutenção HVAC ID ' . $id .
                ', local: ' . ($registro['local'] ?? '') .
                ', técnico: ' . ($registro['tecnico'] ?? '') . '.'
            );

            // Guardar a foto para excluir somente após o commit
            if (!empty($registro['imagem'])) {
                $imagem = $registro['imagem'];

                if (
                    $pastaFotos !== false &&
                    str_starts_with($imagem, 'imagens/hvac/') &&
                    !str_contains($imagem, '..') &&
                    !str_contains($imagem, '\\')
                ) {
                    $caminho = dirname(__DIR__) . DIRECTORY_SEPARATOR
                        . str_replace('/', DIRECTORY_SEPARATOR, $imagem);

                    $arquivoReal = realpath($caminho);

                    if (
                        $arquivoReal !== false &&
                        is_file($arquivoReal) &&
                        dirname($arquivoReal) === $pastaFotos
                    ) {
                        $fotosParaExcluir[] = $arquivoReal;
                    }
                }
            }
        }
    }

    if ($excluidos === 0) {
        throw new Exception('Nenhuma manutenção encontrada para exclusão.');
    }

    // 6. Confirmar exclusões no banco
    $pdo->commit();

    // 7. Excluir fotos após o commit
    foreach (array_unique($fotosParaExcluir) as $arquivo) {
        if (is_file($arquivo) && !@unlink($arquivo)) {
            error_log('GatMan: não foi possível excluir foto HVAC: ' . $arquivo);
        }
    }

    echo json_encode([
        'success' => true,
        'message' => $excluidos === 1
            ? 'Manutenção HVAC excluída com sucesso.'
            : "$excluidos manutenções HVAC excluídas com sucesso.",
        'excluidos' => $excluidos
    ], JSON_UNESCAPED_UNICODE);

} catch (Throwable $e) {

    if (isset($pdo) && $pdo instanceof PDO && $pdo->inTransaction()) {
        $pdo->rollBack();
    }

    if (http_response_code() < 400) {
        http_response_code(400);
    }

    error_log('Erro ao excluir manutenção HVAC: ' . $e->getMessage());

    echo json_encode([
        'success' => false,
        'message' => 'Erro ao excluir: ' . $e->getMessage()
    ], JSON_UNESCAPED_UNICODE);
}
