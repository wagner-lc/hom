<?php
// sincronizar_fotos_itens.php — versão segura, evita duplicações e associa fotos já existentes corretamente

ini_set('display_errors', 1);
ini_set('display_startup_errors', 1);
error_reporting(E_ALL);

require 'php/conexao.php';

try {
    $baseDir = __DIR__ . '/imagens/quartos';
    if (!is_dir($baseDir)) {
        throw new Exception("Diretório base não encontrado: {$baseDir}");
    }

    $exts = ['jpg','jpeg','png','gif','webp'];
    $dirs = glob($baseDir . '/*', GLOB_ONLYDIR);

    if (!$dirs) {
        echo "Nenhuma pasta de quartos encontrada em {$baseDir}\n";
        exit;
    }

    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

    foreach ($dirs as $dir) {
        $quartoId = basename($dir);
        if (!ctype_digit($quartoId)) continue;

        $arquivos = [];
        foreach ($exts as $e) {
            foreach (glob("{$dir}/*.{$e}") as $f) $arquivos[] = $f;
        }
        if (empty($arquivos)) continue;

        foreach ($arquivos as $arquivo) {
            $arquivoBase = basename($arquivo);
            $nomeSemExt = pathinfo($arquivoBase, PATHINFO_FILENAME);
            $nomeNorm = str_replace(['-', ' '], '_', $nomeSemExt);
            $partes = explode('_', $nomeNorm);
            $itemType = strtolower($partes[0] ?? '');
            $subitem = isset($partes[1]) ? strtolower($partes[1]) : null;
            if ($itemType === '') continue;

            $urlRelativa = "imagens/quartos/{$quartoId}/{$arquivoBase}";

            // 🔍 1. Verificar se o arquivo já está cadastrado
            $check = $pdo->prepare("
                SELECT id FROM quartos_itens 
                WHERE quarto_id = :qid 
                AND (
                    foto1 = :foto OR 
                    foto2 = :foto OR 
                    foto3 = :foto
                )
            ");
            $check->execute([':qid' => $quartoId, ':foto' => $urlRelativa]);
            if ($check->fetch()) {
                echo "⏩ Já cadastrado: {$urlRelativa}<br>";
                continue;
            }

            // 🔎 2. Encontrar o registro correspondente
            $sql = "
                SELECT id, foto1, foto2, foto3
                FROM quartos_itens
                WHERE quarto_id = :quarto_id
                  AND LOWER(item_type) = :item_type
            ";
            $params = [':quarto_id' => (int)$quartoId, ':item_type' => $itemType];
            if ($subitem !== null) {
                $sql .= " AND (LOWER(subitem) = :subitem OR subitem IS NULL)";
                $params[':subitem'] = $subitem;
            }
            $sql .= " LIMIT 1";
            $stmt = $pdo->prepare($sql);
            $stmt->execute($params);
            $item = $stmt->fetch(PDO::FETCH_ASSOC);

            if (!$item) {
                echo "⚠️ Nenhum registro encontrado para {$quartoId} / {$itemType} / {$subitem}<br>";
                continue;
            }

            // 📸 3. Escolher campo vazio
            $campo = null;
            if (empty($item['foto1'])) $campo = 'foto1';
            elseif (empty($item['foto2'])) $campo = 'foto2';
            elseif (empty($item['foto3'])) $campo = 'foto3';

            if (!$campo) {
                echo "ℹ️ Registro id={$item['id']} já possui 3 fotos, ignorado: {$arquivoBase}<br>";
                continue;
            }

            // 💾 4. Atualizar banco
            $upd = $pdo->prepare("UPDATE quartos_itens SET {$campo} = :foto WHERE id = :id");
            $upd->execute([':foto' => $urlRelativa, ':id' => $item['id']]);
            echo "✅ Foto adicionada: quarto={$quartoId}, item={$itemType}, subitem={$subitem}, campo={$campo}<br>";
        }
    }

    echo "<hr><strong>Sincronização concluída sem duplicações!</strong>";
} catch (Exception $ex) {
    echo "<pre>Erro: " . htmlspecialchars($ex->getMessage()) . "\n\n" . htmlspecialchars($ex->getTraceAsString()) . "</pre>";
    error_log("Erro sincronizar_fotos_itens.php: " . $ex->getMessage());
    http_response_code(500);
}
