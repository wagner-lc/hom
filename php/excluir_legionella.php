
<?php
header('Content-Type: application/json; charset=utf-8');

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

    /* Valida e remove IDs duplicados */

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

    $pdo->beginTransaction();

    /* Busca os dados antes de excluir */

    $buscar = $pdo->prepare("
        SELECT id, data, quarto
        FROM medicao_legionella
        WHERE id = ?
    ");

    $excluir = $pdo->prepare("
        DELETE FROM medicao_legionella
        WHERE id = ?
    ");

    $excluidos = 0;

    foreach ($ids as $id) {

        $buscar->execute([$id]);
        $medicao = $buscar->fetch(PDO::FETCH_ASSOC);

        if (!$medicao) {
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
                'Apontamentos - Legionella',
                'deletou a medição de Legionella ID ' . $id .
                ', data: ' . ($medicao['data'] ?? '') .
                ', local: ' . ($medicao['quarto'] ?? '') . '.'
            );
        }
    }

    if ($excluidos === 0) {
        throw new Exception('Nenhuma medição encontrada para exclusão.');
    }

    $pdo->commit();

    echo json_encode([
        'success' => true,
        'message' => $excluidos === 1
            ? 'Medição excluída com sucesso.'
            : "$excluidos medições excluídas com sucesso.",
        'excluidos' => $excluidos
    ]);

} catch (Throwable $e) {

    if ($pdo->inTransaction()) {
        $pdo->rollBack();
    }

    error_log('Erro ao excluir medição Legionella: ' . $e->getMessage());

    http_response_code(400);

    echo json_encode([
        'success' => false,
        'message' => 'Erro ao excluir: ' . $e->getMessage()
    ]);
}
?>
