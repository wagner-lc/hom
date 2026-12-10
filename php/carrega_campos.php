<?php
require_once 'conexao.php';

header('Content-Type: application/json');

try {
    $stmt = $pdo->query("SELECT * FROM campos ORDER BY data_atualizacao DESC");
    $campos = $stmt->fetchAll(PDO::FETCH_ASSOC);
    
    echo json_encode([
        'success' => true,
        'campos' => $campos
    ]);
} catch (PDOException $e) {
    echo json_encode([
        'success' => false,
        'message' => 'Erro ao carregar campos: ' . $e->getMessage()
    ]);
}
?>