<?php
session_start();
$_SESSION = [];

require_once __DIR__ . '/lembrar_sessao.php';
if (!empty($_COOKIE[GATMAN_COOKIE_SESSAO_LEMBRADA])) {
    if (!defined('GATMAN_STATUS_CHECK')) define('GATMAN_STATUS_CHECK', true);
    try {
        require_once __DIR__ . '/conexao.php';
        gatmanRevogarSessaoLembrada($pdo);
    } catch (Throwable $erro) {
        error_log('GatMan: não foi possível revogar o token de sessão lembrada: ' . $erro->getMessage());
    }
    // Mesmo sem conexão com o banco, o navegador deve deixar de enviar o token.
    gatmanLimparCookieLembrada();
} else {
    gatmanLimparCookieLembrada();
}

if (ini_get('session.use_cookies')) {
    $cookie = session_get_cookie_params();
    setcookie(session_name(), '', [
        'expires' => time() - 42000,
        'path' => $cookie['path'],
        'domain' => $cookie['domain'],
        'secure' => $cookie['secure'],
        'httponly' => $cookie['httponly'],
        'samesite' => $cookie['samesite'] ?? 'Lax'
    ]);
}

session_destroy();
header('Location: ../login.html', true, 303);
exit();
