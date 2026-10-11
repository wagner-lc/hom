
<?php
session_start();

require "conexao.php";

header("Content-Type: application/json; charset=utf-8");

$pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

// Verificar se existe usuário autenticado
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
    // Verificar qual preferência foi enviada
    if (isset($_POST["theme"])) {
        $theme = $_POST["theme"];

        if (!in_array($theme, ["light", "dark"], true)) {
            http_response_code(400);
            echo json_encode([
                "status" => "erro",
                "mensagem" => "Tema inválido."
            ]);
            exit;
        }

        $stmt = $pdo->prepare("
            UPDATE user_preferences
            SET theme = ?, updated_at = NOW()
            WHERE user_id = ?
        ");

        $stmt->execute([$theme, $userId]);

    } elseif (isset($_POST["language"])) {
        $language = $_POST["language"];

        if (!in_array($language, ["pt", "en", "es"], true)) {
            http_response_code(400);
            echo json_encode([
                "status" => "erro",
                "mensagem" => "Idioma inválido."
            ]);
            exit;
        }

        $stmt = $pdo->prepare("
            UPDATE user_preferences
            SET language = ?, updated_at = NOW()
            WHERE user_id = ?
        ");

        $stmt->execute([$language, $userId]);

    } else {
        http_response_code(400);
        echo json_encode([
            "status" => "erro",
            "mensagem" => "Nenhuma preferência foi enviada."
        ]);
        exit;
    }

    // Verificar se o usuário já possui preferências cadastradas
    if ($stmt->rowCount() === 0) {
        $stmt = $pdo->prepare("
            SELECT user_id
            FROM user_preferences
            WHERE user_id = ?
        ");

        $stmt->execute([$userId]);

        if (!$stmt->fetchColumn()) {
            $stmt = $pdo->prepare("
                INSERT INTO user_preferences
                    (user_id, language, theme, updated_at)
                VALUES (?, 'pt', 'light', NOW())
            ");

            $stmt->execute([$userId]);
        }
    }

    echo json_encode(["status" => "ok"]);

} catch (PDOException $e) {
    error_log("Erro ao salvar preferências: " . $e->getMessage());

    http_response_code(500);
    echo json_encode([
        "status" => "erro",
        "mensagem" => "Não foi possível salvar a preferência."
    ]);
}
