<?php
require 'conexao.php';
session_start();
require_once "log.php";
$usuarioId = $_SESSION['usuario_id'] ?? 0;
$nome = $_SESSION['usuario_nome'] ?? 'Desconhecido';
$usuarioRegistro = $_SESSION['usuario_nome'] ?? 'Desconhecido';

// Guarda também quem lançou o registro no sistema, separado de "feito_por" (empresa/equipe responsável).
$colunaUsuarioRegistro = $pdo->query("SHOW COLUMNS FROM inspecao_extintores LIKE 'usuario_registro'")->fetch(PDO::FETCH_ASSOC);
if (!$colunaUsuarioRegistro) {
    $pdo->exec("ALTER TABLE inspecao_extintores ADD COLUMN usuario_registro VARCHAR(150) DEFAULT NULL AFTER feito_por");
}

$data = $_POST['data'] ?? '';
$feitoPor = $_POST['feitoPor'] ?? '';
$obs = $_POST['obs'] ?? '';
$outraEmpresa = $_POST['outraEmpresa'] ?? '';
$mudancas = $_POST['mudancas'] ?? 'nao';

$usuarioLogado = $_SESSION['usuario_nome'] ?? 'Desconhecido';

/*
REGRAS:
manutencao → nome do usuário logado
100Fogo → texto fixo
outra → texto digitado*/


if ($feitoPor === "manutencao") {

    $feitoPorFinal = $usuarioLogado;

} elseif ($feitoPor === "100Fogo") {

    $feitoPorFinal = "100 Fogo";

} elseif ($feitoPor === "outra") {

    if (empty($outraEmpresa)) {
        echo json_encode([
            "status" => "erro",
            "mensagem" => "Informe o nome da empresa."
        ]);
        exit;
    }

    $feitoPorFinal = $outraEmpresa;

} else {

    echo json_encode([
        "status" => "erro",
        "mensagem" => "Selecione quem realizou a inspeção."
    ]);
    exit;
}
$sql = "INSERT INTO inspecao_extintores 
        (data, feito_por, usuario_registro, mudancas, observacao)
        VALUES (?, ?, ?, ?, ?)";

$stmt = $pdo->prepare($sql);

    registrarLog(
        $pdo,
        $usuarioId,
        $nome,
        "CREATE",
        "Apontamentos - Inspeção de extintores",
        "criou uma inspeção de extintores."
    );


if ($stmt->execute([$data, $feitoPorFinal, $usuarioRegistro, $mudancas, $obs])) {
    echo json_encode(["status" => "ok"]);
} else {
    echo json_encode(["status" => "erro"]);
}
