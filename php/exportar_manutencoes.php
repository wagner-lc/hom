<?php
// Conexão com o banco
require_once 'conexao.php';

// Configurações do cabeçalho para forçar o download do arquivo CSV
header('Content-Type: text/csv');
header('Content-Disposition: attachment; filename="manutencoes.csv"');

// Abrindo a saída do arquivo
$output = fopen('php://output', 'w');

// Cabeçalho do CSV
fputcsv($output, ['ID', 'Data', 'Local', 'Tipo', 'Observações', 'Status', 'Imagem']);

// Buscando as manutenções no banco
$stmt = $pdo->query("SELECT id, data, local, tipo, observacoes, status, imagem FROM manutencoes ORDER BY data DESC");
$manutencoes = $stmt->fetchAll(PDO::FETCH_ASSOC);

// Escrevendo os dados no CSV
foreach ($manutencoes as $manutencao) {
    fputcsv($output, [
        $manutencao['id'],
        $manutencao['data'],
        $manutencao['local'],
        $manutencao['tipo'],
        $manutencao['observacoes'],
        $manutencao['status'],
        $manutencao['imagem']
    ]);
}

// Fechando o arquivo de saída
fclose($output);
?>
