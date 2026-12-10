<?php
require 'conexao.php';

try {
    $stmt = $pdo->prepare("
        SELECT local, COALESCE(subitem, item_type) AS item
        FROM quartos_itens
        WHERE status = 'manutenção necessária'
        ORDER BY local, item
    ");
    $stmt->execute();
    $pendencias = $stmt->fetchAll(PDO::FETCH_ASSOC);

    echo json_encode(['success' => true, 'pendencias' => $pendencias]);
    exit;

} catch (PDOException $e) {
    echo json_encode(['success' => false, 'message' => 'Erro ao buscar pendências.']);
    exit;
}
