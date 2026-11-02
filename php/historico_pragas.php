
<?php

header("Content-Type: application/json; charset=utf-8");

require_once "conexao.php";

try {

    $stmt = $pdo->query("
        SELECT *
        FROM pragas
        ORDER BY data DESC, id DESC
    ");

    $dados = $stmt->fetchAll(PDO::FETCH_ASSOC);

    echo json_encode([
        "success" => true,
        "dados" => $dados
    ], JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);

} catch (Throwable $e) {

    error_log("Erro ao carregar histórico de pragas: " . $e->getMessage());

    echo json_encode([
        "success" => false,
        "message" => "Não foi possível carregar o histórico de pragas."
    ], JSON_UNESCAPED_UNICODE);

}
?>
