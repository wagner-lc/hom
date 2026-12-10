<?php
require 'conexao.php';
session_start();
require_once "log.php";

$usuarioId = $_SESSION['usuario_id'] ?? 0;
$nome = $_SESSION['usuario_nome'] ?? 'Desconhecido';

header("Content-Type: application/json");

try {
    $data = json_decode(file_get_contents("php://input"), true);
    $id = $data['id'] ?? null;

    if (!$id) {
        echo json_encode([
            "success" => false,
            "message" => "ID inválido"
        ]);
        exit;
    }

    $sql = "DELETE FROM alarmes WHERE id = :id";
    $stmt = $pdo->prepare($sql);
    $stmt->execute([":id" => $id]);
    registrarLog(
        $pdo,
        $usuarioId,
        $nome,
        "DELETE",
        "Apontamentos - Central de alarmes ",
        "Deletou um item de central de alarmes."
    );
    echo json_encode(["success" => true]);

} catch (Exception $e) {
    echo json_encode([
        "success" => false,
        "message" => $e->getMessage()
    ]);
}