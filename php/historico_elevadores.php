<?php
require_once "conexao.php";
header("Content-Type: application/json");

try {
    $stmt = $pdo->query("SELECT * FROM elevadores ORDER BY data DESC, id DESC");
    $dados = $stmt->fetchAll(PDO::FETCH_ASSOC);

    echo json_encode(["success" => true, "dados" => $dados]);
} catch (Exception $e) {
    echo json_encode(["success" => false, "message" => $e->getMessage()]);
}
?>
