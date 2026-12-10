<?php
header('Content-Type: application/json');
require_once __DIR__ . '/conexao.php';

try {
    // Verifica se a conexão foi estabelecida
    if (!$pdo) {
        throw new Exception("Erro na conexão com o banco de dados");
    }

    // Consulta corrigida - verifique se o nome da tabela está correto (manutencoes ou inspecoes?)
    $stmt = $pdo->query("SELECT id, quarto_id, data_inspecao, observacoes, usuario_nome FROM inspecoes ORDER BY data_inspecao DESC");
    
    if (!$stmt) {
        $error = $pdo->errorInfo();
        throw new Exception("Erro na consulta SQL: " . $error[2]);
    }

    $inspecoes = $stmt->fetchAll(PDO::FETCH_ASSOC);

    // Retorna os dados em formato JSON
    echo json_encode([
        'success' => true,
        'realizadas' => $inspecoes
    ]);

} catch (PDOException $e) {
    echo json_encode([
        'success' => false,
        'erro' => 'Erro PDO: ' . $e->getMessage()
    ]);
} catch (Exception $e) {
    echo json_encode([
        'success' => false,
        'erro' => 'Erro: ' . $e->getMessage()
    ]);
}
?>
