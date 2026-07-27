<?php

header ('Content-type: application/json');
require 'conexao.php';
session_start();
require_once 'log.php';
$usuarioId = $_SESSION['usuario_id'];
$nome = $_SESSION ['usuario_nome'] ?? 'Desconhecido';

/*Pegar dados do js */
$acao = $_POST['acao'] ?? '';

$id = $_POST['id'] ?? '';
$data = $_POST['data'] ?? '';
$feitoPor = $_POST['feitoPor'] ?? '';
$mudancas = $_POST['mudancas'] ?? '';
$outraEmpresa = $_POST['outraEmpresa'] ?? '';
$obs = $_POST['obs'] ?? '';

/* Preparar/selecionar dados */
if ($acao == "buscar") {
    try {
        $stmt = $pdo->prepare ("SELECT data, feito_por, mudancas, observacao FROM inspecao_extintores WHERE id=?");
        $stmt->execute([$id]);
        $inspecao_extintores = $stmt->fetch(PDO::FETCH_ASSOC);
    } catch (PDOException $e) {
        $response['error'] = 'Erro no bando de dados: ' . $e->getMessage();
    } catch (Exception $e) {
        $response['error'] = $e->getMessage();
    }

    echo json_encode([
        'success' => true,
        'dados' => ($elevadores)
    ]);
    exit;
}


/* Update de dados */
if ($acao == "editar") {
    try{
        $sql = "UPDATE inspecao_extintores SET data = ?, feito_por = ?, mudancas = ?, observacao = ?";
        $params= [$data, $feitoPor, $mudancas, $obs, $id];
        $sql .= " WHERE id = ?";

        $stmt = $pdo->prepare($sql);

        if (!$stmt->execute($params)) {
            throw new Exception('Erro ao atualizar o banco de dados');
        }

        /* Verifica se algum registro foi alterado */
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
            "Apontamentos - Inspenção de extintores",
            "editou uma inspeção de extintores."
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
    exit;
}
