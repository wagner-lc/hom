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
$status = $_POST['status'] ?? '';
$manutencao = $_POST['manutencao'] ?? '';
$temperatura = $_POST['temperatura'] ?? '';
$outroManutencao = $_POST['outroManutencao'] ?? '';
$obs = $_POST['obs'] ?? '';
$imagem = $_POST['imagem'] ?? '';
$removerImagem = $_POST['removerImagem'] ?? '0';

    if ($removerImagem === '1') {

        $caminhoAntigo = '';

        if (!empty($imagemAntiga)) {
            $caminhoAntigo = __DIR__ . '/../' . $imagemAntiga;
        }

        if ($removerImagem === '1') {

            if (!empty($imagemAntiga)) {

                $caminhoAntigo = __DIR__ . '/../' . $imagemAntiga;

                if (file_exists($caminhoAntigo)) {
                    unlink($caminhoAntigo);
                }
            }

            $imagem = '';
        }
    }
    
    if (isset($_FILES['editFotoMaquinas']) && $_FILES['editFotoMaquinas']['error'] === UPLOAD_ERR_OK) {
        $nomeTmp = $_FILES['editFotoMaquinas']['tmp_name'];
        $extensao = pathinfo($_FILES['editFotoMaquinas']['name'], PATHINFO_EXTENSION);
        $nomeSeguro = uniqid('img_', true) . '.' . $extensao;
        $caminhoFinal = __DIR__ . '/../imagens/maquinas/' . $nomeSeguro;

        $stmt = $pdo->prepare("SELECT imagem FROM maquinas WHERE id =?");
        $stmt->execute([$id]);
        $fotoAntiga = $stmt->fetch(PDO::FETCH_ASSOC);

        if (!empty($fotoAntiga["imagem"])) {

            $caminhoAntigo = __DIR__ . '/../' . $fotoAntiga["imagem"];

            if (file_exists($caminhoAntigo)) {
                unlink($caminhoAntigo);
            }

        }
        if (move_uploaded_file($nomeTmp, $caminhoFinal)) {
            $imagem = 'imagens/maquinas/' . $nomeSeguro;
        }
    }
/* Preparar/selecionar dados */
if ($acao == "buscar") {
    try {
        $stmt = $pdo->prepare ("SELECT data, status, manutencao, temperatura, observacoes, usuario, imagem FROM maquinas WHERE id=?");
        $stmt->execute([$id]);
        $maquinas = $stmt->fetch(PDO::FETCH_ASSOC);
    } catch (PDOException $e) {
        $response['error'] = 'Erro no bando de dados: ' . $e->getMessage();
    } catch (Exception $e) {
        $response['error'] = $e->getMessage();
    }

    echo json_encode([
        'success' => true,
        'dados' => ($maquinas)
    ]);
    exit;
}


/* Update de dados */
if ($acao == "editar") {
    try{
        /*Deleta o arquivo do banco ao remover imagem */
        $stmt = $pdo->prepare ("SELECT imagem FROM maquinas WHERE id=?");
        $stmt->execute([$id]);
        $maquinas = $stmt->fetch(PDO::FETCH_ASSOC);
        if (!empty($maquinas['imagem'])) {
            $caminho = __DIR__ . "/../" . $maquinas['imagem'];
        }
        if (file_exists($caminho)) {
            unlink($caminho);
        }

        $sql = "UPDATE maquinas SET data = ?, status = ?, manutencao = ?, temperatura = ?, usuario = ?, observacoes = ?, imagem = ?";
        $params= [$data, $status, $manutencao, $temperatura, $nome, $obs, $imagem, $id];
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
            "Apontamentos - Manutenção de máquinas",
            "editou uma manutenção de máquinas."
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
