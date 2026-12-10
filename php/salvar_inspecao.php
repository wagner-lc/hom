<?php
header('Content-Type: application/json');
require 'conexao.php';
require_once __DIR__ . '/garantir_usuario_quartos.php';
session_start();
require_once "log.php";
$usuarioId = $_SESSION['usuario_id'] ?? 0;
$nome = $_SESSION['usuario_nome'] ?? 'Desconhecido';
garantirColunaUsuarioQuartos($pdo);

//ini_set('display_errors', 1);
//error_reporting(E_ALL);

/*$nome = $_SESSION['usuario_nome'] ?? '';
if (!$nome) {
    echo json_encode(['success' => false, 'message' => 'Usuário não autenticado']);
    exit;
}

function sanitize($s) {
    return htmlspecialchars(strip_tags(trim((string)$s)));
}


// * Upload reaproveitando o padrão do modo edição

function handleUpload($file, $quartoId, $itemType, $subitem = null, $index) {
    if (!isset($file['error']) || $file['error'] !== UPLOAD_ERR_OK) return null;

    $ext = pathinfo($file['name'] ?? '', PATHINFO_EXTENSION);
    if ($ext === '') $ext = 'jpg';

    $dir = "../imagens/quartos/{$quartoId}";
    if (!is_dir($dir)) mkdir($dir, 0755, true);

    $filename = ($subitem ? "{$itemType}_{$subitem}" : $itemType) . "_{$index}.{$ext}";
    $path = "{$dir}/{$filename}";

    return move_uploaded_file($file['tmp_name'], $path)
        ? "imagens/quartos/{$quartoId}/{$filename}"
        : null;
}

function parseItemKey($key) {
    // padroniza underscores para hífen (evita problemas de seletor/escape)
    $key = str_replace('_','-',$key);
    $parts = explode('-', $key);
    $local = $parts[0] ?? '';
    $itemType = $parts[1] ?? '';
    $subParts = array_slice($parts, 2);
    $subitem = count($subParts) ? implode('-', $subParts) : null;
    return [sanitize($local), sanitize($itemType), $subitem ? sanitize($subitem) : null];
}

try {

    $payload = json_decode(file_get_contents('php://input'), true);
    if (!$payload && !empty($_POST)) {
        $payload = $_POST;
        if (isset($payload['itens']) && is_string($payload['itens'])) {
            $payload['itens'] = json_decode($payload['itens'], true) ?: [];
        }
    }

    if (!$payload || empty($payload['quarto_id'])) {
        throw new Exception('Dados inválidos ou quarto_id não fornecido');
    }

    $quartoId  = (int)$payload['quarto_id'];
    $itens     = is_array($payload['itens'] ?? null) ? $payload['itens'] : [];
    $observacoesGerais = sanitize($payload['observacoes'] ?? '');
    $dataAtual = date('Y-m-d H:i:s');

    $pdo->beginTransaction();

    // 1) Atualiza/insere cada item da inspeção (mantendo suas regras)
    foreach ($itens as $item) {
        $stmt1 = $pdo->prepare("
            INSERT INTO quartos_itens
            (quarto_id, local, item_type, subitem, status, observacoes, quantidade_funcionando, data_registro)
            VALUES (:quarto_id, :local, :item_type, :subitem, :status, :observacoes, :quantidade, :data_registro)
            ON DUPLICATE KEY UPDATE
                status = IF(quartos_itens.status = 'Novo', 'Novo', VALUES(status)),
                observacoes = IF(VALUES(observacoes) <> '', VALUES(observacoes), observacoes),
                quantidade_funcionando = IF(VALUES(quantidade_funcionando) <> 0, VALUES(quantidade_funcionando), quantidade_funcionando),
                data_registro = VALUES(data_registro),
                data_manutencao = IF(VALUES(status) = 'Ruim', VALUES(data_registro), data_manutencao)
        ");

        $stmt1->execute([
            ':quarto_id'    => $quartoId,
            ':local'        => sanitize($item['local'] ?? ''),
            ':item_type'    => sanitize($item['item_type'] ?? ''),
            ':subitem'      => $item['subitem'] !== '' ? sanitize($item['subitem']) : null,
            ':status'       => sanitize($item['status'] ?? ''),
            ':observacoes'  => sanitize($item['observacoes'] ?? ''),
            ':quantidade'   => isset($item['quantidade_funcionando']) ? (int)$item['quantidade_funcionando'] : 0,
            ':data_registro'=> $dataAtual
        ]);
    }

    // 2) Upload de fotos por item
    // Espera inputs como:
    //   <input type="file" name="foto1[quarto-porta-guarnicoes]">
    //   <input type="file" name="foto2[quarto-porta-guarnicoes]">
    //   <input type="file" name="foto3[quarto-porta-guarnicoes]">
    //
    // Também aceitamos fallback com nome "achatado":
    //   name="foto1-quarto-porta-guarnicoes" (menos recomendado)
    $processados = [];

    for ($i = 1; $i <= 3; $i++) {
        // --- Caso com colchetes: $_FILES["foto{$i}"] é um array associativo por itemKey
        if (isset($_FILES["foto{$i}"]) && is_array($_FILES["foto{$i}"]['name'])) {
            foreach ($_FILES["foto{$i}"]['name'] as $itemKey => $name) {
                if (!$name) continue;
                $err = $_FILES["foto{$i}"]['error'][$itemKey] ?? UPLOAD_ERR_NO_FILE;
                if ($err !== UPLOAD_ERR_OK) continue;

                [$local, $itemType, $subitem] = parseItemKey($itemKey);

                // monta um "file" unitário para reusar handleUpload
                $file = [
                    'name'     => $_FILES["foto{$i}"]['name'][$itemKey] ?? '',
                    'type'     => $_FILES["foto{$i}"]['type'][$itemKey] ?? '',
                    'tmp_name' => $_FILES["foto{$i}"]['tmp_name'][$itemKey] ?? '',
                    'error'    => $_FILES["foto{$i}"]['error'][$itemKey] ?? UPLOAD_ERR_NO_FILE,
                    'size'     => $_FILES["foto{$i}"]['size'][$itemKey] ?? 0,
                ];

                $path = handleUpload($file, $quartoId, $itemType, $subitem, $i);
                if ($path) {
                    $sqlFoto = "
                        INSERT INTO quartos_itens (quarto_id, local, item_type, subitem, foto{$i}, data_registro)
                        VALUES (?, ?, ?, ?, ?, ?)
                        ON DUPLICATE KEY UPDATE
                            foto{$i} = VALUES(foto{$i}),
                            data_registro = VALUES(data_registro)
                    ";
                    $pdo->prepare($sqlFoto)->execute([$quartoId, $local, $itemType, $subitem, $path, $dataAtual]);
                }
                $processados["foto{$i}|{$itemKey}"] = true;
            }
        }
    }

    // --- Fallback: campos "achatados" (ex.: name="foto1-quarto-porta-guarnicoes")
    // Útil caso você já tenha HTML assim e não queira trocar agora.
    foreach ($_FILES as $field => $file) {
        if (!preg_match('#^foto([123])-(.+)$#', $field, $m)) continue;
        $i = (int)$m[1];
        $itemKey = $m[2];

        // Evita processar duas vezes se já veio via colchetes
        if (!empty($processados["foto{$i}|{$itemKey}"])) continue;

        if (!isset($file['error']) || $file['error'] !== UPLOAD_ERR_OK) continue;

        [$local, $itemType, $subitem] = parseItemKey($itemKey);
        $path = handleUpload($file, $quartoId, $itemType, $subitem, $i);
        if ($path) {
            $sqlFoto = "
                INSERT INTO quartos_itens (quarto_id, local, item_type, subitem, foto{$i}, data_registro)
                VALUES (?, ?, ?, ?, ?, ?)
                ON DUPLICATE KEY UPDATE
                    foto{$i} = VALUES(foto{$i}),
                    data_registro = VALUES(data_registro)
            ";
            $pdo->prepare($sqlFoto)->execute([$quartoId, $local, $itemType, $subitem, $path, $dataAtual]);
        }
    }

    // 3) Histórico da inspeção - mantém apenas 1 registro por quarto/dia
    $dataHoje = date('Y-m-d'); // só data

    // Deleta inspeções existentes do mesmo quarto no mesmo dia
    $pdo->prepare("DELETE FROM inspecoes WHERE quarto_id = ? AND DATE(data_inspecao) = ?")
        ->execute([$quartoId, $dataHoje]);

    // Insere a nova inspeção
    $stmt2 = $pdo->prepare("
        INSERT INTO inspecoes (quarto_id, data_inspecao, observacoes, usuario_nome)
        VALUES (:quarto_id, :data_inspecao, :observacoes, :usuario_nome)
    ");
    $stmt2->execute([
        ':quarto_id'     => $quartoId,
        ':data_inspecao' => $dataAtual,
        ':observacoes'   => $observacoesGerais,
        ':usuario_nome'  => $nome
    ]);

    $pdo->commit();
    echo json_encode(['success' => true, 'message' => 'Inspeção salva com sucesso']);
} catch (PDOException $e) {
    if ($pdo->inTransaction()) $pdo->rollBack();
    error_log('Erro PDO: ' . $e->getMessage());
    echo json_encode(['success' => false, 'message' => 'Erro no banco de dados: ' . $e->getMessage()]);
} catch (Exception $e) {
    if ($pdo->inTransaction()) $pdo->rollBack();
    error_log('Erro Geral: ' . $e->getMessage());
    echo json_encode(['success' => false, 'message' => $e->getMessage()]);
}*/


