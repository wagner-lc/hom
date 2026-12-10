<?php
require 'conexao.php';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $id = $_POST['id'] ?? null;
    $data = $_POST['dataManutencao'] ?? null;
    $local = $_POST['localManutencao'] ?? null;
    $problema = $_POST['problemaManutencao'] ?? null;
    $outroTexto = $_POST['outroTexto'] ?? null;

    if (!$id) {
        echo json_encode(["success" => false, "message" => "ID não informado"]);
        exit;
    }

    try {
        $sql = "UPDATE manutencoes 
                SET data = :data, local = :local, problema = :problema, outroTexto = :outroTexto
                WHERE id = :id";
        $stmt = $pdo->prepare($sql);
        $stmt->execute([
            ":data" => $data,
            ":local" => $local,
            ":problema" => $problema,
            ":outroTexto" => $outroTexto,
            ":id" => $id
        ]);

        echo json_encode(["success" => true]);
    } catch (Exception $e) {
        echo json_encode(["success" => false, "message" => $e->getMessage()]);
    }
}
?>
