<?php
require_once 'conexao.php';

// Ativar apenas em desenvolvimento
error_reporting(E_ALL);
ini_set('display_errors', 1);

header('Content-Type: application/json');

function sanitize($data) {
    return htmlspecialchars(strip_tags(trim($data)));
}

//Processa upload de foto e retorna o caminho relativo

function handleUpload($file, $quartoNumero, $campoId, $index) {
    if ($file['error'] !== UPLOAD_ERR_OK) return null;
    
    $ext = strtolower(pathinfo($file['name'], PATHINFO_EXTENSION));
    $allowed = ['jpg', 'jpeg', 'png', 'gif'];
    
    if (!in_array($ext, $allowed)) {
        throw new Exception('Tipo de arquivo não permitido. Use apenas JPG, PNG ou GIF.');
    }

    // Pasta é SEMPRE o número do quarto
    $dir = "../imagens/quartos/{$quartoNumero}";
    
    if (!is_dir($dir)) {
        mkdir($dir, 0755, true);
    }

    $filename = "campo_{$campoId}_foto{$index}_" . time() . ".{$ext}";
    $path = "{$dir}/{$filename}";

    if (move_uploaded_file($file['tmp_name'], $path)) {
        return "imagens/quartos/{$quartoNumero}/{$filename}";
    }
    
    throw new Exception('Falha ao mover arquivo enviado.');
}


 //Exclui fotos associadas a um campo
 
function deletePhotos($campoId) {
    $quartoNumero = preg_replace('/[^0-9]/', '', $campoId);
    $dir = "../imagens/quartos/{$quartoNumero}";
    
    if (is_dir($dir)) {
        $files = glob("{$dir}/campo_{$campoId}_foto*");
        foreach ($files as $file) {
            if (is_file($file)) {
                unlink($file);
            }
        }
        
        // Remove o diretório se estiver vazio
        if (count(glob("{$dir}/*")) === 0) {
            rmdir($dir);
        }
    }
    
    return true;
}


try {
    if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
        throw new Exception('Método não permitido. Use POST.');
    }

    if (!isset($_POST['acao'])) {
        throw new Exception('Parâmetro "acao" não especificado.');
    }

    $acao = $_POST['acao'];

    // Ação: Salvar campo
    if ($acao === 'salvar') {
        // Validação dos campos obrigatórios
        $required = ['campo_id', 'campo_nome', 'status'];
        foreach ($required as $field) {
            if (empty($_POST[$field])) {
                throw new Exception("Campo obrigatório '{$field}' não informado.");
            }
        }

        $campoId = sanitize($_POST['campo_id']);
        
        $dados = [
            'nome' => sanitize($_POST['campo_nome']),
            'status' => sanitize($_POST['status']),
            'observacao' => sanitize($_POST['observacao'] ?? '')
            
        ];

        $quarto_id = sanitize($_POST['quarto_id'] ?? null);

        // Processar upload de fotos
        $fotos = [];
        for ($i = 1; $i <= 2; $i++) {
            if (!empty($_FILES["foto_{$i}"]) && $_FILES["foto_{$i}"]['error'] === UPLOAD_ERR_OK) {
                $fotos[$i] = handleUpload($_FILES["foto_{$i}"], $campoId, $i);
            }
        }

        // Verificar se o campo já existe
        $stmt = $pdo->prepare("SELECT id FROM campos WHERE campo_id = ?");
        $stmt->execute([$campoId]);
        $exists = $stmt->fetch();

        // Construir a query dinamicamente
        if ($exists) {
            // UPDATE
            $sql = "UPDATE campos SET nome = ?, status = ?, observacao = ?, data_atualizacao = NOW(), quarto_id = ?";
            $params = [$dados['nome'], $dados['status'], $dados['observacao'], $quarto_id];

            // Adicionar fotos se foram enviadas
            for ($i = 1; $i <= 2; $i++) {
                if (isset($fotos[$i])) {
                    $sql .= ", foto{$i} = ?";
                    $params[] = $fotos[$i]?? null;
                }
            }

            $sql .= " WHERE campo_id = ?";
            $params[] = $campoId;

        } else {
            // INSERT
            $sql = "INSERT INTO campos (campo_id, nome, status, observacao, data_criacao, data_atualizacao, quarto_id";
            $params = [$campoId, $dados['nome'], $dados['status'], $dados['observacao'], $quarto_id];

            // Placeholders para os valores
            $placeholders = "?, ?, ?, ?, NOW(), NOW(), ?";

            // Adicionar fotos (mesmo que sejam NULL)
            for ($i = 1; $i <= 2; $i++) {
                $sql .= ", foto{$i}";
                $placeholders .= ", ?";
                $params[] = $fotos[$i] ?? null;
            }

            $sql .= ") VALUES ({$placeholders})";
        }

        // Executar a query
        $stmt = $pdo->prepare($sql);
        if (!$stmt->execute($params)) {
            throw new Exception('Falha ao executar a query no banco de dados.');
        }

        // Retornar sucesso com informações das fotos
        echo json_encode([
            'success' => true,
            'fotos' => [
                'foto1' => $fotos[1] ?? null,
                'foto2' => $fotos[2] ?? null
            ],
            'message' => 'Campo salvo com sucesso!'
        ]);

    // Ação: Excluir campo
    } elseif ($acao === 'excluir') {
        if (empty($_POST['campo_id'])) {
            throw new Exception('ID do campo não informado para exclusão.');
        }

        $campoId = sanitize($_POST['campo_id']);

        // Iniciar transação para garantir integridade
        $pdo->beginTransaction();

        try {
            // 1. Excluir as fotos do servidor
            deletePhotos($campoId);

            // 2. Excluir o registro do banco de dados
            $stmt = $pdo->prepare("DELETE FROM campos WHERE campo_id = ?");
            $stmt->execute([$campoId]);

            if ($stmt->rowCount() === 0) {
                throw new Exception('Nenhum campo encontrado com este ID.');
            }

            $pdo->commit();

            echo json_encode([
                'success' => true,
                'message' => 'Campo e fotos associadas excluídos com sucesso!'
            ]);

        } catch (Exception $e) {
            $pdo->rollBack();
            throw $e;
        }

    } else {
        throw new Exception('Ação não reconhecida. Use "salvar" ou "excluir".');
    }

} catch (PDOException $e) {
    echo json_encode([
        'success' => false,
        'message' => 'Erro no banco de dados: ' . $e->getMessage(),
        'error_code' => $e->getCode()
    ]);
} catch (Exception $e) {
    echo json_encode([
        'success' => false,
        'message' => 'Erro: ' . $e->getMessage()
    ]);
}
?>