<?php
header('Content-Type: application/json');

$host = 'sql206.infinityfree.com';
$db   = 'if0_38735832_gatman';
$user = 'if0_38735832';
$pass = 'Mclaren0000007';  // sua senha
$charset = 'utf8mb4';

$dsn = "mysql:host=$host;dbname=$db;charset=$charset";
$options = [
    PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
];

try {
    $pdo = new PDO($dsn, $user, $pass, $options);
} catch (\PDOException $e) {
    echo json_encode(["erro" => "Erro de conexão: " . $e->getMessage()]);
    exit;
}

$tarefa_id = $_GET['tarefa_id'] ?? null;

if (!$tarefa_id) {
    echo json_encode(["erro" => "ID da tarefa não fornecido"]);
    exit;
}

// Pegar o último registro do histórico
$sql = "SELECT data_hora FROM historico_tarefas WHERE tarefa_id = ? ORDER BY data_hora DESC LIMIT 1";
$stmt = $pdo->prepare($sql);
$stmt->execute([$tarefa_id]);
$resultado = $stmt->fetch();

if ($resultado) {
    echo json_encode(["ultima_execucao" => $resultado['data_hora']]);
} else {
    echo json_encode(["ultima_execucao" => null]);
}