$nome = $_SESSION['usuario_nome'] ?? '';
if (!$nome) {
    echo json_encode(['success' => false, 'message' => 'Usuário não autenticado']);
    exit;
}

function sanitize($s) {
    return htmlspecialchars(strip_tags(trim((string)$s)));
}

function normalizarStatusInspecaoPHP($status): ?string {
    $chave = mb_strtolower(trim((string)$status), 'UTF-8');
    $chave = strtr($chave, [
        'á' => 'a', 'à' => 'a', 'ã' => 'a', 'â' => 'a',
        'é' => 'e', 'ê' => 'e', 'í' => 'i',
        'ó' => 'o', 'ô' => 'o', 'õ' => 'o', 'ú' => 'u', 'ç' => 'c'
    ]);

    return [
        'novo' => 'novo',
        'bom' => 'bom',
        'ruim' => 'ruim',
        'manutencao' => 'manutencao',
        'atencao' => 'manutencao',
        'atencao necessaria' => 'manutencao'
    ][$chave] ?? null;
}

function handleUpload($file, $quartoId, $itemType, $subitem = null, $index) {
    if (!isset($file['error']) || $file['error'] !== UPLOAD_ERR_OK) return null;

    $ext = pathinfo($file['name'] ?? '', PATHINFO_EXTENSION);
    if ($ext === '') $ext = 'jpg';

    $dir = "../imagens/quartos/{$quartoId}";
    if (!is_dir($dir)) mkdir($dir, 0755, true);

    $filename = ($subitem ? "{$itemType}_{$subitem}" : $itemType) . "_{$index}.{$ext}";
    $path = "{$dir}/{$filename}";

    return move_uploaded_file($file['tmp_name'], $path)
        ? "imagens/quartos/{$quartoId}/{$filename}"
        : null;
}

