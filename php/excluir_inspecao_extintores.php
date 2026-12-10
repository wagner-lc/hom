<?php
require 'conexao.php';
session_start();
require_once "log.php";
$usuarioId = $_SESSION['usuario_id'] ?? 0;
$nome = $_SESSION['usuario_nome'] ?? 'Desconhecido';
$id = $_POST['id'] ?? 0;

if(!$id){
    echo json_encode(["status"=>"erro"]);
    exit;
}

$sql = "DELETE FROM inspecao_extintores WHERE id = ?";
$stmt = $pdo->prepare($sql);
    registrarLog(
        $pdo,
        $usuarioId,
        $nome,
        "DELETE",
        "Apontamentos - Inspeção de extintores",
        "deletou uma inspeção de extintor"
    );
if($stmt->execute([$id])){
    echo json_encode(["status"=>"ok"]);
} else {
    echo json_encode(["status"=>"erro"]);
}