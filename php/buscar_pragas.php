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
    $fotoInput = $_POST['imagem'] ?? '';
//    var_dump($id); teste
try{    
    $stmt = $pdo->prepare("SELECT data, tipo, motivo, local, empresa, obs, imagem FROM pragas WHERE id =?");
    $stmt->execute([$id]);
    $pragas = $stmt->fetch(PDO::FETCH_ASSOC);
    


}catch (PDOException $e) {
    $response['error'] = 'Erro no banco de dados: ' . $e->getMessage();
} catch (Exception $e) {
    $response['error'] = $e->getMessage();
}

echo json_encode([
    'success' => true,
    'dados' => ($pragas)
]);