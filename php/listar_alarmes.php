<?php
require 'conexao.php';

header("Content-Type: application/json");

$sql = "SELECT * FROM alarmes ORDER BY data DESC";
$stmt = $pdo->query($sql);

$alarmes = $stmt->fetchAll(PDO::FETCH_ASSOC);

echo json_encode($alarmes);