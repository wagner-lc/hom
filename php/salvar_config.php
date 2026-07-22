<?php
session_start();
require "conexao.php";
$pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION); //Logs

// Carregar preferências do usuário logado
$user_id = $_SESSION['usuario_id'] ?? null;

if ($user_id) {
    $stmt = $pdo->prepare("SELECT language, theme FROM user_preferences WHERE user_id = ?");
    $stmt->execute([$user_id]);
    $userPref = $stmt->fetch(PDO::FETCH_ASSOC);

    // Se não existir, cria a linha
    if (!$userPref) {
        $stmt = $pdo->prepare("INSERT INTO user_preferences (user_id, language, theme, updated_at) VALUES (?, 'pt', 'light', NOW())");
        $stmt->execute([$user_id]);
        $userPref = ["language" => "pt", "theme" => "light"];
    }
}


// Carregar ou criar registro
$stmt = $pdo->prepare("SELECT language, theme FROM user_preferences WHERE user_id = ?");
$stmt->execute([$user_id]);
$userPref = $stmt->fetch(PDO::FETCH_ASSOC);

if (!$userPref) {
    $stmt = $pdo->prepare("INSERT INTO user_preferences (user_id, language, theme) VALUES (?, 'pt', 'light')");
    $stmt->execute([$user_id]);
}

if (isset($_POST["language"])) {
    $stmt = $pdo->prepare("UPDATE user_preferences SET language = ?, updated_at = NOW() WHERE user_id = ?");
	$stmt->execute([$_POST["language"], $user_id]);

}

if (isset($_POST["theme"])) {
    $stmt = $pdo->prepare("UPDATE user_preferences SET theme = ?, updated_at = NOW() WHERE user_id = ?");
	$stmt->execute([$_POST["theme"], $user_id]);

}

echo json_encode(["status" => "ok"]);
