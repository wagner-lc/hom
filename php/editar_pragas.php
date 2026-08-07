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
    $imagem = $_POST['imagem'] ?? '';
    if (isset($_FILES['editFotoPragas']) && $_FILES['editFotoPragas']['error'] === UPLOAD_ERR_OK) {
        $nomeTmp = $_FILES['editFotoPragas']['tmp_name'];
        $extensao = pathinfo($_FILES['editFotoPragas']['name'], PATHINFO_EXTENSION);
        $nomeSeguro = uniqid('img_', true) . '.' . $extensao;
        $caminhoFinal = __DIR__ . '/../imagens/pragas/' . $nomeSeguro;

        $stmt = $pdo->prepare("SELECT imagem FROM pragas WHERE id =?");
        $stmt->execute([$id]);
        $fotoAntiga = $stmt->fetch(PDO::FETCH_ASSOC);

        
        if (!empty($fotoAntiga["imagem"])) {

            $caminhoAntigo = __DIR__ . '/../' . $fotoAntiga["imagem"];

            if (file_exists($caminhoAntigo)) {
                unlink($caminhoAntigo);
            }

        }

        if (move_uploaded_file($nomeTmp, $caminhoFinal)) {
            $imagem = 'imagens/pragas/' . $nomeSeguro;
        }
    }

/*Teste
    var_dump($checkOld);
    exit;
*/    

    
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

    $sql = "UPDATE pragas SET data = ?, tipo = ?, motivo = ?, local = ?, empresa = ?, obs = ? , imagem = ?";
    $params = [$data, $tipo, $motivo, $local, $empresa, $obs, $imagem, $id];

    $sql .= " WHERE id = ?";

    // Executar a atualização
    $stmt = $pdo->prepare($sql);

    if (!$stmt->execute($params)) {
        throw new Exception('Erro ao atualizar no banco de dados');
    }

    if ($stmt->rowCount() > 0) {
        $response['success'] = true;
        $response['message'] = "Inspeção atualizada.";
    } else {
        $response['success'] = false;
        $response['message'] = "Nenhum registo foi alterado.";
    }

    if ($stmt->rowCount() > 0){ //Caso usuário entre e não edite nada.
    registrarLog(
        $pdo,
        $usuarioId,
        $nome,
        "UPDATE",
        "Pragas",
        "editou uma inspeção de pragas."
    );
    }


} catch (PDOException $e) {
    $response['error'] = 'Erro no banco de dados: ' . $e->getMessage();
} catch (Exception $e) {
        echo json_encode([
        "success" => false, 
        "message" => $e->getMessage()
    ]);
}
echo json_encode($response);
