<?php
require 'conexao.php';
require_once __DIR__ . '/garantir_usuario_quartos.php';
session_start();
require_once "log.php";
$usuarioId = $_SESSION['usuario_id'] ?? 0;
$nome = $_SESSION['usuario_nome'] ?? 'Desconhecido';
garantirColunaUsuarioQuartos($pdo);

header('Content-Type: application/json');
error_log("=== salvar_item_quarto.php iniciado ===");

// Limpeza básica
function sanitize($data) {
    return htmlspecialchars(strip_tags(trim($data)));
}

/**
 * handleUpload
 * - $file: estrutura de $_FILES['fotoX']
 * - $quartoId: id do quarto
 * - $itemType: string (ex: "parede")
 * - $subitem: string|null (ex: "espelho")
 * - $campoNome: nome do campo vindo do form (ex: "foto1" ou "foto_parede_espelho")
 *
 * Retorna URL relativa ("imagens/quartos/101/nome.jpg") ou null em falha.
 */
function handleUpload($file, $quartoId, $itemType, $subitem, $campoNome) {
    if (!isset($file) || $file['error'] !== UPLOAD_ERR_OK) {
        error_log("handleUpload: arquivo ausente ou erro code={$file['error']}");
        return null;
    }

    $ext = strtolower(pathinfo($file['name'], PATHINFO_EXTENSION));
    if ($ext === '') $ext = 'jpg';

    $dir = __DIR__ . "/../imagens/quartos/{$quartoId}";

    if (!is_dir($dir)) {
        if (!mkdir($dir, 0755, true)) {
            error_log("handleUpload: falha ao criar diretório {$dir}");
            return null;
        }
    }

    // Normaliza itemType/subitem para ficar limpo no filename
    $it = preg_replace('/[^a-z0-9_]+/i', '_', strtolower($itemType ?: 'item'));
    $si = $subitem ? preg_replace('/[^a-z0-9_]+/i', '_', strtolower($subitem)) : null;

    // Tentar extrair índice do nome do campo (ex: foto1 -> 1). Se não houver, calculamos pelo glob.
    $index = null;
    if (preg_match('/(\d+)$/', $campoNome, $m)) {
        $index = (int)$m[1];
    }

    // Se não obtemos índice do campo, contamos arquivos existentes para esse item/subitem e somamos 1
    if ($index === null || $index <= 0) {
        if ($si) {
            $pattern = "{$dir}/{$it}_{$si}_*." . $ext;
        } else {
            $pattern = "{$dir}/{$it}_*." . $ext;
        }
        $existentes = glob($pattern);
        $index = count($existentes) + 1;
    } else {
        // Mesmo que venha foto1/foto2, vamos garantir que o índice não conflite: se já existir, incrementa até achar livre
        $try = $index;
        do {
            $fname = $si ? "{$it}_{$si}_{$try}_" . time() . ".{$ext}" : "{$it}_{$try}_" . time() . ".{$ext}";
            $pathTry = "{$dir}/{$fname}";
            if (!file_exists($pathTry)) break;
            $try++;
        } while ($try < 1000);
        $index = $try;
    }

    // montar filename padronizado
    $timestamp = time();
    if ($si) {
        $filename = "{$it}_{$si}_{$index}_{$timestamp}.{$ext}";
    } else {
        $filename = "{$it}_{$index}_{$timestamp}.{$ext}";
    }

    $pathDestino = "{$dir}/{$filename}";

    if (!move_uploaded_file($file['tmp_name'], $pathDestino)) {
        error_log("handleUpload: move_uploaded_file falhou tmp={$file['tmp_name']} -> {$pathDestino}");
        return null;
    }

    $urlRelativa = "imagens/quartos/{$quartoId}/{$filename}";
    error_log("handleUpload: upload OK -> {$urlRelativa}");
    return $urlRelativa;
}

