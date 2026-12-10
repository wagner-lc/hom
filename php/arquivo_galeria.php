<?php
if (session_status() !== PHP_SESSION_ACTIVE) session_start();
if (empty($_SESSION['usuario_id'])) {
    http_response_code(401);
    exit;
}

require_once __DIR__ . '/conexao.php';

$nome = $_GET['nome'] ?? '';
if (!$nome || basename($nome) !== $nome || !preg_match('/^(antes|depois)_[a-zA-Z0-9_-]+\.(jpg|png|gif|webp)$/', $nome)) {
    http_response_code(404);
    exit;
}

try {
    $stmt = $pdo->prepare('SELECT 1 FROM galeria WHERE foto_antes = ? OR foto_depois = ? LIMIT 1');
    $stmt->execute([$nome, $nome]);
    if (!$stmt->fetchColumn()) {
        http_response_code(404);
        exit;
    }

    $pasta = realpath(__DIR__ . '/../imagens/galeria');
    $arquivo = $pasta ? realpath($pasta . DIRECTORY_SEPARATOR . $nome) : false;
    if (!$pasta || !$arquivo || !is_file($arquivo) || !str_starts_with($arquivo, $pasta . DIRECTORY_SEPARATOR)) {
        http_response_code(404);
        exit;
    }

    $mime = (new finfo(FILEINFO_MIME_TYPE))->file($arquivo);
    $tiposPermitidos = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
    if (!in_array($mime, $tiposPermitidos, true)) {
        http_response_code(415);
        exit;
    }

    header('Content-Type: ' . $mime);
    header('Content-Length: ' . filesize($arquivo));
    header('Content-Disposition: inline; filename="' . $nome . '"');
    header('Cache-Control: private, no-store, max-age=0');
    header('X-Content-Type-Options: nosniff');
    readfile($arquivo);
} catch (Throwable $erro) {
    error_log('Erro ao servir foto da galeria: ' . $erro->getMessage());
    http_response_code(500);
}
