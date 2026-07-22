<?php
header ('Content-Type: application/json');
require 'conexao.php';

try{

    $stmt = $pdo->query(
        "SELECT id, data_criacao, local, recado FROM fast_recados ORDER BY data_criacao DESC"
    );

    $dados = $stmt->fetchAll(PDO::FETCH_ASSOC);

    echo json_encode([
        'sucesso' => true,
        'dados' => $dados
    ]);

}

catch(Exception $e){
    echo json_encode([
        'sucesso' => false,
        'erro' => $e -> getMessage()
    ]);
}
?>

