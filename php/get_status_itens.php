<?php
//Busca status para prencher modal de inspeção

header('Content-Type: application/json');
require 'conexao.php';

try {
    if (empty($_GET['quarto_id'])) {
        throw new Exception("quarto_id não fornecido");
    }

    $quartoId = (int)$_GET['quarto_id'];

    $stmt = $pdo->prepare("
        SELECT local, item_type, subitem, status
        FROM quartos_itens
        WHERE quarto_id = :quarto_id
    ");
    $stmt->execute([':quarto_id' => $quartoId]);
    $itens = $stmt->fetchAll(PDO::FETCH_ASSOC);

    echo json_encode(['success' => true, 'itens' => $itens]);

} catch (Exception $e) {
    echo json_encode(['success' => false, 'message' => $e->getMessage()]);
}