/*
 Detectar se veio FormData (com arquivos) ou JSON.
 Se houver $_FILES então é FormData. Caso contrário, tentar JSON no php://input.
*/
if (!empty($_FILES)) {
    $dadosRaw = $_POST; // FormData preenche $_POST
    $isFormData = true;
    error_log("Request: FormData detectado. \$_FILES keys: " . implode(',', array_keys($_FILES)));
} else {
    $raw = file_get_contents('php://input');
    $decoded = json_decode($raw, true);
    if (json_last_error() === JSON_ERROR_NONE && is_array($decoded)) {
        $dadosRaw = $decoded;
        $isFormData = false;
        error_log("Request: JSON detectado");
    } else {
        // também aceitar POST tradicional (application/x-www-form-urlencoded)
        $dadosRaw = $_POST;
        $isFormData = false;
        error_log("Request: fallback para \$_POST (nenhum arquivo)");
    }
}
// ... depois de detectar $dadosRaw (FormData / JSON) mas ANTES das validações mínimas
// Inserir este bloco:

if (
    (isset($dadosRaw['acao']) && $dadosRaw['acao'] === 'editar_status')
    || isset($dadosRaw['alteracoes'])
) {
    // aceitar tanto FormData (campo 'alteracoes') quanto JSON com { acao: 'editar_status', alteracoes: {...} }
    $rawAlter = $dadosRaw['alteracoes'] ?? null;
    if ($rawAlter === null && isset($_POST['alteracoes'])) {
        $rawAlter = $_POST['alteracoes']; // caso venha por FormData e nosso $dadosRaw não capture (fallback)
    }

    if (!$rawAlter) {
        http_response_code(400);
        echo json_encode(['success' => false, 'message' => 'alteracoes não fornecido']);
        exit;
    }

    $alteracoes = is_string($rawAlter) ? json_decode($rawAlter, true) : $rawAlter;
    if (!is_array($alteracoes)) {
        http_response_code(400);
        echo json_encode(['success' => false, 'message' => 'alteracoes inválido']);
        exit;
    }

    // Iterar e aplicar mudanças no banco. Os status são persistidos em minúsculas;
    // a busca tolera diferenças de caixa e subitem NULL/vazio em registros antigos.
    $aplicados = [];
    try {
        $pdo->beginTransaction();
        foreach ($alteracoes as $quartoId => $dadosAlter) {
            // Espera: { local, item_type, subitem, status }
            $quartoIdNum = (int)$quartoId;
            $local = isset($dadosAlter['local']) ? $dadosAlter['local'] : null;
            $item_type = isset($dadosAlter['item_type']) ? $dadosAlter['item_type'] : null;
            $subitem = isset($dadosAlter['subitem']) && $dadosAlter['subitem'] !== '' ? $dadosAlter['subitem'] : null;
            $statusOriginal = trim((string)($dadosAlter['status'] ?? ''));
            $statusSemAcento = iconv('UTF-8', 'ASCII//TRANSLIT//IGNORE', $statusOriginal);
            $status = strtolower($statusSemAcento !== false ? $statusSemAcento : $statusOriginal);
            $status = preg_replace('/\s+/', ' ', $status);
            $status = [
                'atenção necessária' => 'manutencao',
                'atencao necessaria' => 'manutencao',
                'manutenção' => 'manutencao'
            ][$status] ?? $status;

            if (!$quartoIdNum || !$local || !$item_type || !in_array($status, ['novo', 'bom', 'ruim', 'manutencao', 'n/a'], true)) {
                // pula entradas inválidas
                continue;
            }

            $subitemNormalizado = trim((string)$subitem);
            $params = [
                ':status' => $status,
                ':data_registro' => date('Y-m-d H:i:s'),
                ':usuario_nome' => $nome,
                ':quarto_id' => $quartoIdNum,
                ':local' => trim((string)$local),
                ':item_type' => trim((string)$item_type),
                ':subitem' => $subitemNormalizado
            ];
            $whereParams = [
                ':quarto_id' => $quartoIdNum,
                ':local' => trim((string)$local),
                ':item_type' => trim((string)$item_type),
                ':subitem' => $subitemNormalizado
            ];
            $where = "quarto_id = :quarto_id
                      AND LOWER(TRIM(local)) = LOWER(:local)
                      AND LOWER(TRIM(item_type)) = LOWER(:item_type)
                      AND LOWER(TRIM(COALESCE(subitem, ''))) = LOWER(:subitem)";

            // Verifica existência separadamente: rowCount() pode ser zero quando
            // o valor já era igual, e isso não deve criar uma linha duplicada.
            $stmtExiste = $pdo->prepare("SELECT id FROM quartos_itens WHERE {$where} LIMIT 1");
            $stmtExiste->execute($whereParams);
            $idsExistentes = $stmtExiste->fetchAll(PDO::FETCH_COLUMN);

            if ($idsExistentes) {
                $stmtUpd = $pdo->prepare("UPDATE quartos_itens
                    SET status = :status, data_registro = :data_registro,
                        usuario_nome = :usuario_nome
                    WHERE {$where}");
                $stmtUpd->execute($params);
            } else {
                $sqlIns = "INSERT INTO quartos_itens (quarto_id, local, item_type, subitem, status, data_registro, usuario_nome)
                           VALUES (:quarto_id, :local, :item_type, :subitem, :status, :data_registro, :usuario_nome)";
                $stmtIns = $pdo->prepare($sqlIns);
                $stmtIns->execute($params);
            }
            registrarLog(
                $pdo,
                $usuarioId,
                $nome,
                "UPDATE",
                "Status dos quartos",
                "editou status de $item_type do quarto $quartoIdNum para $status."
            );
            $aplicados[] = ['quarto' => $quartoIdNum, 'action' => $idsExistentes ? 'update' : 'insert'];
        }

        $pdo->commit();
        echo json_encode(['success' => true, 'message' => 'Status em massa aplicados', 'aplicados' => $aplicados], JSON_UNESCAPED_UNICODE);
        exit;
    } catch (PDOException $e) {
        if ($pdo->inTransaction()) $pdo->rollBack();
        error_log("ERRO editar_status em massa: " . $e->getMessage());
        http_response_code(500);
        echo json_encode(['success' => false, 'message' => 'Erro no banco', 'error' => $e->getMessage()]);
        exit;
    }
}

// ... segue a validação MINIMA original abaixo

// validações mínimas
if (empty($dadosRaw['quarto_id']) || empty($dadosRaw['local']) || empty($dadosRaw['item_type'])) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'quarto_id, local e item_type são obrigatórios']);
    exit;
}

