<?php

header('Content-Type: application/json');
require 'conexao.php';
session_start();
require_once 'log.php';
$usuarioId = $_SESSION['usuario_id'] ?? '';
$nome = $_SESSION['usuario_nome'] ?? 'Desconhecido';


    // Recebe POST
    $id = $_POST['id'] ?? '';
    $data = $_POST['data'] ?? '';
    $tipo = $_POST['tipo'] ?? '';
    $motivo = $_POST['motivo'] ?? '';
    $local = $_POST['local'] ?? '';
    $empresa = $_POST['empresa'] ?? '';
    $obs = $_POST['obs'] ?? '';
    var_dump($id);
    exit;
    


/*
    $stmt = $pdo->prepare("SELECT data, tipo, motivo, local, empresa, obs FROM pragas WHERE id =?");
    echo "prepare ok";
    exit;

    
/*    
    // Valida
    if (empty($data)) {
        $data = date('Y-m-d');
    }

    if (empty($tipo)) {
        echo json_encode([
            "success" => false, 
            "message" => "Tipo de inspeção é obrigatório."
        ]);
        exit;
    }

try {
    $stmt = $pdo->prepare("SELECT data = ?, tipo = ?, motivo = ?, local = ?, empresa = ?, obs = ? FROM pragas WHERE id = ?  ")
    $params [$data, $tipo, $motivo, $local, $empresa, $obs] = $id;
    $stmt = $pdo->execute([$id]);
    $pragas = $stmt->fetch(PDO::FETCH_ASSOC);    











/*
    $sql = "UPDATE pragas SET data = ?, tipo = ?, motivo = ?, local = ?, empresa = ?, obs = ?";
    $params = [$data, $tipo, $motivo, $local, $empresa, $obs, $id];

    $sql .= " WHERE id = ?";
    $params[] = $id;

    // Executar a atualização
    $stmt = $pdo->prepare($sql);
    if (!$stmt->execute($params)) {
        throw new Exception('Erro ao atualizar no banco de dados');
    }

    $response['sucesso'] = true;
    $response['mensagem']="Inspeção atualizada.";

    if ($stmt->rowCount() > 0){ //Caso usuário entre e não edite nada.
    registrarLog(
        $pdo,
        $usuarioId,
        $nome,
        "UPDATE",
        "Manutenções",
        "editou uma inspeção de pragas."
    );
    }


} catch (PDOException $e) {
    $response['erro'] = 'Erro no banco de dados: ' . $e->getMessage();
} catch (Exception $e) {
        echo json_encode([
        "success" => false, 
        "message" => $e->getMessage()
    ]);*/

