<?php
header('Content-Type: application/json; charset=utf-8');
session_start();
require 'conexao.php';

$usuario = $_SESSION['usuario_nome'] ?? 'Desconhecido';

$sql = "SELECT * FROM inspecao_extintores ORDER BY data DESC";

$stmt = $pdo->query($sql);

echo json_encode($stmt->fetchAll(PDO::FETCH_ASSOC));