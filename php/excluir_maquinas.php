<?php

header('Content-Type: application/json');
require_once __DIR__ . '/conexao.php';
session_start();
require_once "log.php";

$usuarioId = $_SESSION['usuario_id'] ?? 0;
$nome = $_SESSION['usuario_nome'] ?? 'Desconhecido';

try {

    $id = $_POST['id'] ?? 0;

    if (!$id) {
        throw new Exception("ID inválido");
    }
    // Prepara e executa a exclusão
    $stmtBusca = $pdo->prepare("SELECT imagem FROM maquinas WHERE id = :id");
    $stmtBusca->bindParam(':id', $id, PDO::PARAM_INT);
    $stmtBusca->execute();
    $maquinas = $stmtBusca->fetch(PDO::FETCH_ASSOC);
    if (!empty($maquinas['imagem'])) {
        $caminho = __DIR__ . "/../" . $maquinas['imagem'];
    }
    if (file_exists($caminho)) {
        unlink($caminho);
    }


    $stmt = $pdo->prepare("DELETE FROM maquinas WHERE id = ?");
    $stmt->execute([$id]);

    registrarLog(
        $pdo,
        $usuarioId,
        $nome,
        "DELETE",
        "Apontamentos - Inspeção de máquinas",
        "deletou uma inspeção"
    );

    echo json_encode([
        "success" => true,
        "message" => "Registro excluído"
    ]);

} catch (Exception $e) {

    echo json_encode([
        "success" => false,
        "message" => $e->getMessage()
    ]);
}