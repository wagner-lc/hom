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
$obs = $_POST['obs'] ?? '';
$outraEmpresa = $_POST['outraEmpresa'] ?? '';
$mudancas = $_POST['mudancas'] ?? 'nao';

$usuarioLogado = $_SESSION['usuario_nome'] ?? 'Desconhecido';

/*
REGRAS:
manutencao → nome do usuário logado
100Fogo → texto fixo
outra → texto digitado*/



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
        'dados' => ($inspecao_extintores)
    ]);
    exit;
}


/* Update de dados */
if ($acao == "editar") {
    try{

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
        $sql = "UPDATE inspecao_extintores SET data = ?, feito_por = ?, mudancas = ?, observacao = ?";
        $params= [$data, $feitoPorFinal, $mudancas, $obs, $id];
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