function parseItemKey($key) {
    $key = str_replace('_','-',$key);
    $parts = explode('-', $key);
    $local = $parts[0] ?? '';
    $itemType = $parts[1] ?? '';
    $subParts = array_slice($parts, 2);
    $subitem = count($subParts) ? implode('-', $subParts) : null;
    return [sanitize($local), sanitize($itemType), $subitem ? sanitize($subitem) : null];
}

try {
    $payload = json_decode(file_get_contents('php://input'), true);
    if (!$payload && !empty($_POST)) {
        $payload = $_POST;
        if (isset($payload['itens']) && is_string($payload['itens'])) {
            $payload['itens'] = json_decode($payload['itens'], true) ?: [];
        }
    }

    if (!$payload || empty($payload['quarto_id'])) {
        throw new Exception('Dados inválidos ou quarto_id não fornecido');
    }

    $quartoId  = (int)$payload['quarto_id'];
    $itens     = is_array($payload['itens'] ?? null) ? $payload['itens'] : [];
    $dataAtual = date('Y-m-d H:i:s');

    $pdo->beginTransaction();

    // === INSERIR/ATUALIZAR ITENS (CHECK MANUAL) ===
    $observacoesGerais = sanitize($payload['observacoes'] ?? '');
    foreach ($itens as $item) {
        $local = sanitize($item['local'] ?? '');
        $tipo  = sanitize($item['item_type'] ?? '');
        $subitemRecebido = $item['subitem'] ?? null;
        $sub = ($subitemRecebido === null || trim((string)$subitemRecebido) === '')
            ? null
            : sanitize($subitemRecebido);
        $status = normalizarStatusInspecaoPHP($item['status'] ?? '');
        if ($status === null) {
            throw new InvalidArgumentException('A inspeção contém um status inválido. Selecione Novo, Bom, Ruim ou Atenção.');
        }
        $obs   = sanitize($item['observacoes'] ?? '');
        $qtd   = isset($item['quantidade_funcionando']) ? (int)$item['quantidade_funcionando'] : null;
        $unidades = isset($item['unidades']) ? (int)$item['unidades'] : null;

        // Verifica se já existe o item
        $check = $pdo->prepare("
            SELECT id FROM quartos_itens
            WHERE quarto_id = :quarto_id
              AND local = :local
              AND item_type = :item_type
              AND COALESCE(NULLIF(TRIM(subitem), ''), '') = COALESCE(:subitem, '')
            LIMIT 1
        ");
        $check->execute([
            ':quarto_id' => $quartoId,
            ':local'     => $local,
            ':item_type' => $tipo,
            ':subitem'   => $sub
        ]);

        if ($check->rowCount() > 0) {
            // Atualiza existente
            $row = $check->fetch(PDO::FETCH_ASSOC);
            $update = $pdo->prepare("
                UPDATE quartos_itens
                SET status = :status_salvar,
                    observacoes = CASE WHEN :observacoes <> '' THEN :observacoes ELSE observacoes END,
                    quantidade_funcionando = CASE WHEN :quantidade IS NOT NULL THEN :quantidade ELSE quantidade_funcionando END,
                    unidades = CASE WHEN :unidades IS NOT NULL THEN :unidades ELSE unidades END,
                    data_registro = :data_registro_atual,
                    usuario_nome = :usuario_nome
                WHERE id = :id
            ");
            $update->execute([
                ':status_salvar' => $status,
                ':observacoes'  => $obs,
                ':quantidade'   => $qtd,
                ':unidades'     => $unidades,
                ':data_registro_atual' => $dataAtual,
                ':usuario_nome' => $nome,
                ':id'           => $row['id']
            ]);
        } else {
            // Insere novo
            $insert = $pdo->prepare("
                INSERT INTO quartos_itens
                (quarto_id, local, item_type, subitem, status, observacoes, quantidade_funcionando, unidades, data_registro, usuario_nome)
                VALUES (:quarto_id, :local, :item_type, :subitem, :status_salvar, :observacoes, :quantidade, :unidades, :data_registro_insert, :usuario_nome)
            ");
            $insert->execute([
                ':quarto_id'    => $quartoId,
                ':local'        => $local,
                ':item_type'    => $tipo,
                ':subitem'      => $sub,
                ':status_salvar' => $status,
                ':observacoes'  => $obs,
                ':quantidade'   => $qtd,
                ':unidades'     => $unidades,
                ':data_registro_insert' => $dataAtual
                , ':usuario_nome' => $nome
            ]);

        }
    }

// 2) Upload de fotos por item
    // Espera inputs como:
    //   <input type="file" name="foto1[quarto-porta-guarnicoes]">
    //   <input type="file" name="foto2[quarto-porta-guarnicoes]">
    //   <input type="file" name="foto3[quarto-porta-guarnicoes]">
    //
    // Também aceitamos fallback com nome "achatado":
    //   name="foto1-quarto-porta-guarnicoes" (menos recomendado)
    $processados = [];

    for ($i = 1; $i <= 3; $i++) {
        // --- Caso com colchetes: $_FILES["foto{$i}"] é um array associativo por itemKey
        if (isset($_FILES["foto{$i}"]) && is_array($_FILES["foto{$i}"]['name'])) {
            foreach ($_FILES["foto{$i}"]['name'] as $itemKey => $name) {
                if (!$name) continue;
                $err = $_FILES["foto{$i}"]['error'][$itemKey] ?? UPLOAD_ERR_NO_FILE;
                if ($err !== UPLOAD_ERR_OK) continue;

                [$local, $itemType, $subitem] = parseItemKey($itemKey);

                // monta um "file" unitário para reusar handleUpload
                $file = [
                    'name'     => $_FILES["foto{$i}"]['name'][$itemKey] ?? '',
                    'type'     => $_FILES["foto{$i}"]['type'][$itemKey] ?? '',
                    'tmp_name' => $_FILES["foto{$i}"]['tmp_name'][$itemKey] ?? '',
                    'error'    => $_FILES["foto{$i}"]['error'][$itemKey] ?? UPLOAD_ERR_NO_FILE,
                    'size'     => $_FILES["foto{$i}"]['size'][$itemKey] ?? 0,
                ];

                $path = handleUpload($file, $quartoId, $local, $itemType, $subitem, $i);
                if ($path) {
                    $sqlFoto = "
                        INSERT INTO quartos_itens (quarto_id, local, item_type, subitem, foto{$i}, data_registro)
                        VALUES (?, ?, ?, ?, ?, ?)
                        ON DUPLICATE KEY UPDATE
                            foto{$i} = VALUES(foto{$i}),
                            data_registro = VALUES(data_registro)
                    ";
                    $pdo->prepare($sqlFoto)->execute([$quartoId, $local, $itemType, $subitem, $path, $dataAtual]);
                }
                $processados["foto{$i}|{$itemKey}"] = true;
            }
        }
    }

    // --- Fallback: campos "achatados" (ex.: name="foto1-quarto-porta-guarnicoes")
    // Útil caso você já tenha HTML assim e não queira trocar agora.
    foreach ($_FILES as $field => $file) {
        if (!preg_match('#^foto([123])-(.+)$#', $field, $m)) continue;
        $i = (int)$m[1];
        $itemKey = $m[2];

        // Evita processar duas vezes se já veio via colchetes
        if (!empty($processados["foto{$i}|{$itemKey}"])) continue;

        if (!isset($file['error']) || $file['error'] !== UPLOAD_ERR_OK) continue;

        [$local, $itemType, $subitem] = parseItemKey($itemKey);
        $path = handleUpload($file, $quartoId, $itemType, $subitem, $i);
        if ($path) {
            $sqlFoto = "
                INSERT INTO quartos_itens (quarto_id, local, item_type, subitem, foto{$i}, data_registro)
                VALUES (?, ?, ?, ?, ?, ?)
                ON DUPLICATE KEY UPDATE
                    foto{$i} = VALUES(foto{$i}),
                    data_registro = VALUES(data_registro)
            ";
            $pdo->prepare($sqlFoto)->execute([$quartoId, $local, $itemType, $subitem, $path, $dataAtual]);
        }
    }


    // === HISTÓRICO DE INSPEÇÃO (só 1 por dia/quarto) ===
    $dataHoje = date('Y-m-d');
    $pdo->prepare("DELETE FROM inspecoes WHERE quarto_id = ? AND DATE(data_inspecao) = ?")
        ->execute([$quartoId, $dataHoje]);

    $stmt2 = $pdo->prepare("
        INSERT INTO inspecoes (quarto_id, data_inspecao, observacoes, usuario_nome)
        VALUES (:quarto_id, :data_inspecao, :observacoes, :usuario_nome)
    ");
    $stmt2->execute([
        ':quarto_id'     => $quartoId,
        ':data_inspecao' => $dataAtual,
        ':observacoes'   => $observacoesGerais,
        ':usuario_nome'  => $nome
    ]);
    registrarLog(
        $pdo,
        $usuarioId,
        $nome,
        "CREATE",
        "Inspeção",
        "criou uma inspeção no quarto $quartoId."
    );

    $pdo->commit();
    echo json_encode(['success' => true, 'message' => 'Inspeção salva com sucesso']);
} catch (PDOException $e) {
    if ($pdo->inTransaction()) $pdo->rollBack();
    error_log('Erro PDO: ' . $e->getMessage());
    echo json_encode(['success' => false, 'message' => 'Erro no banco de dados: ' . $e->getMessage()]);
} catch (Exception $e) {
    if ($pdo->inTransaction()) $pdo->rollBack();
    error_log('Erro Geral: ' . $e->getMessage());
    if ($e instanceof InvalidArgumentException) {
        http_response_code(422);
    }
    echo json_encode(['success' => false, 'message' => $e->getMessage()]);
}

