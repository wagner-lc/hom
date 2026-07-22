<?php
header('Content-Type: application/json');
require_once __DIR__ . '/conexao.php';
session_start();
require_once "log.php";

$usuarioId = $_SESSION['usuario_id'] ?? 0;
$nome = $_SESSION['usuario_nome'] ?? 'Desconhecido';

try {

    // usa o $pdo do conexao.php
    $stmt = $pdo->query("SELECT * FROM maquinas ORDER BY data DESC");
    $dados = $stmt->fetchAll(PDO::FETCH_ASSOC);

    echo json_encode([
        "success" => true,
        "dados" => $dados
    ]);

} catch (Exception $e) {

    echo json_encode([
        "success" => false,
        "message" => $e->getMessage()
    ]);
}