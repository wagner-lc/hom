<?php
header('Content-Type: application/json');
require_once 'conexao.php'; 
require 'log.php'; // ← ADICIONADO
session_start();

$nome = $_SESSION['usuario_nome'] ?? '';
$usuarioId = $_SESSION['usuario_id'] ?? 0;

$dados = json_decode(file_get_contents("php://input"), true);

if (!isset($dados['id'])) {
    echo json_encode(['sucesso' => false, 'erro' => 'ID não fornecido']);
    exit;
}

$id = $dados['id'];

try {
    // 1. Excluir registros do histórico
    $stmtHistorico = $pdo->prepare("DELETE FROM historico_tarefas WHERE tarefa_id = ?");
    $stmtHistorico->execute([$id]);

    
    // 2. Buscar o caminho da imagem
    $stmtImagem = $pdo->prepare("SELECT imagem FROM tarefas WHERE id = ?");
    $stmtImagem->execute([$id]);
    $tarefa = $stmtImagem->fetch(PDO::FETCH_ASSOC);
    

    if ($tarefa && !empty($tarefa['imagem'])) {
        $caminhoImagem = __DIR__ . '/../' . $tarefa['imagem'];
        if (file_exists($caminhoImagem)) {
            unlink($caminhoImagem);
        }
    }

    // 3. Excluir a tarefa do banco
    $stmtTarefa = $pdo->prepare("DELETE FROM tarefas WHERE id = ?");

    registrarLog(
        $pdo,
        $usuarioId,
        $nome,
        "DELETE",
        "Tarefas",
        "Removeu tarefa ID $id"
    );
    if ($stmtTarefa->execute([$id])) {
        echo json_encode(['sucesso' => true]);
    } 
    else {
        echo json_encode(['sucesso' => false, 'erro' => 'Erro ao excluir tarefa do banco']);
    }

} catch (PDOException $e) {
    echo json_encode(['sucesso' => false, 'erro' => 'Erro: ' . $e->getMessage()]);
}

?>
