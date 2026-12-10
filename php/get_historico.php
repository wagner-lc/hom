<?php
header('Content-Type: application/json');

// Conexão com o banco
$host = 'localhost';
$db   = 'gatman';
$user = 'root';
$pass = '';
$charset = 'utf8mb4';

$dsn = "mysql:host=$host;dbname=$db;charset=$charset";
$options = [
    PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
];

try {
    $pdo = new PDO($dsn, $user, $pass, $options);
} catch (\PDOException $e) {
    echo json_encode(["erro" => "Erro na conexão: " . $e->getMessage()]);
    exit;
}

// Verifica se o ID foi passado
if (!isset($_GET['tarefa_id'])) {
    echo json_encode(["erro" => "ID da tarefa não fornecido"]);
    exit;
}

$tarefa_id = $_GET['tarefa_id'];

// Busca o histórico
$stmt = $pdo->prepare("SELECT nome_tarefa, data_hora, status FROM historico_tarefas WHERE tarefa_id = ? ORDER BY data_hora DESC");
$stmt->execute([$tarefa_id]);
$historico = $stmt->fetchAll();

echo json_encode($historico);
