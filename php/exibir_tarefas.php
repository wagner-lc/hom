<?php
header('Content-Type: application/json');
require_once __DIR__ . '/conexao.php';

try {
    $stmt = $pdo->query("
    SELECT t.*, 
        (SELECT data_hora 
         FROM historico_tarefas h 
         WHERE h.tarefa_id = t.id 
         ORDER BY data_hora DESC 
         LIMIT 1) AS ultima_execucao
    FROM tarefas t
    ORDER BY t.data DESC
");

    $tarefas = $stmt->fetchAll(PDO::FETCH_ASSOC);

    $andamento = [];
    $finalizadas = [];

    foreach ($tarefas as $tarefa) {
        if ($tarefa['status'] === 'andamento') {
            $andamento[] = $tarefa;
        } else {
            $finalizadas[] = $tarefa;
        }
    }

    echo json_encode([
        'andamento' => $andamento,
        'finalizadas' => $finalizadas
    ]);
} catch (PDOException $e) {
    echo json_encode(["erro" => $e->getMessage()]);
}
?>

