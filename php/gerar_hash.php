<?php
require_once "conexao.php"; // 🔥 faltava isso

$novaSenha = "R1c@rdo2026";
$hash = password_hash($novaSenha, PASSWORD_DEFAULT);

$stmt = $pdo->prepare("UPDATE usuarios SET senha = :senha WHERE id = :id");
$stmt->execute([
    ':senha' => $hash,
    ':id' => 4
]);

echo "Senha atualizada!";
?>