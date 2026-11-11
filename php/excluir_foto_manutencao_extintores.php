<?php
header('Content-Type: application/json; charset=utf-8');
require_once __DIR__ . '/conexao.php';
require_once __DIR__ . '/garantir_tabela_manutencoes_extintores.php';
session_start();
function responderExcluirFotoExtintores(int $status, array $dados): never { http_response_code($status); echo json_encode($dados, JSON_UNESCAPED_UNICODE); exit; }
if (empty($_SESSION['usuario_id'])) responderExcluirFotoExtintores(401, ['sucesso'=>false, 'mensagem'=>'Sessão expirada.']);
if (($_SESSION['nivel_acesso'] ?? '') !== 'admin') responderExcluirFotoExtintores(403, ['sucesso'=>false, 'mensagem'=>'Apenas administradores podem excluir fotografias.']);
garantirTabelaManutencoesExtintores($pdo);
if ($_SERVER['REQUEST_METHOD'] !== 'POST') responderExcluirFotoExtintores(405, ['sucesso'=>false, 'mensagem'=>'Método não permitido.']);
$id = filter_input(INPUT_POST, 'id', FILTER_VALIDATE_INT);
if (!$id) responderExcluirFotoExtintores(400, ['sucesso'=>false, 'mensagem'=>'Registro inválido.']);
$stmt = $pdo->prepare('SELECT imagem FROM manutencoes_extintores WHERE id = ?');
$stmt->execute([$id]);
$imagem = $stmt->fetchColumn();
if ($imagem === false) responderExcluirFotoExtintores(404, ['sucesso'=>false, 'mensagem'=>'Manutenção de extintores não encontrada.']);
$update = $pdo->prepare('UPDATE manutencoes_extintores SET imagem = NULL WHERE id = ?');
$update->execute([$id]);
if (is_string($imagem) && preg_match('~^imagens/manutencoes/extintores_[^/]+$~', $imagem)) { $arquivo = dirname(__DIR__) . '/' . $imagem; if (is_file($arquivo)) @unlink($arquivo); }
responderExcluirFotoExtintores(200, ['sucesso'=>true, 'mensagem'=>'Fotografia excluída.']);
