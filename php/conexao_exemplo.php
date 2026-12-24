<?php

$host = 'localhost';
$dbname = 'NOME_DO_BANCO';
$user = 'USUARIO_DO_BANCO';
$pass = 'SUA_SENHA_AQUI';

try {
    $pdo = new PDO(
        "mysql:host=$host;dbname=$dbname;charset=utf8",
        $user,
        $pass
    );

    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

} catch (PDOException $e) {
    die("Erro na conexão: " . $e->getMessage());
}