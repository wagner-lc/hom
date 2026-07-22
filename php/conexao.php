<?php
/*$host = 'sql206.infinityfree.com';
$dbname = 'if0_38735832_gatman';
$user = 'if0_38735832';
$pass = 'Mclaren0000007';*/ 

$host = 'localhost';
$dbname = 'gatman';
$user = 'root';
$pass = '';

// Conexão com PDO
try {
    
    $pdo = new PDO("mysql:host=$host;dbname=$dbname;charset=utf8", $user, $pass);
    $pdo->setAttribute(PDO::MYSQL_ATTR_INIT_COMMAND, "SET NAMES 'utf8mb4'");
} catch (PDOException $e) {
    die("Erro na conexão: " . $e->getMessage());
}
?>