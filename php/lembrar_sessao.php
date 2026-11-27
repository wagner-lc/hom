<?php

const GATMAN_COOKIE_SESSAO_LEMBRADA = 'gatman_sessao_lembrada';
const GATMAN_DURACAO_SESSAO_LEMBRADA = 2592000; // 30 dias

function gatmanCaminhoCookieLembrada(): string {
    $diretorioScript = str_replace('\\', '/', dirname((string)($_SERVER['SCRIPT_NAME'] ?? '/')));
    if (basename($diretorioScript) === 'php') $diretorioScript = dirname($diretorioScript);
    $diretorioScript = '/' . trim($diretorioScript, '/');
    return $diretorioScript === '/' ? '/' : $diretorioScript;
}

function gatmanCookieLembrada(string $valor, int $expira): void {
    setcookie(GATMAN_COOKIE_SESSAO_LEMBRADA, $valor, [
        'expires' => $expira,
        'path' => gatmanCaminhoCookieLembrada(),
        'secure' => !empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off',
        'httponly' => true,
        'samesite' => 'Lax'
    ]);
}

function gatmanLimparCookieLembrada(): void {
    gatmanCookieLembrada('', time() - 3600);
    unset($_COOKIE[GATMAN_COOKIE_SESSAO_LEMBRADA]);
}

function gatmanCriarTabelaSessoesLembradas(PDO $pdo): void {
    $pdo->exec("CREATE TABLE IF NOT EXISTS gatman_sessoes_lembradas (
        selector CHAR(32) NOT NULL PRIMARY KEY,
        usuario_id INT NOT NULL,
        token_hash CHAR(64) NOT NULL,
        criado_em DATETIME NOT NULL,
        expira_em DATETIME NOT NULL,
        KEY idx_gatman_sessoes_usuario (usuario_id),
        KEY idx_gatman_sessoes_expira (expira_em)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci");
    $pdo->exec('DELETE FROM gatman_sessoes_lembradas WHERE expira_em < NOW()');
}

function gatmanRevogarSessaoLembrada(PDO $pdo, ?string $cookie = null): void {
    $cookie = $cookie ?? (string)($_COOKIE[GATMAN_COOKIE_SESSAO_LEMBRADA] ?? '');
    if (preg_match('/^([a-f0-9]{32})\\.([a-f0-9]{64})$/i', $cookie, $partes)) {
        gatmanCriarTabelaSessoesLembradas($pdo);
        $stmt = $pdo->prepare('DELETE FROM gatman_sessoes_lembradas WHERE selector = ?');
        $stmt->execute([strtolower($partes[1])]);
    }
    gatmanLimparCookieLembrada();
}

function gatmanCriarSessaoLembrada(PDO $pdo, int $usuarioId): void {
    gatmanCriarTabelaSessoesLembradas($pdo);
    gatmanRevogarSessaoLembrada($pdo);
    $selector = bin2hex(random_bytes(16));
    $validator = bin2hex(random_bytes(32));
    $expira = time() + GATMAN_DURACAO_SESSAO_LEMBRADA;
    $stmt = $pdo->prepare('INSERT INTO gatman_sessoes_lembradas (selector, usuario_id, token_hash, criado_em, expira_em) VALUES (?, ?, ?, NOW(), FROM_UNIXTIME(?))');
    $stmt->execute([$selector, $usuarioId, hash('sha256', $validator), $expira]);
    gatmanCookieLembrada($selector . '.' . $validator, $expira);
}

function gatmanRestaurarSessaoLembrada(PDO $pdo): bool {
    $cookie = (string)($_COOKIE[GATMAN_COOKIE_SESSAO_LEMBRADA] ?? '');
    if (!preg_match('/^([a-f0-9]{32})\\.([a-f0-9]{64})$/i', $cookie, $partes)) {
        if ($cookie !== '') gatmanLimparCookieLembrada();
        return false;
    }

    gatmanCriarTabelaSessoesLembradas($pdo);
    $selector = strtolower($partes[1]);
    $validator = strtolower($partes[2]);
    $stmt = $pdo->prepare("SELECT s.token_hash, u.id, u.nome, u.nivel_acesso
        FROM gatman_sessoes_lembradas s
        INNER JOIN usuarios u ON u.id = s.usuario_id
        WHERE s.selector = ? AND s.expira_em > NOW() AND u.ativo = 1 LIMIT 1");
    $stmt->execute([$selector]);
    $dadosUsuario = $stmt->fetch(PDO::FETCH_ASSOC);

    if (!$dadosUsuario || !hash_equals((string)$dadosUsuario['token_hash'], hash('sha256', $validator))) {
        gatmanRevogarSessaoLembrada($pdo, $cookie);
        return false;
    }

    session_regenerate_id(true);
    $_SESSION['usuario_id'] = $dadosUsuario['id'];
    $_SESSION['usuario_nome'] = $dadosUsuario['nome'];
    $_SESSION['nivel_acesso'] = $dadosUsuario['nivel_acesso'];

    $expira = time() + GATMAN_DURACAO_SESSAO_LEMBRADA;
    $stmtRenovar = $pdo->prepare('UPDATE gatman_sessoes_lembradas SET expira_em = FROM_UNIXTIME(?) WHERE selector = ? AND token_hash = ?');
    $stmtRenovar->execute([$expira, $selector, $dadosUsuario['token_hash']]);
    gatmanCookieLembrada($cookie, $expira);
    return true;
}
