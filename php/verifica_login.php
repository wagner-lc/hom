<?php
session_start();

if (!isset($_SESSION['usuario_id'])) {
    require_once __DIR__ . '/lembrar_sessao.php';
    $restaurada = false;
    if (!empty($_COOKIE[GATMAN_COOKIE_SESSAO_LEMBRADA])) {
        if (!defined('GATMAN_STATUS_CHECK')) define('GATMAN_STATUS_CHECK', true);
        try {
            require_once __DIR__ . '/conexao.php';
            $restaurada = gatmanRestaurarSessaoLembrada($pdo);
        } catch (Throwable $erro) {
            error_log('GatMan: não foi possível restaurar a sessão lembrada: ' . $erro->getMessage());
        }
    }

    if (!$restaurada && !isset($_SESSION['usuario_id'])) {
        header('Location: ../login.html', true, 303);
        exit();
    }
}
?>
