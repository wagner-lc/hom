<?php

header('Content-Type: application/json; charset=utf-8');

require_once 'conexao.php';

session_start();

require_once 'log.php';

try {

    $sql = "
        SELECT
            id,
            andar,
            setor,
            item,
            status,
            modelo,
            observacoes,
            data_manutencao,
            data_inspecao,
            usuario
        FROM seguranca
        ORDER BY data_inspecao DESC
    ";

    $stmt = $pdo->prepare($sql);
    $stmt->execute();

    $dados = $stmt->fetchAll(PDO::FETCH_ASSOC);

    echo json_encode([
        'sucesso' => true,
        'dados' => $dados
    ]);

} catch (PDOException $e) {

    echo json_encode([
        'sucesso' => false,
        'mensagem' => 'Erro ao carregar o histórico.',
        'erro' => $e->getMessage()
    ]);
}