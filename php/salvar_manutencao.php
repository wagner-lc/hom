<?php
require 'conexao.php';
session_start();
require_once "log.php";
$usuarioId = $_SESSION['usuario_id'] ?? 0;
$nome = $_SESSION['usuario_nome'] ?? 'Desconhecido';
//file_put_contents("debug_lembrete.txt", print_r($_POST, true), FILE_APPEND);

header('Content-Type: application/json; charset=utf-8');

// Verificar autenticação
$nome = $_SESSION['usuario_nome'] ?? '';
if (!$nome) {
    echo json_encode(['success' => false, 'message' => 'Usuário não autenticado']);
    exit;
}

// Processar dados JSON
$dados = json_decode($_POST['dados'] ?? '{}', true);
$replay = $dados['replay'] ?? 0;
if (json_last_error() !== JSON_ERROR_NONE || empty($dados)) {
    echo json_encode(['success' => false, 'message' => 'Dados inválidos']);
    exit;
}

// Processar upload de imagem
$imagemPath = '';
if (isset($_FILES['fotoManutencao']) && $_FILES['fotoManutencao']['error'] === UPLOAD_ERR_OK) {
    $nomeTmp = $_FILES['fotoManutencao']['tmp_name'];
    $extensao = pathinfo($_FILES['fotoManutencao']['name'], PATHINFO_EXTENSION);
    $nomeSeguro = uniqid('img_', true) . '.' . $extensao;
    $caminhoFinal = __DIR__ . '/../imagens/manutencoes/' . $nomeSeguro;

    if (move_uploaded_file($nomeTmp, $caminhoFinal)) {
        $imagemPath = 'imagens/manutencoes/' . $nomeSeguro;
    }
}

try {
    // Configurar charset da conexão
    $pdo->exec("SET NAMES 'utf8mb4'");
    $pdo->exec("SET CHARACTER SET utf8mb4");
    
    $stmt = $pdo->prepare("
        INSERT INTO manutencoes 
        (data, local, problema, tipo, observacoes, status, imagem, usuario_nome, checkout, lembrete, prioridade, replay)
        VALUES 
        (:data, :local, :problema, :tipo, :observacoes, :status, :imagem, :usuario_nome, :checkout, :lembrete, :prioridade, :replay)
    ");

    $stmt->execute([
        ':data' => $dados['dataManutencao'] ?? '',
        ':local' => $dados['localManutencao'] ?? '',
        ':problema' => $dados['problema'] ?? '',
        ':tipo' => $dados['tipoManutencao'] ?? '',
        ':observacoes' => $dados['obsManutencao'] ?? '',
        ':status' => $dados['statusManutencao'] ?? '',
        ':imagem' => $imagemPath,
        ':usuario_nome' => $nome,
        ':checkout' => !empty($dados['checkout']) ? $dados['checkout'] : null,
        ':lembrete' => !empty($dados['lembrete']) ? $dados['lembrete'] : null,
        ':prioridade' => !empty($dados['prioridade']) ? 1 : 0,
        ':replay' => $replay
    ]);
    	$problema = $dados['problema'] ?? '';
        $local = $dados['localManutencao'] ?? '';
    	$status = $dados['statusManutencao'] ?? '';
    registrarLog(
        $pdo,
        $usuarioId,
        $nome,
        "CREATE",
        "Manutenções",
        "criou a manutenção $problema em $local com status $status."
    );


    echo json_encode(['sucesso' => true]);
} catch (PDOException $e) {
    echo json_encode(['sucesso' => false, 'erro' => $e->getMessage()]);
}
?>