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
$tipo = $_POST['tipo'] ?? '';
$local = $_POST['local'] ?? '';
$motivo = $_POST['motivo'] ?? '';
$obs = $_POST['obs'] ?? '';
$imagem = $_POST['imagem'] ?? '';

    if (isset($_FILES['editFotoElevadores']) && $_FILES['editFotoElevadores']['error'] === UPLOAD_ERR_OK) {
        $nomeTmp = $_FILES['editFotoElevadores']['tmp_name'];
        $extensao = pathinfo($_FILES['editFotoElevadores']['name'], PATHINFO_EXTENSION);
        $nomeSeguro = uniqid('img_', true) . '.' . $extensao;
        $caminhoFinal = __DIR__ . '/../imagens/elevadores/' . $nomeSeguro;

        $stmt = $pdo->prepare("SELECT imagem FROM elevadores WHERE id =?");
        $stmt->execute([$id]);
        $fotoAntiga = $stmt->fetch(PDO::FETCH_ASSOC);

        if (!empty($fotoAntiga["imagem"])) {

            $caminhoAntigo = __DIR__ . '/../' . $fotoAntiga["imagem"];

            if (file_exists($caminhoAntigo)) {
                unlink($caminhoAntigo);
            }

        }
        if (move_uploaded_file($nomeTmp, $caminhoFinal)) {
            $imagem = 'imagens/elevadores/' . $nomeSeguro;
        }
    }
/* Preparar/selecionar dados */
if ($acao == "buscar") {
    try {
        $stmt = $pdo->prepare ("SELECT data, tipo, local, motivo, obs, imagem FROM elevadores WHERE id=?");
        $stmt->execute([$id]);
        $elevadores = $stmt->fetch(PDO::FETCH_ASSOC);
    } catch (PDOException $e) {
        $response['error'] = 'Erro no banco de dados: ' . $e->getMessage();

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
        /*Deleta o arquivo do banco ao remover imagem */
        $stmt = $pdo->prepare ("SELECT imagem FROM elevadores WHERE id=?");
        $stmt->execute([$id]);
        $elevadores = $stmt->fetch(PDO::FETCH_ASSOC);
        if (!empty($elevadores['imagem'])) {
            $caminho = __DIR__ . "/../" . $elevadores['imagem'];
        }
        if (file_exists($caminho)) {
            unlink($caminho);
        }

        $sql = "UPDATE elevadores SET data = ?, tipo = ?, local = ?, motivo = ?, obs = ?, imagem = ?";
        $params= [$data, $tipo, $local, $motivo, $obs, $imagem, $id];
        $sql .= " WHERE id = ?";

        $stmt = $pdo->prepare($sql);
/*Teste
    var_dump($params);
    exit;*/
    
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
            "Apontamentos - Manutenção de elevadores",
            "editou uma manutenção de elevadores."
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
