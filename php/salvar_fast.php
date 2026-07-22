<?php
header('Content-Type: application/json');
require 'conexao.php';
session_start();
require_once "log.php";
$usuarioId = $_SESSION['usuario_id'] ?? 0;
$nome = $_SESSION['usuario_nome'] ?? 'Desconhecido';
$usuario = $_SESSION['usuario_nome'] ?? 'Desconhecido';

$local = $_POST['localFast'] ?? '';
$recado = $_POST['recadoFast'] ?? '';

if(empty($recado)){
    echo "Recado obrigatório";
    exit;
}   

try{

    $stmt = $pdo->prepare("
        INSERT INTO fast_recados
        (local, recado)
        VALUES (?, ?)
    ");

    $stmt->execute([
        $local,
        $recado
    ]);
/*
    registrarLog(
        $usuarioId,
        "Fast",
        "criou um recado"
    );*/

    echo json_encode([
        'sucesso' => true
    ]);

}
catch(Exception $e){

    echo json_encode([
        'sucesso' => false,
        'erro' => $e->getMessage()
    ]);

}

