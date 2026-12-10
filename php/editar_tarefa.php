<?php
header('Content-Type: application/json');
require_once __DIR__ . '/conexao.php';
require 'log.php'; // ← ADICIONADO

$response = ['sucesso' => false];

try {
    if ($_SERVER['REQUEST_METHOD'] === 'POST') {
        $id = $_POST['id'] ?? null;
        $data = $_POST['data'] ?? null;
        $local = $_POST['local'] ?? null;
        $tipo = $_POST['tipo'] ?? null;
        $observacoes = $_POST['observacoes'] ?? null;
        $repeticao = $_POST['repeticao'] ?? null;
        $removerImagem = $_POST['removerImagem'] ?? '0';

        // Buscar imagem atual no banco
        $stmt = $pdo->prepare("SELECT imagem FROM tarefas WHERE id = ?");
        $stmt->execute([$id]);
        $tarefa = $stmt->fetch(PDO::FETCH_ASSOC);

        $imagemAtual = $tarefa['imagem'] ?? null;

        $imagemNovaPath = null;

        if (isset($_FILES['imagem']) && $_FILES['imagem']['error'] == 0) {
            $extensao = pathinfo($_FILES['imagem']['name'], PATHINFO_EXTENSION);
            $nomeSeguro = uniqid('img_', true) . '.' . $extensao;
            $caminhoFinal = __DIR__ . '/../imagens/tarefas/' . $nomeSeguro;
            if (move_uploaded_file($_FILES['imagem']['tmp_name'], $caminhoFinal)) {
                $imagemNovaPath = 'imagens/tarefas/' . $nomeSeguro;

                // Excluir imagem antiga do servidor
                if (!empty($imagemAtual) && file_exists(__DIR__ . '/../' . $imagemAtual)) {
                    unlink(__DIR__ . '/../' . $imagemAtual);
                }
            }
        }

        $sql = "UPDATE tarefas SET data = ?, local = ?, tipo = ?, observacoes = ?, repeticao = ?";
        $params = [$data, $local, $tipo, $observacoes, $repeticao];
        
        session_start();
        $usuarioId = $_SESSION['usuario_id'] ?? 0;
        $nome = $_SESSION['usuario_nome'] ?? 'Desconhecido';

        if ($imagemNovaPath !== null) {
            $sql .= ", imagem = ?";
            $params[] = $imagemNovaPath;
        } elseif ($removerImagem === '1') {
            if (!empty($imagemAtual) && file_exists(__DIR__ . '/../' . $imagemAtual)) {
                unlink(__DIR__ . '/../' . $imagemAtual);
            }
            $sql .= ", imagem = NULL";
        }

        $sql .= " WHERE id = ?";
        $params[] = $id;

        $stmt = $pdo->prepare($sql);
        $stmt->execute($params);

        $response['sucesso'] = true;
        
    }
        registrarLog(
            $pdo,
            $usuarioId,
            $nome,
            "UPDATE",
            "Tarefas",
            "Atualizou tarefa ID $id"
        );
} catch (PDOException $e) {
    $response['erro'] = $e->getMessage();
}

echo json_encode($response);
?>