// preparar dados sanitizados
$dados = [
    'quarto_id' => (int)$dadosRaw['quarto_id'],
    'local' => sanitize($dadosRaw['local']),
    'item_type' => sanitize($dadosRaw['item_type']),
    'subitem' => isset($dadosRaw['subitem']) && $dadosRaw['subitem'] !== '' ? sanitize($dadosRaw['subitem']) : null,
    'data_manutencao' => !empty($dadosRaw['data_manutencao']) ? $dadosRaw['data_manutencao'] : date('Y-m-d H:i:s'),
    'status' => $dadosRaw['status'] ?? null,
    'pintura' => $dadosRaw['pintura'] ?? null,
    'observacoes' => sanitize($dadosRaw['observacoes'] ?? ''),
    'quantidade_funcionando' => isset($dadosRaw['quantidade_funcionando']) ? (int)$dadosRaw['quantidade_funcionando'] : null,
    'medidas' => sanitize($dadosRaw['medidas'] ?? ''),
    'unidades' => isset($dadosRaw['unidades']) ? (int)$dadosRaw['unidades'] : null,
    'bloqueio' => $dadosRaw['bloqueio'] ?? null,
    'data_registro' => date('Y-m-d H:i:s'),
    'usuario_nome' => $nome
];

// preparar chaves de foto para garantir existência nas queries
$fotoCampos = ['foto1','foto2','foto3'];
foreach ($fotoCampos as $f) {
    if (!array_key_exists($f, $dados)) $dados[$f] = null;
}

