<?php
/*require 'conexao.php';
header('Content-Type: application/json; charset=utf-8');

try {
    $stmt = $pdo->query("
        SELECT quarto_id, local, item_type, subitem, status
        FROM quartos_itens	
        ORDER BY quarto_id, local, item_type, subitem
    ");
    $dados = $stmt->fetchAll(PDO::FETCH_ASSOC);

    echo json_encode(['success' => true, 'dados' => $dados], JSON_UNESCAPED_UNICODE);
} catch (PDOException $e) {
    echo json_encode(['success' => false, 'message' => $e->getMessage()]);
}*/

require 'conexao.php';
 $mapaLocaisNaoQuartos = require __DIR__ . '/mapa_locais_status.php';
header('Content-Type: application/json; charset=utf-8');

try {
    // DEBUG toggle ?debug=1
    $enableDebug = isset($_GET['debug']) && ($_GET['debug'] === '1' || $_GET['debug'] === 'true');

    // ---------- helpers (mesma lógica do carregar_quarto.php) ----------
    function gm_norm_str($s) {
        $s = trim((string)$s);
        // remove símbolos iniciais (emoji etc.)
        $s = preg_replace('/^[\p{So}\p{Sk}\p{Sm}\p{P}\s]+/u', '', $s);
        $s = function_exists('mb_strtolower') ? mb_strtolower($s, 'UTF-8') : strtolower($s);
        $t = @iconv('UTF-8', 'ASCII//TRANSLIT//IGNORE', $s);
        if ($t !== false) $s = $t;
        return preg_replace('/[^a-z0-9]+/', '', $s);
    }

    function gm_parse_problema($texto) {
        $raw = (string)$texto;
        if (strpos($raw, '>') !== false) {
            $parts = array_map('trim', explode('>', $raw));
        } elseif (strpos($raw, '-') !== false) {
            $parts = array_map('trim', explode('-', $raw));
        } else {
            $parts = [trim($raw)];
        }
        return [
            'categoria' => $parts[0] ?? '',
            'subitem'   => $parts[1] ?? '',
            'descricao' => isset($parts[2]) ? implode(' - ', array_slice($parts, 2)) : ($parts[1] ?? ''),
            'raw'       => $raw
        ];
    }

    function gm_map_status_by_tipo($tipo) {
        $t = gm_norm_str($tipo);

        if (
            (strpos($t, 'trocado') !== false && strpos($t, 'novo') !== false) ||
            (strpos($t, 'pilhas') !== false && strpos($t, 'trocadas') !== false) ||
            strpos($t, 'substituidoporoutro') !== false
        ) return 'novo';
        return 'bom';
    }

    // verifica se texto "local" da manutenção refere-se ao quarto (mesma ideia do carregar_quarto)
    function manut_relates_to_quarto($manut_local, $quarto_id) {
        $manut_local = (string)($manut_local ?? '');
        $qid = (string)$quarto_id;
        if ($manut_local === $qid) return true;
        // começa com "QID " (ex: "307 ...")
        if (strpos($manut_local, $qid . ' ') === 0) return true;
        // termina com " QID" ou contém " QID "
        if (strpos($manut_local, ' ' . $qid) !== false) return true;
        // último fallback: palavra inteira (usa regex com boundaries)
        if (preg_match('/\b' . preg_quote($qid, '/') . '\b/u', $manut_local)) return true;
        return false;
    }

    // ---------- 1) carrega todos os itens de todos os quartos ----------
    $stmt = $pdo->query("
        SELECT id, quarto_id, local, item_type, subitem, status, data_manutencao, data_registro, observacoes
        FROM quartos_itens
        ORDER BY quarto_id, local, item_type, subitem
    ");
    $resultados = $stmt->fetchAll(PDO::FETCH_ASSOC);

    // Agrupa índices por quarto_id para aplicar a mesma lógica do carregar_quarto
    $quartos = []; // quarto_id => ['indices'=>[], 'index'=>[]]
    foreach ($resultados as $i => $it) {
        $qid = $it['quarto_id'];
        if (!isset($quartos[$qid])) {
            $quartos[$qid] = ['indices' => [], 'index' => []];
        }
        $quartos[$qid]['indices'][] = $i;
    }

    // Para cada quarto constrói o índice (ambiente|item_type|subitem)
    foreach ($quartos as $qid => &$meta) {
        foreach ($meta['indices'] as $idx) {
            $it = $resultados[$idx];
            $amb = gm_norm_str($it['local'] ?? '');
            $item = gm_norm_str($it['item_type'] ?? '');
            $sub = gm_norm_str($it['subitem'] ?? '');
            $key = "{$amb}|{$item}|{$sub}";
            if (!isset($meta['index'][$key])) $meta['index'][$key] = [];
            $meta['index'][$key][] = $idx;
        }
    }
    unset($meta);

    // ---------- 2) buscar manutenções finalizadas e pendentes (todas) ----------
    // Pegamos todas, mas vamos FILTRAR por quarto antes de tentar aplicar (importante)
    $stmtManutFinal = $pdo->query("
        SELECT id, data, local, problema, tipo, observacoes
        FROM manutencoes
        WHERE status = 'finalizada'
        ORDER BY data DESC, id DESC
    ");
    $manutFinal = $stmtManutFinal->fetchAll(PDO::FETCH_ASSOC);

    $stmtManutPend = $pdo->query("
        SELECT id, data, local, problema, tipo, observacoes
        FROM manutencoes
        WHERE status = 'pendente'
        ORDER BY data DESC
    ");
    $manutPend = $stmtManutPend->fetchAll(PDO::FETCH_ASSOC);

    // ---------- 3) aplicar finalizadas E pendentes por quarto (APLICA SÓ MANUTENÇÕES RELACIONADAS AO QUARTO) ----------
    $debug_merge_final = [];
    $debug_merge_pend = [];

    foreach ($quartos as $qid => $meta) {
        $index = $meta['index'];
        $final_status_applied = []; // idx => manutenção finalizada mais recente aplicada

        // 3.1 finalizadas (somente as que mencionam o quarto)
        foreach ($manutFinal as $m) {
            if (!manut_relates_to_quarto($m['local'], $qid)) continue;

            $parsed = gm_parse_problema($m['problema']);
            $norm_item = gm_norm_str($parsed['categoria']);
            $norm_sub  = gm_norm_str($parsed['subitem']);

            // evita matches por strings vazias
            if ($norm_item === '' && $norm_sub === '') {
                $debug_merge_final[] = ['quarto' => $qid, 'manut_id' => $m['id'], 'reason' => 'problema_vazio'];
                continue;
            }

            $candidates = [];

            // busca por item+sub
            if ($norm_item !== '' && $norm_sub !== '') {
                foreach ($index as $k => $arrIdx) {
                    if (strpos($k, "|{$norm_item}|{$norm_sub}") !== false) {
                        foreach ($arrIdx as $i) $candidates[] = $i;
                    }
                }
            }

            // fallback por subitem (mais permissivo)
            if (empty($candidates) && $norm_sub !== '') {
                foreach ($index as $k => $arrIdx) {
                    if (strpos($k, "|{$norm_sub}") !== false) {
                        foreach ($arrIdx as $i) $candidates[] = $i;
                    }
                }
            }

            // fallback por categoria
            if (empty($candidates) && $norm_item !== '') {
                foreach ($index as $k => $arrIdx) {
                    if (strpos($k, "|{$norm_item}|") !== false || strpos($k, "{$norm_item}|") === 0) {
                        foreach ($arrIdx as $i) $candidates[] = $i;
                    }
                }
            }

            if (empty($candidates)) {
                $debug_merge_final[] = ['quarto' => $qid, 'manut_id' => $m['id'], 'reason' => 'nao_encontrado', 'problema' => $m['problema']];
                continue;
            }

            $tsManut = strtotime($m['data'] ?? '');
            foreach ($candidates as $idx) {
                $oldData = $resultados[$idx]['data_manutencao'] ?? null;
                if (isset($final_status_applied[$idx])) {
                    $debug_merge_final[] = [
                        'quarto' => $qid,
                        'manut_id' => $m['id'],
                        'aplicado_idx' => $idx,
                        'reason' => 'finalizada_mais_recente_já_aplicada'
                    ];
                    continue;
                }

                $final_status_applied[$idx] = true;
                $tsUltimaEdicao = max(
                    strtotime($resultados[$idx]['data_manutencao'] ?? '') ?: 0,
                    strtotime($resultados[$idx]['data_registro'] ?? '') ?: 0
                );
                if ($tsManut && $tsUltimaEdicao && $tsManut <= $tsUltimaEdicao) {
                    $debug_merge_final[] = [
                        'quarto' => $qid,
                        'manut_id' => $m['id'],
                        'aplicado_idx' => $idx,
                        'reason' => 'edição_do_item_mais_recente_que_a_manutenção'
                    ];
                    continue;
                }
                if ($tsManut) $resultados[$idx]['data_manutencao'] = date('Y-m-d', $tsManut);
                if (!empty($m['observacoes'])) $resultados[$idx]['observacoes'] = $m['observacoes'];
                $resultados[$idx]['status'] = gm_map_status_by_tipo($m['tipo']);

                $debug_merge_final[] = [
                    'quarto' => $qid,
                    'manut_id' => $m['id'],
                    'aplicado_idx' => $idx,
                    'new_status' => $resultados[$idx]['status']
                ];
            }
        }

        // 3.2 Enquanto houver manutenção pendente, o subitem fica Ruim.
        foreach ($manutPend as $m) {
            if (!manut_relates_to_quarto($m['local'], $qid)) continue;

            $parsed = gm_parse_problema($m['problema']);
            $norm_item = gm_norm_str($parsed['categoria']);
            $norm_sub  = gm_norm_str($parsed['subitem']);

            if ($norm_item === '' && $norm_sub === '') {
                $debug_merge_pend[] = ['quarto' => $qid, 'manut_id' => $m['id'], 'reason' => 'problema_vazio'];
                continue;
            }

            $candidates = [];
            if ($norm_item !== '' && $norm_sub !== '') {
                foreach ($index as $k => $arrIdx) {
                    if (strpos($k, "|{$norm_item}|{$norm_sub}") !== false) {
                        foreach ($arrIdx as $i) $candidates[] = $i;
                    }
                }
            }
            if (empty($candidates) && $norm_sub !== '') {
                foreach ($index as $k => $arrIdx) {
                    if (strpos($k, "|{$norm_sub}") !== false) {
                        foreach ($arrIdx as $i) $candidates[] = $i;
                    }
                }
            }
            if (empty($candidates) && $norm_item !== '') {
                foreach ($index as $k => $arrIdx) {
                    if (strpos($k, "|{$norm_item}|") !== false || strpos($k, "{$norm_item}|") === 0) {
                        foreach ($arrIdx as $i) $candidates[] = $i;
                    }
                }
            }

            if (empty($candidates)) {
                $debug_merge_pend[] = ['quarto' => $qid, 'manut_id' => $m['id'], 'reason' => 'nao_encontrado', 'problema' => $m['problema']];
                continue;
            }

            foreach ($candidates as $idx) {
                $old_status = $resultados[$idx]['status'] ?? null;
                $resultados[$idx]['status'] = 'ruim';
                if (!empty($m['observacoes'])) $resultados[$idx]['observacoes'] = $m['observacoes'];

                $debug_merge_pend[] = ['quarto' => $qid, 'manut_id' => $m['id'], 'idx' => $idx, 'old_status' => $old_status, 'new_status' => 'ruim'];
            }
        }
    }

    // ---------- 4) resposta (formato que seu JS espera) ----------
    $out = [];
    foreach ($resultados as $r) {
        $out[] = [
            'quarto_id' => $r['quarto_id'],
            'local' => $r['local'],
            'item_type' => $r['item_type'],
            'subitem' => $r['subitem'],
            'data_manutencao' => $r['data_manutencao'] ?? null,
            'status' => $r['status'] ?? ''
        ];
    }

    // Os locais gerais aparecem na mesma listagem de Status dos quartos.
    // Os IDs seguem andar + posição (01, 02, 11...), sem criar outra estrutura.
    $out = array_values(array_filter($out, static fn($linha) => !isset($mapaLocaisNaoQuartos[(int)$linha['quarto_id']])));
    $manutencoesLocais = $pdo->query("SELECT local, MAX(data) AS ultima_data FROM manutencoes WHERE status = 'finalizada' GROUP BY local")->fetchAll(PDO::FETCH_ASSOC);
    $datasManutencaoLocal = [];
    foreach ($manutencoesLocais as $manutencaoLocal) $datasManutencaoLocal[gm_norm_str($manutencaoLocal['local'] ?? '')] = $manutencaoLocal['ultima_data'] ?? null;
    foreach ($mapaLocaisNaoQuartos as $codigo => $localGeral) {
        $statusGeral = [];
        foreach ($resultados as $registroGeral) {
            if ((int)$registroGeral['quarto_id'] !== (int)$codigo || ($registroGeral['local'] ?? '') !== $localGeral['slug']) continue;
            if (($registroGeral['subitem'] ?? '') === 'estado' && in_array(strtolower((string)$registroGeral['status']), ['bom', 'ruim'], true)) $statusGeral[] = strtolower((string)$registroGeral['status']);
        }
        $dataMaisRecente = $datasManutencaoLocal[gm_norm_str($localGeral['slug'])]
            ?? $datasManutencaoLocal[gm_norm_str($localGeral['nome'])]
            ?? null;
        foreach ($localGeral['aliases'] ?? [] as $aliasLocal) {
            if (!empty($datasManutencaoLocal[gm_norm_str($aliasLocal)])
                && (!$dataMaisRecente || strtotime($datasManutencaoLocal[gm_norm_str($aliasLocal)]) > strtotime($dataMaisRecente))) {
                $dataMaisRecente = $datasManutencaoLocal[gm_norm_str($aliasLocal)];
            }
        }
        $quantidadeRuim = count(array_filter($statusGeral, static fn($status) => $status === 'ruim'));
        $quantidadeBom = count(array_filter($statusGeral, static fn($status) => $status === 'bom'));
        $statusResumo = !$statusGeral ? 'n/a' : ($quantidadeRuim > $quantidadeBom ? 'ruim' : 'bom');
        $out[] = [
            'quarto_id' => $codigo,
            'local' => $localGeral['slug'],
            'local_nome' => $localGeral['nome'],
            'item_type' => 'ambiente',
            'subitem' => 'geral',
            'data_manutencao' => $dataMaisRecente,
            'status' => $statusResumo
        ];
    }

    $response = ['success' => true, 'dados' => $out];

    if ($enableDebug) {
        $response['debug'] = [
            'count_items' => count($resultados),
            'count_manut_final' => count($manutFinal),
            'count_manut_pend' => count($manutPend),
            'merge_final_sample' => array_slice($debug_merge_final, 0, 30),
            'merge_pend_sample' => array_slice($debug_merge_pend, 0, 30)
        ];
    }

    echo json_encode($response, JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT);

} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => $e->getMessage()]);
}
