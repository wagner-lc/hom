<?php
header('Content-Type: application/json');
require_once __DIR__ . '/conexao.php';
require_once __DIR__ . '/garantir_colunas_lembrete.php';
session_start();
require_once "log.php";
$usuarioId = $_SESSION['usuario_id'] ?? 0;
$nome = $_SESSION['usuario_nome'] ?? 'Desconhecido';
$response = ['sucesso' => false, 'erro' => ''];

try {
    garantirColunasLembrete($pdo);
    if ($_SERVER['REQUEST_METHOD'] === 'POST') {
        $id = $_POST['id'] ?? null;
        $data = $_POST['data'] ?? null;
        $problema = $_POST['problema'] ?? null;
        $tipo = $_POST['tipo'] ?? null;
        $observacoes = $_POST['observacoes'] ?? null;
        $removerImagem = $_POST['removerImagemManutencao'] ?? '0';

        $checkout = $_POST['checkout'] ?? '';
        $lembrete = trim((string)($_POST['lembrete'] ?? ''));
        $lembrete = $lembrete === '' ? null : str_replace('T', ' ', $lembrete);
        if ($lembrete !== null && strlen($lembrete) === 16) $lembrete .= ':00';
        $prioridade = isset($_POST['prioridade']) ? (int)$_POST['prioridade'] : 0;

        // Pega usuário da sessão (ignora qualquer valor vindo do front)
        $usuario = $_SESSION['usuario_nome'] ?? 'desconhecido';

        // Buscar a imagem atual
        $stmt = $pdo->prepare("SELECT imagem, lembrete FROM manutencoes WHERE id = ?");
        $stmt->execute([$id]);
        $manutencao = $stmt->fetch(PDO::FETCH_ASSOC);
        $imagemAtual = $manutencao['imagem'] ?? null;
        $lembreteAtual = $manutencao['lembrete'] ?? null;

        $imagemNovaPath = null;

        // Processar nova imagem se foi enviada
        if (isset($_FILES['imagem']) && $_FILES['imagem']['error'] == UPLOAD_ERR_OK) {
            $tiposPermitidos = ['image/jpeg', 'image/png', 'image/gif'];
            if (!in_array($_FILES['imagem']['type'], $tiposPermitidos)) {
                throw new Exception('Tipo de arquivo não permitido');
            }

            $extensao = pathinfo($_FILES['imagem']['name'], PATHINFO_EXTENSION);
            $nomeSeguro = uniqid('img_', true) . '.' . $extensao;
            $caminhoFinal = __DIR__ . '/../imagens/tarefas/' . $nomeSeguro;
            
            if (move_uploaded_file($_FILES['imagem']['tmp_name'], $caminhoFinal)) {
                $imagemNovaPath = 'imagens/tarefas/' . $nomeSeguro;
                
                // Remover imagem antiga se existir
                if (!empty($imagemAtual) && file_exists(__DIR__ . '/../' . $imagemAtual)) {
                    unlink(__DIR__ . '/../' . $imagemAtual);
                }
            }
        }

        // Construir a query de atualização
        $sql = "UPDATE manutencoes 
                   SET data = ?, problema = ?, tipo = ?, observacoes = ?, usuario_nome = ?, checkout = ?, lembrete = ?, prioridade = ?";
        $params = [$data, $problema, $tipo, $observacoes, $usuario, $checkout, $lembrete, $prioridade];

        if (($lembreteAtual ?: null) !== $lembrete) {
            $sql .= ", lembrete_proximo = NULL, lembrete_silenciado = 0, lembrete_ultima_interacao = NULL, lembrete_ultima_acao = NULL";
        }

        // Se foi enviada nova imagem ou marcado para remover
        if ($imagemNovaPath !== null) {
            $sql .= ", imagem = ?";
            $params[] = $imagemNovaPath;
        } elseif ($removerImagem === '1') {
            // Remover a imagem existente
            if (!empty($imagemAtual) && file_exists(__DIR__ . '/../' . $imagemAtual)) {
                unlink(__DIR__ . '/../' . $imagemAtual);
            }
            $sql .= ", imagem = NULL";
        }

        $sql .= " WHERE id = ?";
        $params[] = $id;

        // Executar a atualização
        $stmt = $pdo->prepare($sql);
        if (!$stmt->execute($params)) {
            throw new Exception('Erro ao atualizar no banco de dados');
        }

        $response['sucesso'] = true;
        registrarLog(
            $pdo,
            $usuarioId,
            $nome,
            "UPDATE",
            "Manutenções",
            "editou a manutenção $problema."
        );
    }
} catch (PDOException $e) {
    $response['erro'] = 'Erro no banco de dados: ' . $e->getMessage();
} catch (Exception $e) {
    $response['erro'] = $e->getMessage();
}

echo json_encode($response);
