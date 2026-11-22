<?php
ini_set('session.use_strict_mode', '1');
session_set_cookie_params([
    'lifetime' => 0,
    'path' => '/',
    'secure' => !empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off',
    'httponly' => true,
    'samesite' => 'Lax'
]);
session_start();

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Location: ../login.html', true, 303);
    exit();
}

require_once __DIR__ . '/conexao.php';
require_once __DIR__ . '/log.php';

$usuario = trim((string) ($_POST['usuario'] ?? ''));
$senha = (string) ($_POST['senha'] ?? '');

try {
    $stmt = $pdo->prepare('SELECT id, usuario, nome, nivel_acesso, senha FROM usuarios WHERE usuario = :usuario AND ativo = 1 LIMIT 1');
    $stmt->execute([':usuario' => $usuario]);
    $usuarioData = $stmt->fetch(PDO::FETCH_ASSOC);

    if (!$usuarioData || !password_verify($senha, $usuarioData['senha'])) {
        header('Location: ../login.html?erro=credenciais', true, 303);
        exit();
    }

    session_regenerate_id(true);
    $_SESSION['usuario_id'] = $usuarioData['id'];
    $_SESSION['usuario_nome'] = $usuarioData['nome'];
    $_SESSION['nivel_acesso'] = $usuarioData['nivel_acesso'];

    registrarLog($pdo, $usuarioData['id'], $usuarioData['nome'], 'LOGIN', 'Sistema', 'fez login no sistema');
    header('Location: ../manutencoes.php', true, 303);
    exit();
} catch (Throwable $erro) {
    error_log('GatMan: erro no processo de login: ' . $erro->getMessage());
    header('Location: ../login.html?erro=servico', true, 303);
    exit();
}
