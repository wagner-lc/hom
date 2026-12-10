<?php
require 'conexao.php';

header('Content-Type: application/json');

try {
    $stmt = $pdo->query("SELECT * FROM inspecao_sensores ORDER BY local ASC, data ASC");
    $inspecoes = $stmt->fetchAll(PDO::FETCH_ASSOC);

    echo json_encode(['success' => true, 'dados' => $inspecoes]);

} catch (Exception $e) {
    echo json_encode(['success' => false, 'erro' => $e->getMessage()]);
}
?>
