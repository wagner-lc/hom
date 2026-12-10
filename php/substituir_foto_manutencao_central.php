<?php
header('Content-Type: application/json; charset=utf-8');
require_once __DIR__ . '/conexao.php';
require_once __DIR__ . '/garantir_tabela_manutencoes_central.php';
session_start();
function responderFotoCentral(int $status, array $dados): never { http_response_code($status); echo json_encode($dados, JSON_UNESCAPED_UNICODE); exit; }
if (empty($_SESSION['usuario_id'])) responderFotoCentral(401, ['sucesso'=>false, 'mensagem'=>'Sessão expirada.']);
if (($_SESSION['nivel_acesso'] ?? '') !== 'admin') responderFotoCentral(403, ['sucesso'=>false, 'mensagem'=>'Apenas administradores podem alterar fotografias.']);
garantirTabelaManutencoesCentral($pdo);
if ($_SERVER['REQUEST_METHOD'] !== 'POST') responderFotoCentral(405, ['sucesso'=>false, 'mensagem'=>'Método não permitido.']);
$id = filter_input(INPUT_POST, 'id', FILTER_VALIDATE_INT);
if (!$id || !isset($_FILES['foto']) || $_FILES['foto']['error'] !== UPLOAD_ERR_OK || $_FILES['foto']['size'] > 10 * 1024 * 1024) responderFotoCentral(400, ['sucesso'=>false, 'mensagem'=>'Imagem ou registro inválido.']);
$mime = (new finfo(FILEINFO_MIME_TYPE))->file($_FILES['foto']['tmp_name']);
$extensoes = ['image/jpeg'=>'jpg','image/png'=>'png','image/webp'=>'webp'];
if (!isset($extensoes[$mime]) || @getimagesize($_FILES['foto']['tmp_name']) === false) responderFotoCentral(415, ['sucesso'=>false, 'mensagem'=>'Use uma imagem JPG, PNG ou WebP de até 10 MB.']);
$stmt = $pdo->prepare('SELECT imagem FROM manutencoes_central WHERE id = ?');
$stmt->execute([$id]);
$atual = $stmt->fetchColumn();
if ($atual === false) responderFotoCentral(404, ['sucesso'=>false, 'mensagem'=>'Manutenção da Central não encontrada.']);
$pasta = dirname(__DIR__) . '/imagens/manutencoes';
if (!is_dir($pasta) && !mkdir($pasta, 0755, true) && !is_dir($pasta)) responderFotoCentral(500, ['sucesso'=>false, 'mensagem'=>'Não foi possível preparar a pasta de imagens.']);
$nome = 'central_' . bin2hex(random_bytes(12)) . '.' . $extensoes[$mime];
if (!move_uploaded_file($_FILES['foto']['tmp_name'], $pasta . '/' . $nome)) responderFotoCentral(500, ['sucesso'=>false, 'mensagem'=>'Não foi possível guardar a fotografia.']);
$caminho = 'imagens/manutencoes/' . $nome;
$update = $pdo->prepare('UPDATE manutencoes_central SET imagem = ? WHERE id = ?');
$update->execute([$caminho, $id]);
if (is_string($atual) && preg_match('~^imagens/manutencoes/central_[^/]+$~', $atual)) { $antigo = dirname(__DIR__) . '/' . $atual; if (is_file($antigo)) @unlink($antigo); }
responderFotoCentral(200, ['sucesso'=>true, 'mensagem'=>'Fotografia atualizada.', 'imagem'=>$caminho]);
