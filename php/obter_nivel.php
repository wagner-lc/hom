<?php
session_start();

$response = [
    'nivel' => $_SESSION['nivel_acesso'] ?? 'visitante',
    'usuario' => $_SESSION['usuario'] ?? '', // <-- login
    'nome' => $_SESSION['usuario_nome'] ?? '' // <-- nome bonito
];

echo json_encode($response);
?>
