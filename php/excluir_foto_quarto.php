<?php
if (session_status() !== PHP_SESSION_ACTIVE) session_start();
header('Content-Type: application/json; charset=utf-8');

function responderExclusaoFotoQuarto(int $status, array $dados): void {
    http_response_code($status);
    echo json_encode($dados, JSON_UNESCAPED_UNICODE);
    exit;
}

if (($_SESSION['nivel_acesso'] ?? '') !== 'admin' && ($_SESSION['usuario_nome'] ?? '') !== 'Wagner Cardoso') {
    responderExclusaoFotoQuarto(403, ['sucesso' => false, 'mensagem' => 'Você não tem permissão para alterar fotos dos quartos.']);
}

require __DIR__ . '/conexao.php';
require_once __DIR__ . '/garantir_usuario_quartos.php';
garantirColunaUsuarioQuartos($pdo);
$id = filter_input(INPUT_POST, 'id', FILTER_VALIDATE_INT);
$campoFoto = (string)($_POST['campoFoto'] ?? '');
$camposPermitidos = ['foto1', 'foto2', 'foto3'];
if (!$id || !in_array($campoFoto, $camposPermitidos, true)) {
    responderExclusaoFotoQuarto(400, ['sucesso' => false, 'mensagem' => 'Subitem ou campo da foto inválido.']);
}

$stmt = $pdo->prepare('SELECT ' . $campoFoto . ' AS imagem FROM quartos_itens WHERE id = ?');
$stmt->execute([$id]);
$item = $stmt->fetch(PDO::FETCH_ASSOC);
if (!$item) responderExclusaoFotoQuarto(404, ['sucesso' => false, 'mensagem' => 'Subitem não encontrado.']);

$update = $pdo->prepare('UPDATE quartos_itens SET ' . $campoFoto . ' = NULL, data_registro = NOW(), usuario_nome = ? WHERE id = ?');
$update->execute([$_SESSION['usuario_nome'] ?? 'Desconhecido', $id]);

$imagem = (string)($item['imagem'] ?? '');
$prefixo = 'imagens/quartos/';
$caminho = $imagem !== '' ? realpath(__DIR__ . '/../' . ltrim($imagem, '/\\')) : false;
$raizQuartos = realpath(__DIR__ . '/../imagens/quartos');
$referencias = $pdo->prepare('SELECT COUNT(*) FROM quartos_itens WHERE foto1 = ? OR foto2 = ? OR foto3 = ?');
$referencias->execute([$imagem, $imagem, $imagem]);
if ((int)$referencias->fetchColumn() === 0 && str_starts_with($imagem, $prefixo) && $caminho && $raizQuartos && str_starts_with($caminho, $raizQuartos . DIRECTORY_SEPARATOR)) {
    @unlink($caminho);
}

responderExclusaoFotoQuarto(200, ['sucesso' => true, 'mensagem' => 'Foto removida do subitem.']);
