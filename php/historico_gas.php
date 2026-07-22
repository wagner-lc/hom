<?php
require '../php/conexao.php';

try {
    $sql = "SELECT id, data, gas_gat1, gas_gat2, obs, usuario_nome FROM medicao_gas ORDER BY data DESC";


    $stmt = $pdo->query($sql);
    $dados = $stmt->fetchAll(PDO::FETCH_ASSOC);

    echo json_encode(['success' => true, 'dados' => $dados]);
} catch (Exception $e) {
    echo json_encode(['success' => false, 'message' => $e->getMessage()]);
}
?>
