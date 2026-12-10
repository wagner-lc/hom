<?php

require_once "conexao.php";
session_start();
require_once "log.php";
$usuarioId = $_SESSION['usuario_id'] ?? 0;
$nome = $_SESSION['usuario_nome'] ?? 'Desconhecido';

header("Content-Type: application/json");

try {

    $dados = json_decode(file_get_contents("php://input"), true);

    $alteracoes = $dados["alteracoes"] ?? [];

    if(empty($alteracoes)){
        echo json_encode(["success"=>false,"message"=>"Nada para salvar"]);
        exit;
    }

foreach($alteracoes as $a){

    $id = intval($a["id"]);
    $coluna = $a["coluna"];
    $valorNovo = $a["valor"];

    $permitidas = [
        "identificacao",
        "tipo",
        "shaking",
        "selo",
        "pressao",
        "recarga",
        "manutencao",
        "proxima_manutencao"
    ];

    if(!in_array($coluna,$permitidas)) continue;

    // 1️⃣ Buscar valor antigo
    $stmtOld = $pdo->prepare("SELECT $coluna FROM extintores WHERE id = :id");
    $stmtOld->execute([":id"=>$id]);
    $valorAntigo = $stmtOld->fetchColumn();

    // Se não mudou, ignora
    if($valorAntigo == $valorNovo) continue;

    // 2️⃣ Atualizar
    $stmt = $pdo->prepare("
        UPDATE extintores
        SET $coluna = :valor
        WHERE id = :id
    ");

    $stmt->execute([
        ":valor"=>$valorNovo,
        ":id"=>$id
    ]);

    // 3️⃣ Registrar log detalhado
    registrarLog(
        $pdo,
        $usuarioId,
        $nome,
        "UPDATE",
        "Apontamentos - Inspeção de extintores",
        "editou '$coluna' do extintor ID $id de '$valorAntigo' para '$valorNovo'."
    );
}

    echo json_encode(["success"=>true,"message"=>"Alterações salvas"]);

}
catch(Exception $e){

    echo json_encode([
        "success"=>false,
        "message"=>$e->getMessage()
    ]);

}
