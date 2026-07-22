<?php
include 'conexao.php';

$sql = "SELECT DISTINCT local, tipo FROM inspecao_filtros WHERE tipo IS NOT NULL ORDER BY local";
$result = $conn->query($sql);

$dados = [];
while ($row = $result->fetch_assoc()) {
  $dados[] = $row;
}
echo json_encode($dados);
?>
