
<?php
header('Content-Type: application/json');

require_once __DIR__ . '/conexao.php';
session_start();
require_once __DIR__ . '/log.php';

$usuarioId = $_SESSION['usuario_id'] ?? 0;
$nome = $_SESSION['usuario_nome'] ?? 'Desconhecido';

try {

    if (!$pdo) {
        throw new Exception('Erro na conexão com o banco de dados.');
    }

    /* Recebe um ID pela URL ou uma lista em JSON */

    $entradaJson = json_decode(file_get_contents('php://input'), true);

    if (isset($entradaJson['ids']) && is_array($entradaJson['ids'])) {
        $ids = $entradaJson['ids'];
    } elseif (isset($_GET['id'])) {
        $ids = [$_GET['id']];
    } else {
        throw new Exception('Nenhum registro foi informado.');
    }

    $ids = array_values(array_unique(array_filter(
        array_map('filter_var', $ids, array_fill(0, count($ids), FILTER_VALIDATE_INT)),
        fn($id) => $id !== false && $id > 0
    )));

    if (empty($ids)) {
        throw new Exception('IDs inválidos ou não fornecidos.');
    }

    $pdo->beginTransaction();

    $buscar = $pdo->prepare("
        SELECT id, motivo, tipo, imagem
        FROM elevadores
        WHERE id = ?
    ");

    $excluir = $pdo->prepare("
        DELETE FROM elevadores
        WHERE id = ?
    ");

    $excluidos = 0;

    foreach ($ids as $id) {

        $buscar->execute([$id]);
        $elevador = $buscar->fetch(PDO::FETCH_ASSOC);

        if (!$elevador) {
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
                'Apontamentos - Manutenção de elevadores',
                'deletou a manutenção de elevadores ID ' . $id .
                ', motivo: ' . ($elevador['motivo'] ?? '') .
                ', tipo: ' . ($elevador['tipo'] ?? '') . '.'
            );

            /* Apaga a imagem somente após excluir o registro */

            if (!empty($elevador['imagem'])) {

                $caminho = __DIR__ . '/../' . $elevador['imagem'];

                if (is_file($caminho)) {
                    unlink($caminho);
                }
            }
        }
    }

    if ($excluidos === 0) {
        throw new Exception('Nenhuma manutenção encontrada para exclusão.');
    }

    $pdo->commit();

    echo json_encode([
        'success' => true,
        'message' => $excluidos === 1
            ? 'Manutenção excluída com sucesso.'
            : "$excluidos manutenções excluídas com sucesso.",
        'excluidos' => $excluidos
    ]);

} catch (Throwable $e) {

    if ($pdo->inTransaction()) {
        $pdo->rollBack();
    }

    echo json_encode([
        'success' => false,
        'message' => 'Erro ao excluir: ' . $e->getMessage()
    ]);
}
?>
