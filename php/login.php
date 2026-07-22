<?php
session_start();
require_once "conexao.php";
require 'log.php'; // ← ADICIONADO
$usuario = $_POST['usuario'];
$senha = $_POST['senha'];

$sql = "SELECT * FROM usuarios WHERE usuario = :usuario AND ativo = 1";
$stmt = $pdo->prepare($sql);
$stmt->bindParam(':usuario', $usuario);
$stmt->execute();

$usuarioData = $stmt->fetch(PDO::FETCH_ASSOC);

if ($usuarioData && password_verify($senha, $usuarioData['senha'])) {

    $_SESSION['usuario_id'] = $usuarioData['id'];
    $_SESSION['usuario_nome'] = $usuarioData['nome'];
    $_SESSION['nivel_acesso'] = $usuarioData['nivel_acesso'];

    // 👇 CRIA VARIÁVEIS
    $usuarioId = $usuarioData['id'];
    $nome = $usuarioData['nome'];

    // 👇 REGISTRA LOG ANTES DO REDIRECT
    registrarLog(
        $pdo,
        $usuarioId,
        $nome,
        "LOGIN",
        "Sistema",
        "fez login no sistema"
    );

    header("Location: ../manutencoes.php");
    exit();
    
} else {
    echo "Usuário ou senha inválidos!";
}
?>
