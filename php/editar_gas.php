<?php

header ('Content-type: application/json');
require 'conexao.php';
session_start();
require_once 'log.php';
$usuarioId = $_SESSION['usuario_id'];
$nome = $_SESSION ['usuario_nome'] ?? 'Desconhecido';


$id = $_POST['id'] ?? '';
$data = $_POST['data'] ?? '';
$gas_gat1 = $_POST['gas_gat1'] ?? '';
$gas_gat2 = $_POST['gas_gat2'] ?? '';
$obs = $_POST['obs'] ?? '';
