<?php
if (session_status() !== PHP_SESSION_ACTIVE) session_start();
header('Content-Type: application/json; charset=utf-8');

function responderFotoQuarto(int $status, array $dados): void {
    http_response_code($status);
    echo json_encode($dados, JSON_UNESCAPED_UNICODE);
    exit;
}

if (($_SESSION['nivel_acesso'] ?? '') !== 'admin' && ($_SESSION['usuario_nome'] ?? '') !== 'Wagner Cardoso') {
    responderFotoQuarto(403, ['sucesso' => false, 'mensagem' => 'Você não tem permissão para alterar fotos dos quartos.']);
}

require __DIR__ . '/conexao.php';
require_once __DIR__ . '/garantir_usuario_quartos.php';
garantirColunaUsuarioQuartos($pdo);

$id = filter_input(INPUT_POST, 'id', FILTER_VALIDATE_INT);
$campoFoto = (string)($_POST['campoFoto'] ?? '');
$arquivo = $_FILES['foto'] ?? null;
$camposPermitidos = ['foto1', 'foto2', 'foto3'];
$mimeExtensoes = ['image/jpeg' => 'jpg', 'image/png' => 'png', 'image/webp' => 'webp'];

if (!$id || !in_array($campoFoto, $camposPermitidos, true) || !$arquivo || $arquivo['error'] !== UPLOAD_ERR_OK) {
    responderFotoQuarto(400, ['sucesso' => false, 'mensagem' => 'Dados da foto incompletos ou inválidos.']);
}
if (($arquivo['size'] ?? 0) > 10 * 1024 * 1024) {
    responderFotoQuarto(413, ['sucesso' => false, 'mensagem' => 'A imagem não pode ultrapassar 10 MB.']);
}

$finfo = new finfo(FILEINFO_MIME_TYPE);
$mime = $finfo->file($arquivo['tmp_name']);
if (!isset($mimeExtensoes[$mime])) {
    responderFotoQuarto(415, ['sucesso' => false, 'mensagem' => 'Formato inválido. Use JPG, PNG ou WebP.']);
}

$stmt = $pdo->prepare('SELECT quarto_id, ' . $campoFoto . ' AS imagem_atual FROM quartos_itens WHERE id = ?');
$stmt->execute([$id]);
$item = $stmt->fetch(PDO::FETCH_ASSOC);
if (!$item) responderFotoQuarto(404, ['sucesso' => false, 'mensagem' => 'Subitem não encontrado.']);

$diretorioBase = realpath(__DIR__ . '/../imagens') ?: (__DIR__ . '/../imagens');
$diretorio = $diretorioBase . '/quartos/' . (int)$item['quarto_id'];
if (!is_dir($diretorio) && !mkdir($diretorio, 0755, true) && !is_dir($diretorio)) {
    responderFotoQuarto(500, ['sucesso' => false, 'mensagem' => 'Não foi possível preparar a pasta das fotos.']);
}

$nomeArquivo = 'quarto_' . (int)$item['quarto_id'] . '_' . $id . '_' . $campoFoto . '_' . bin2hex(random_bytes(8)) . '.' . $mimeExtensoes[$mime];
$caminhoDestino = $diretorio . '/' . $nomeArquivo;
if (!move_uploaded_file($arquivo['tmp_name'], $caminhoDestino)) {
    responderFotoQuarto(500, ['sucesso' => false, 'mensagem' => 'Não foi possível gravar a imagem.']);
}

$imagem = 'imagens/quartos/' . (int)$item['quarto_id'] . '/' . $nomeArquivo;
try {
    $update = $pdo->prepare('UPDATE quartos_itens SET ' . $campoFoto . ' = ?, data_registro = NOW(), usuario_nome = ? WHERE id = ?');
    $update->execute([$imagem, $_SESSION['usuario_nome'] ?? 'Desconhecido', $id]);
} catch (Throwable $erro) {
    @unlink($caminhoDestino);
    responderFotoQuarto(500, ['sucesso' => false, 'mensagem' => 'Não foi possível associar a imagem ao subitem.']);
}

$imagemAntiga = (string)($item['imagem_atual'] ?? '');
if ($imagemAntiga !== '') {
    $prefixo = 'imagens/quartos/';
    $caminhoAntigo = realpath(__DIR__ . '/../' . ltrim($imagemAntiga, '/\\'));
    $raizQuartos = realpath(__DIR__ . '/../imagens/quartos');
    $referencias = $pdo->prepare('SELECT COUNT(*) FROM quartos_itens WHERE foto1 = ? OR foto2 = ? OR foto3 = ?');
    $referencias->execute([$imagemAntiga, $imagemAntiga, $imagemAntiga]);
    if ((int)$referencias->fetchColumn() === 0 && str_starts_with($imagemAntiga, $prefixo) && $caminhoAntigo && $raizQuartos && str_starts_with($caminhoAntigo, $raizQuartos . DIRECTORY_SEPARATOR)) {
        @unlink($caminhoAntigo);
    }
}

responderFotoQuarto(200, ['sucesso' => true, 'imagem' => $imagem, 'mensagem' => 'Foto do subitem atualizada.']);
