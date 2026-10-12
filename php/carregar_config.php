
<?php
session_start();

require "conexao.php";

header("Content-Type: application/json; charset=utf-8");

$pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

$userId = $_SESSION["usuario_id"] ?? null;

if (!$userId) {
    http_response_code(401);

    echo json_encode([
        "status" => "erro",
        "mensagem" => "Usuário não autenticado."
    ]);

    exit;
}

try {
    $stmt = $pdo->prepare("
        SELECT theme
        FROM user_preferences
        WHERE user_id = ?
        LIMIT 1
    ");

    $stmt->execute([$userId]);

    $tema = $stmt->fetchColumn();

    // Se não existir preferência, utilizar o tema claro
    if ($tema === false) {
        $tema = "light";
    }

    // Garantir que o valor retornado seja válido
    if (!in_array($tema, ["light", "dark"], true)) {
        $tema = "light";
    }

    echo json_encode([
        "status" => "ok",
        "theme" => $tema
    ]);

} catch (PDOException $e) {
    error_log("Erro ao carregar tema: " . $e->getMessage());

    http_response_code(500);

    echo json_encode([
        "status" => "erro",
        "mensagem" => "Não foi possível carregar o tema."
    ]);
}
