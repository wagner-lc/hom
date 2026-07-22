<?php

header('Content-Type: application/json');
require 'conexao.php';

session_start();
require_once 'log.php';

$usuarioId = $_SESSION['usuario_id'] ?? 0;
$usuario = $_SESSION['usuario_nome'] ?? 'Desconhecido';

// RECEBE O ID ENVIADO PELO FETCH
// FormData + method POST = $_POST ou seja SEMPRE IGUAL AO method: "POST" no js
$id = $_POST['id'] ?? 0;

try{

    // VALIDAÇÃO BÁSICA
    if(empty($id)){
        throw new Exception("ID não informado.");
    }

    // EXCLUI O RECADO
    // DELETE nunca recebe colunas
    // Sempre: DELETE FROM tabela WHERE condição
    //NUNCA FAZER prepare("DELETE id, local, recado, data_criacao FROM fast_recados WHERE id=:id");
    $stmt = $pdo->prepare("
        DELETE FROM fast_recados
        WHERE id = :id
    "); 

    // ASSOCIA O :id DA QUERY COM A VARIÁVEL $id
    $stmt->bindParam(':id', $id, PDO::PARAM_INT);

    // EXECUTA A QUERY
    // MUITO COMUM ESQUECER ESTA LINHA 😂
    $stmt->execute();
/*
    registrarLog(
        $usuarioId,
        "Fast",
        "Excluiu um recado"
    );
*/
    echo json_encode([
        'sucesso' => true,
        'mensagem' => 'Recado excluído com sucesso!'
    ]);

}
catch(Exception $e){

    echo json_encode([
        'sucesso' => false,
        'erro' => $e->getMessage()
    ]);

}
?>
