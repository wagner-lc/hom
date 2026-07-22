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
    $pdo = new PDO($dsn, $user, $pass, $options);
} catch (\PDOException $e) {
    echo json_encode(["sucesso" => false, "erro" => "Erro na conexão: " . $e->getMessage()]);
    exit;
}

// Pega os dados
$dados = json_decode(file_get_contents("php://input"), true);

if (!isset($dados['tarefa_id']) || !isset($dados['resposta'])) {
    echo json_encode(["sucesso" => false, "erro" => "Dados incompletos"]);
    exit;
}

$tarefa_id = $dados['tarefa_id'];
$nome_tarefa = $dados['nome_tarefa'];
$resposta = $dados['resposta'];
$data_hora = date("Y-m-d H:i:s");

// Inserir no histórico
$stmt = $pdo->prepare("SELECT tipo FROM tarefas WHERE id = ?");
$stmt->execute([$tarefa_id]);
$tarefa = $stmt->fetch(PDO::FETCH_ASSOC);
$nomeTarefa = $tarefa ? $tarefa['tipo'] : 'Desconhecida';

$stmt = $pdo->prepare("INSERT INTO historico_tarefas (tarefa_id, nome_tarefa, data_hora, status) VALUES (?, ?, ?, ?)");
$sucesso = $stmt->execute([$tarefa_id, $nomeTarefa, $data_hora, $resposta]);

echo json_encode(['sucesso' => $sucesso]);
?>