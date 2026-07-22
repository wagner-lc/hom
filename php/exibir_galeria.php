<?php
header('Content-Type: application/json');

// Conecta com o banco
$host = 'sql206.infinityfree.com';
$db   = 'if0_38735832_gatman';
$user = 'if0_38735832';
$pass = 'Mclaren0000007';  // Corrigir aqui com sua senha real
$charset = 'utf8mb4';

$dsn = "mysql:host=$host;dbname=$db;charset=$charset";
$options = [
    PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
];

try {
    $pdo = new PDO("mysql:host=$host;dbname=$db;charset=utf8mb4", $user, $pass, [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION
    ]);
} catch (PDOException $e) {
    echo json_encode(["status"=>"erro","msg"=>$e->getMessage()]);
    exit;
}

$stmt = $pdo->query("SELECT * FROM galeria ORDER BY data DESC, criado_em DESC");
$galeria = $stmt->fetchAll(PDO::FETCH_ASSOC);

echo json_encode(["status"=>"sucesso","dados"=>$galeria]);
