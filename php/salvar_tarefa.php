<?php
require 'conexao.php';
require 'log.php'; // ← ADICIONADO
session_start();

$nome = $_SESSION['usuario_nome'] ?? '';
$usuarioId = $_SESSION['usuario_id'] ?? 0;

if (!$nome) {
    echo json_encode(['success' => false, 'message' => 'Usuário não autenticado']);
    exit;
}

$imagemPath = '';

if (isset($_FILES['fotoTarefa']) && $_FILES['fotoTarefa']['error'] === UPLOAD_ERR_OK) {
    $nomeTmp = $_FILES['fotoTarefa']['tmp_name'];
    $extensao = pathinfo($_FILES['fotoTarefa']['name'], PATHINFO_EXTENSION);
    $nomeSeguro = uniqid('img_', true) . '.' . $extensao;

    $caminhoFinal = __DIR__ . '/../imagens/tarefas/' . $nomeSeguro;

    if (move_uploaded_file($nomeTmp, $caminhoFinal)) {
        $imagemPath = 'imagens/tarefas/' . $nomeSeguro;
    }
}

$data   = $_POST['dataTarefa'] ?? '';
$local  = $_POST['localTarefa'] ?? '';
$tipo   = $_POST['tipoTarefa'] ?? '';
$obs    = $_POST['obsTarefa'] ?? '';
$repeticao = $_POST['repeticaoTarefa'] ?? '';
$status = $_POST['statusTarefa'] ?? '';

try {

    $stmt = $pdo->prepare("
        INSERT INTO tarefas 
        (data, local, tipo, observacoes, repeticao, imagem, status, usuario_nome)
        VALUES (:data, :local, :tipo, :observacoes, :repeticao, :imagem, :status, :usuario_nome)
    ");

    $stmt->execute([
        ':data' => $data,
        ':local' => $local,
        ':tipo' => $tipo,
        ':observacoes' => $obs,
        ':repeticao' => $repeticao,
        ':imagem' => $imagemPath,
        ':status' => $status,
        ':usuario_nome' => $nome
    ]);

    $idInserido = $pdo->lastInsertId();

    // 🔥 AQUI ENTRA O LOG
    registrarLog(
        $pdo,
        $usuarioId,
        $nome,
        "CREATE",
        "Tarefas",
        "Criou tarefa em $local - tipo $tipo"
    );

    echo json_encode([
        "sucesso" => true,
        "id" => $idInserido
    ]);

} catch (PDOException $e) {
    echo json_encode(['sucesso' => false, 'erro' => $e->getMessage()]);
}