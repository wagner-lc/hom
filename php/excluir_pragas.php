<?php
header('Content-Type: application/json');
require_once __DIR__ . '/conexao.php';
session_start();
require_once "log.php";
$usuarioId = $_SESSION['usuario_id'] ?? 0;
$nome = $_SESSION['usuario_nome'] ?? 'Desconhecido';


try {
    // Verifica se a conexão com o banco está ativa
    if (!$pdo) {
        throw new Exception("Erro na conexão com o banco de dados");
    }

    // Pega o ID da URL (GET) em vez do corpo (POST) para compatibilidade com o fetch do JavaScript
    $id = $_GET['id'] ?? null;

    if (!$id || !is_numeric($id)) {
        throw new Exception("ID inválido ou não fornecido");
    }

    // Prepara e executa a exclusão
    $stmtBusca = $pdo->prepare("SELECT motivo, tipo, imagem FROM pragas WHERE id = :id");
    $stmtBusca->bindParam(':id', $id, PDO::PARAM_INT);
    $stmtBusca->execute();

    $pragas = $stmtBusca->fetch(PDO::FETCH_ASSOC);

    if (!$pragas) {
        throw new Exception("Registro não encontrado");
    }

    $motivo = $pragas['motivo'] ?? '';
    $tipo = $pragas['tipo'] ?? '';
    $imagem = $pragas['imagem'] ?? '';
    
    if (!empty($pragas['imagem'])) {
        $caminho = __DIR__ . "/../" . $pragas['imagem'];
    }
    if (file_exists($caminho)) {
        unlink($caminho);
    }
    $stmt = $pdo->prepare("DELETE FROM pragas WHERE id = :id");
    $stmt->bindParam(':id', $id, PDO::PARAM_INT);
    
    if (!$stmt->execute()) {
        $errorInfo = $stmt->errorInfo();
        throw new Exception("Erro ao executar a exclusão: " . $errorInfo[2]);
    }

    // Verifica se alguma linha foi afetada
    if ($stmt->rowCount() === 0) {
        throw new Exception("Nenhuma inspeção encontrada com o ID fornecido");
    }
    registrarLog(
        $pdo,
        $usuarioId,
        $nome,
        "DELETE",
        "Apontamentos - Controle de pragas",
        "deletou a inspeção de pragas $motivo do tipo $tipo."
    );
    
    // Retorna sucesso
    echo json_encode([
        'success' => true,
        'message' => 'Inspeção excluída'
    ]);

} catch (PDOException $e) {
    echo json_encode([
        'success' => false,
        'error' => 'Erro no banco de dados: ' . $e->getMessage()
    ]);
} catch (Exception $e) {
    echo json_encode([
        'success' => false,
        'error' => $e->getMessage()
    ]);
}
?>