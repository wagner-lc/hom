<?php
$host = 'localhost';
$dbname = 'gatman';
$user = 'root';
$pass = "";

// Conexão com PDO
try {
    
    $pdo = new PDO("mysql:host=$host;dbname=$dbname;charset=utf8", $user, $pass);
    $pdo->setAttribute(PDO::MYSQL_ATTR_INIT_COMMAND, "SET NAMES 'utf8mb4'");
} catch (PDOException $e) {
    if (defined('HOM_STATUS_CHECK')) {
        throw $e;
    }
    error_log('HOM: falha na conexão com o banco de dados: ' . $e->getMessage());
    die("Erro na conexão: " . $e->getMessage());
}
?>
