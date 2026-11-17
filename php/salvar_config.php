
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
    // Identificar a preferência enviada
    $preferenciasPermitidas = [
        "theme" => ["light", "dark"],
        "language" => ["pt", "en", "es"],
        "color_palette" => [
            "verde",
            "azul",
            "vermelho",
            "roxo",
            "laranja",
            "cinza",
            "amarelo"
        ],
        "sounds_enabled" => ["0", "1"]
    ];

    $campo = null;
    $valor = null;

    foreach ($preferenciasPermitidas as $nomeCampo => $valoresPermitidos) {
        if (isset($_POST[$nomeCampo])) {
            // Impede que duas preferências sejam enviadas juntas
            if ($campo !== null) {
                http_response_code(400);
                echo json_encode([
                    "status" => "erro",
                    "mensagem" => "Envie uma preferência por vez."
                ]);
                exit;
            }

            $campo = $nomeCampo;
            $valor = $_POST[$nomeCampo];

            if (
                !is_string($valor) ||
                !in_array($valor, $valoresPermitidos, true)
            ) {
                http_response_code(400);
                echo json_encode([
                    "status" => "erro",
                    "mensagem" => "Valor de preferência inválido."
                ]);
                exit;
            }
        }
    }

    if ($campo === null) {
        http_response_code(400);
        echo json_encode([
            "status" => "erro",
            "mensagem" => "Nenhuma preferência foi enviada."
        ]);
        exit;
    }

    // Verificar se o usuário já possui preferências
    $stmt = $pdo->prepare("
        SELECT user_id
        FROM user_preferences
        WHERE user_id = ?
        LIMIT 1
    ");

    $stmt->execute([$userId]);
    $usuarioExiste = $stmt->fetchColumn();

    if ($usuarioExiste) {
        // O nome da coluna só pode vir da lista permitida acima
        $sql = "
            UPDATE user_preferences
            SET {$campo} = ?, updated_at = NOW()
            WHERE user_id = ?
        ";

        $stmt = $pdo->prepare($sql);
        $stmt->execute([$valor, $userId]);

    } else {
        // Criar preferências iniciais, respeitando a escolha enviada
        $idioma = "pt";
        $tema = "light";
        $paleta = "verde";

        if ($campo === "language") {
            $idioma = $valor;
        } elseif ($campo === "theme") {
            $tema = $valor;
        } elseif ($campo === "color_palette") {
            $paleta = $valor;
        }
        $sonsHabilitados = $campo === "sounds_enabled" ? (int) $valor : 1;

        $stmt = $pdo->prepare("
            INSERT INTO user_preferences
                (user_id, language, theme, color_palette, sounds_enabled, updated_at)
            VALUES (?, ?, ?, ?, ?, NOW())
        ");

        $stmt->execute([
            $userId,
            $idioma,
            $tema,
            $paleta,
            $sonsHabilitados
        ]);
    }

    echo json_encode([
        "status" => "ok",
        "preferencia" => $campo,
        "valor" => $valor
    ]);

} catch (PDOException $e) {
    error_log(
        "Erro ao salvar preferências do usuário: " . $e->getMessage()
    );

    http_response_code(500);
    echo json_encode([
        "status" => "erro",
        "mensagem" => "Não foi possível salvar a preferência."
    ]);
}
