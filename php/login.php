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

$loginJson = strpos(
    strtolower((string)($_SERVER['HTTP_ACCEPT'] ?? '')),
    'application/json'
) !== false;
$responderLogin = static function (array $dados, int $status = 200) use ($loginJson): void {
    if ($loginJson) {
        http_response_code($status);
        header('Content-Type: application/json; charset=utf-8');
        echo json_encode($dados, JSON_UNESCAPED_UNICODE);
        exit();
    }
    if (($dados['ok'] ?? false) === true) {
        header('Location: ' . ($dados['redirect'] ?? '../index.php'), true, 303);
        exit();
    }
    $erro = $dados['erro'] ?? '';
    header('Location: ../login.html' . ($erro !== '' ? '?erro=' . rawurlencode($erro) : ''), true, 303);
    exit();
};

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    $responderLogin(['ok' => false, 'erro' => 'requisicao'], 405);
}

require_once __DIR__ . '/conexao.php';
require_once __DIR__ . '/log.php';
require_once __DIR__ . '/lembrar_sessao.php';

$usuario = trim((string) ($_POST['usuario'] ?? ''));
$senha = (string) ($_POST['senha'] ?? '');

try {
    $stmt = $pdo->prepare('SELECT id, usuario, nome, nivel_acesso, senha FROM usuarios WHERE usuario = :usuario AND ativo = 1 LIMIT 1');
    $stmt->execute([':usuario' => $usuario]);
    $usuarioData = $stmt->fetch(PDO::FETCH_ASSOC);

    if (!$usuarioData || !password_verify($senha, $usuarioData['senha'])) {
        $responderLogin(['ok' => false, 'erro' => 'credenciais'], 401);
    }

    session_regenerate_id(true);
    $_SESSION['usuario_id'] = $usuarioData['id'];
    $_SESSION['usuario_nome'] = $usuarioData['nome'];
    $_SESSION['nivel_acesso'] = $usuarioData['nivel_acesso'];

    if (($_POST['lembrar'] ?? '') === '1') {
        gatmanCriarSessaoLembrada($pdo, (int)$usuarioData['id']);
    } elseif (!empty($_COOKIE[GATMAN_COOKIE_SESSAO_LEMBRADA])) {
        gatmanRevogarSessaoLembrada($pdo);
    } else {
        gatmanLimparCookieLembrada();
    }

    registrarLog($pdo, $usuarioData['id'], $usuarioData['nome'], 'LOGIN', 'Sistema', 'fez login no sistema');
    $responderLogin(['ok' => true, 'redirect' => '../index.php']);
} catch (Throwable $erro) {
    error_log('GatMan: erro no processo de login: ' . $erro->getMessage());
    $responderLogin(['ok' => false, 'erro' => 'servico'], 503);
}
