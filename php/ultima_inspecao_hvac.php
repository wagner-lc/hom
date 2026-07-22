<?php
require 'conexao.php';

header('Content-Type: application/json');

try {
    $local = $_GET['local'] ?? '';
    
    if (empty($local)) {
        throw new Exception('Nome do local não fornecido');
    }

    // Consulta que busca exatamente o local, incluindo " - Gat 2" se necessário
    $stmt = $pdo->prepare("SELECT data, status FROM inspecao_filtros WHERE local = ? ORDER BY data DESC LIMIT 1");
    $stmt->execute([$local]);
    $resultado = $stmt->fetch(PDO::FETCH_ASSOC);

    echo json_encode([
        'success' => true,
        'data' => $resultado['data'] ?? null,
        'status' => $resultado['status'] ?? null
    ]);

} catch (Exception $e) {
    http_response_code(400);
    echo json_encode([
        'success' => false,
        'error' => $e->getMessage()
    ]);
}
?>