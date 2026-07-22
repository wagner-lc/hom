<?php
require_once "conexao.php";
session_start();
require_once "log.php";
require_once "helpers.php";

header("Content-Type: application/json");

$usuarioId = $_SESSION['usuario_id'] ?? 0;
$nome = $_SESSION['usuario_nome'] ?? 'Desconhecido';

try {
    
    $maquina = $_POST['maquina'] ?? '';  
    $temperatura = $_POST['temperatura'] ?? '';
    $data = $_POST['data'] ?? '';
    $status = $_POST['status'] ?? '';
    $manutencao = $_POST['manutencao'] ?? '';
    $obs = $_POST['obs'] ?? '';

    if (empty(trim($maquina)) || empty(trim($data)) || empty(trim($status))) {
        echo json_encode([
            "success" => false,
            "message" => "Preencha todos os campos obrigatórios"
        ]);
        exit;
    }

    $stmt = $pdo->prepare("
        INSERT INTO maquinas (maquina, data, temperatura, status, manutencao, usuario, observacoes)
        VALUES (:maquina, :data, :temperatura, :status, :manutencao, :usuario, :observacoes)
    ");

    $stmt->execute([
        ':maquina' => $maquina,
        ':temperatura' => $temperatura,
        ':data' => $data,
        ':status' => $status,
        ':manutencao' => $manutencao,
        ':usuario' => $nome,
        ':observacoes' => $obs
    ]);
    
    $maquinaBonita = nomeBonitoMaquina($maquina);
    $statusBonito = nomeBonitoStatus($status);

    registrarLog(
        $pdo,
        $usuarioId,
        $nome,
        "CREATE",
        "Apontamentos - Inspeção de máquinas",
        "criou uma inspeção de $maquinaBonita com status $statusBonito."
    );

    echo json_encode([
        "success" => true, 
        "message" => "Inspeção salva!"
    ]);

} catch (Exception $e) {
    echo json_encode([
        "success" => false, 
        "message" => $e->getMessage()
    ]);
}
?>