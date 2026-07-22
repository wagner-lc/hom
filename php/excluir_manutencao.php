<?php
header('Content-Type: application/json');
require_once __DIR__ . '/conexao.php';
session_start();
require_once "log.php";
$usuarioId = $_SESSION['usuario_id'] ?? 0;
$nome = $_SESSION['usuario_nome'] ?? 'Desconhecido';
$dados = json_decode(file_get_contents("php://input"), true);

if (!isset($dados['id'])) {
    echo json_encode(['sucesso' => false, 'erro' => 'ID não fornecido']);
    exit;
}

$id = $dados['id'];

// 1. Buscar o caminho da imagem
$stmt = $pdo->prepare("SELECT problema, imagem FROM manutencoes WHERE id = ?");
$stmt->execute([$id]);
$manutencao = $stmt->fetch(PDO::FETCH_ASSOC);
$problema = $manutencao['problema'] ?? '';

if ($manutencao && !empty($manutencao['imagem'])) {
    $caminhoImagem = __DIR__ . '/../' . $manutencao['imagem'];

    // 2. Verificar se o arquivo existe e excluir
    if (file_exists($caminhoImagem)) {
        unlink($caminhoImagem);
    }
}

// 3. Excluir a manutenção do banco
$stmt = $pdo->prepare("DELETE FROM manutencoes WHERE id = ?");
if ($stmt->execute([$id])) {
    echo json_encode(['sucesso' => true]);
    registrarLog(
        $pdo,
        $usuarioId,
        $nome,
        "DELETE",
        "Manutenções",
        "deletou a manutenção '$problema'."
    );
} else {
    echo json_encode(['sucesso' => false, 'erro' => 'Erro ao excluir manutenção do banco']);
}
?>