// === Se houver arquivos enviados, processá-los e atualizar $dados com as URLs retornadas ===
if (!empty($_FILES)) {
    // iterar apenas por foto1..foto3 preferencialmente; caso o front envie outros nomes, também processamos
    foreach ($fotoCampos as $campo) {
        if (!empty($_FILES[$campo]['name'])) {
            $uploaded = handleUpload($_FILES[$campo], $dados['quarto_id'], $dados['item_type'], $dados['subitem'], $campo);
            if ($uploaded) {
                $dados[$campo] = $uploaded;
            }
        }
    }

    // processar qualquer outro campo de arquivo (caso exista)
    foreach ($_FILES as $campo => $file) {
        if (in_array($campo, $fotoCampos)) continue; // já processados
        // se o campo tiver formato custom, ainda assim tentamos gerar nome amigável usando item_type/subitem
        $uploaded = handleUpload($file, $dados['quarto_id'], $dados['item_type'], $dados['subitem'], $campo);
        if ($uploaded) {
            // se campo é fotoX, sobrescreve, senão cria campo novo
            $dados[$campo] = $uploaded;
        }
    }
}

// === Agora faz UPDATE ou INSERT incluindo foto1..foto3 ===
try {
    // montar SQL UPDATE (inclui foto1..foto3)
    $sqlUpdate = "UPDATE quartos_itens
        SET status = :status,
            pintura = :pintura,
            observacoes = :observacoes,
            quantidade_funcionando = :quantidade_funcionando,
            medidas = :medidas,
            unidades = :unidades,
            bloqueio = :bloqueio,
            data_manutencao = :data_manutencao,
            data_registro = :data_registro,
            usuario_nome = :usuario_nome,
            foto1 = COALESCE(:foto1, foto1),
            foto2 = COALESCE(:foto2, foto2),
            foto3 = COALESCE(:foto3, foto3)
        WHERE quarto_id = :quarto_id
          AND local = :local
          AND item_type = :item_type
          " . ($dados['subitem'] === null ? "AND subitem IS NULL" : "AND subitem = :subitem");

    $stmt = $pdo->prepare($sqlUpdate);

    // Bind: se subitem for null, não precisa passar :subitem
    if ($dados['subitem'] === null) {
        // remover chave subitem temporariamente do array para executar
        $bindDados = $dados;
        unset($bindDados['subitem']);
        $stmt->execute($bindDados);
    } else {
        $stmt->execute($dados);
    }

    if ($stmt->rowCount() === 0) {
        // INSERT dinâmico (garante que foto1..foto3 estejam nas colunas se vieram)
        $columns = array_keys($dados);
        $placeholders = array_map(fn($c) => ':' . $c, $columns);
        $sqlInsert = "INSERT INTO quartos_itens (" . implode(", ", $columns) . ")
            VALUES (" . implode(", ", $placeholders) . ")";
        $stmt = $pdo->prepare($sqlInsert);
        $stmt->execute($dados);
        error_log("DB: registro inserido (quarto {$dados['quarto_id']}).");
    } else {
        error_log("DB: registro atualizado (quarto {$dados['quarto_id']}).");
    }

    echo json_encode(['success' => true, 'message' => 'Item salvo com sucesso', 'fotos' => [
        'foto1' => $dados['foto1'] ?? null,
        'foto2' => $dados['foto2'] ?? null,
        'foto3' => $dados['foto3'] ?? null
    ]], JSON_UNESCAPED_UNICODE);
    exit;
} catch (PDOException $e) {
    error_log("DB ERROR: " . $e->getMessage());
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Erro no banco: ' . $e->getMessage()]);
    exit;
}
