<?php
// Mostrar erros para debug
ini_set('display_errors', 1);
ini_set('display_startup_errors', 1);
error_reporting(E_ALL);

header('Content-Type: application/json');
require_once __DIR__ . '/conexao.php';

$data = json_decode(file_get_contents("php://input"), true);

if (isset($data['id']) && isset($data['novoStatus'])) {
    $id = (int)$data['id'];
    $novoStatus = trim($data['novoStatus']);

    try {
        $stmt = $pdo->prepare("UPDATE tarefas SET status = ? WHERE id = ?");
        $success = $stmt->execute([$novoStatus, $id]);

        if ($success) {
            echo json_encode(["sucesso" => true]);
        } else {
            echo json_encode(["sucesso" => false, "erro" => "Falha ao atualizar no banco"]);
        }
    } catch (PDOException $e) {
        echo json_encode(["sucesso" => false, "erro" => $e->getMessage()]);
    }
} else {
    echo json_encode(["sucesso" => false, "erro" => "Dados incompletos"]);
}

?>
