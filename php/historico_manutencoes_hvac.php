<?php

require_once "conexao.php";

header("Content-Type: application/json; charset=utf-8");

try {

    $stmt = $pdo->query("
        SELECT
            id,
            data,
            local,
            manutencao,
            tecnico,
            usuario,
            obs,
            imagem

        FROM manutencoes_hvac

        ORDER BY data DESC, id DESC
    ");

    $dados = $stmt->fetchAll(PDO::FETCH_ASSOC);

    echo json_encode([
        "success" => true,
        "dados" => $dados
    ], JSON_UNESCAPED_UNICODE);

} catch (Throwable $e) {

    http_response_code(500);

    echo json_encode([
        "success" => false,
        "message" => $e->getMessage()
    ], JSON_UNESCAPED_UNICODE);

}

?>