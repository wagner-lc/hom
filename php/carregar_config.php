
<?php
session_start();

require "conexao.php";
require_once __DIR__ . "/garantir_preferencia_sons.php";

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
    garantirPreferenciaSons($pdo);
    $stmt = $pdo->prepare("
        SELECT theme, color_palette, sounds_enabled
        FROM user_preferences
        WHERE user_id = ?
        LIMIT 1
    ");

    $stmt->execute([$userId]);

    $preferencias = $stmt->fetch(PDO::FETCH_ASSOC);

    // Valores padrão caso o usuário ainda não tenha preferências
    $tema = $preferencias["theme"] ?? "light";
    $paleta = $preferencias["color_palette"] ?? "verde";
    $sonsHabilitados = (int) ($preferencias["sounds_enabled"] ?? 1) === 1;

    // Validar o tema
    if (!in_array($tema, ["light", "dark"], true)) {
        $tema = "light";
    }

    // Validar a paleta
    $paletasPermitidas = [
        "verde",
        "azul",
        "vermelho",
        "roxo",
        "laranja",
        "cinza",
        "amarelo"
    ];

    if (!in_array($paleta, $paletasPermitidas, true)) {
        $paleta = "verde";
    }

    echo json_encode([
        "status" => "ok",
        "theme" => $tema,
        "color_palette" => $paleta,
        "sounds_enabled" => $sonsHabilitados
    ]);

} catch (PDOException $e) {
    error_log(
        "Erro ao carregar configurações: " . $e->getMessage()
    );

    http_response_code(500);

    echo json_encode([
        "status" => "erro",
        "mensagem" => "Não foi possível carregar as configurações."
    ]);
}
