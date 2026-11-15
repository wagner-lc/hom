<?php
if (session_status() !== PHP_SESSION_ACTIVE) {
    session_start();
}

if (!isset($_SESSION['usuario_id']) || ($_SESSION['nivel_acesso'] ?? '') !== 'admin') {
    echo "Acesso negado. Apenas administradores podem acessar esta página.";
    exit();
}
?>
