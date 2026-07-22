<?php
require 'conexao.php';
header('Content-Type: application/json');

try {
    if (!isset($_GET['quarto_id'])) {
        http_response_code(400);
        echo json_encode(['success' => false, 'message' => 'ID do quarto não fornecido']);
        exit;
    }

    $quarto_id = (int)$_GET['quarto_id'];
    $enableDebug = isset($_GET['debug']) && ($_GET['debug'] == '1' || $_GET['debug'] === 'true');

    // 1. Carrega os itens do quarto
    $stmt = $pdo->prepare("SELECT 
                            id, quarto_id, local, item_type, subitem, 
                            data_manutencao, status, pintura, observacoes,
                            quantidade_funcionando, medidas, unidades,
                            foto1, foto2, foto3, data_registro, bloqueio
                          FROM quartos_itens 
                          WHERE quarto_id = ?");
    $stmt->execute([$quarto_id]);
    $resultados = $stmt->fetchAll(PDO::FETCH_ASSOC);

    // 2. Busca tarefas pendentes
    $stmtTarefas = $pdo->prepare("SELECT 
                                    id, data, local, tipo, observacoes,
                                    repeticao, alerta, imagem, status
                                  FROM tarefas 
                                  WHERE status = 'andamento' AND local LIKE ?");
    $stmtTarefas->execute(["%$quarto_id%"]);
    $tarefas = $stmtTarefas->fetchAll(PDO::FETCH_ASSOC);

    // 3. Busca manutenções pendentes (apenas para pendencias listagem)
    $stmtManutencoes = $pdo->prepare("SELECT 
                                        id, data, local, tipo, observacoes,
                                        problema, imagem, status
                                      FROM manutencoes 
                                      WHERE status = 'pendente' AND local LIKE ?");
    $stmtManutencoes->execute(["%$quarto_id%"]);
    $manutencoes = $stmtManutencoes->fetchAll(PDO::FETCH_ASSOC);

    // 4. Busca última troca de filtro HVAC no histórico
    $stmtFiltro = $pdo->prepare("
        SELECT DATE_FORMAT(MAX(data), '%d/%m/%Y') AS ultima_troca
        FROM inspecao_filtros
        WHERE local = ? OR local LIKE CONCAT(?, ' %') OR local LIKE CONCAT('% ', ?)
    ");
    $stmtFiltro->execute([$quarto_id, $quarto_id, $quarto_id]);
    $ultimaTrocaFiltro = $stmtFiltro->fetchColumn();

    // 5. Busca última inspeção de sensores de incêndio
    $stmtSensor = $pdo->prepare("
        SELECT DATE_FORMAT(MAX(data), '%d/%m/%Y') AS teste_sensores
        FROM inspecao_sensores
        WHERE local = ? OR local LIKE CONCAT(?, ' %') OR local LIKE CONCAT('% ', ?)
    ");
    $stmtSensor->execute([$quarto_id, $quarto_id, $quarto_id]);
    $ultimaInspecaoSensor = $stmtSensor->fetchColumn();

    // 6. Construir dados do cabeçalho (mantendo compatibilidade)
    $ultima_inspecao = null;
    $reforma = null;
    $bloqueio_status = null;
    $bloqueio_data = null;
    $bloqueio_motivo = null;
    $condicoes_gerais = null;
    $teste_sensor = null;
    

    foreach ($resultados as $item) {
        if ($item['item_type'] === 'inspecao') {
            $ultima_inspecao = $item['data_manutencao'];
            $condicoes_gerais = $item['observacoes'];
        }
        if ($item['item_type'] === 'reforma') {
            $reforma = $item['data_manutencao'];
        }
        if ($item['item_type'] === 'bloqueio') {
            $bloqueio_status = $item['bloqueio']; // 'Sim' ou 'Não'
            $bloqueio_data = $item['data_manutencao'];
            $bloqueio_motivo = $item['observacoes'];
        }
        if ($item['item_type'] === 'incendio' && $item['subitem'] === 'sensor') {
            $teste_sensor = $item['data_manutencao'];
        }
    }

    $cabecalho = [
        'ultima_inspecao' => $ultima_inspecao ? date('d/m/Y', strtotime($ultima_inspecao)) : 'N/A',
        'reforma' => $reforma ? date('d/m/Y', strtotime($reforma)) : 'Não',
        'bloqueio' => $bloqueio_status ?: 'Não',
        'data_bloqueio' => $bloqueio_data,
        'motivo_bloqueio' => $bloqueio_motivo,
        'condicoes_gerais' => $condicoes_gerais ?: 'N/A',
        'pendencias' => (count($tarefas) + count($manutencoes)) > 0 ? 'Sim' : 'Nenhuma',
        'troca_filtro' => $ultimaTrocaFiltro ?: 'N/A',
        'teste_sensor' => $ultimaInspecaoSensor ?: 'N/A'
    ];

    // ======================
    // INÍCIO: integrar MANUTENÇÕES (finalizadas + pendentes para marcar Ruim)
    // ======================

    // Helpers com prefixo gm_ para evitar colisões
    function gm_norm_str($s) {
        $s = trim((string)$s);
        // remove símbolos iniciais (emoji etc.)
        $s = preg_replace('/^[\p{So}\p{Sk}\p{Sm}\p{P}\s]+/u', '', $s);
        $s = mb_strtolower($s, 'UTF-8');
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

        $chavesNovo = [
            'pilhastrocadas','trocadoporoutronovo','trocado','substituido','substituida','substituidos','substituidas',
            'novo','novos','novas','troca'
        ];
        foreach ($chavesNovo as $k) {
            if (strpos($t, $k) !== false) return 'Novo';
        }

        $chavesBom = [
            'allset','manutencaofeita','pinturafeita','limpezafeita','vedacaorefeita','movelreparado',
            'sincroniafeita','configuracaofeita','desentupido','desentupida','reparo','reparado',
            'ajuste','ajustada','ajustado','limpeza','pintura','conserto','arrumado'
        ];
        foreach ($chavesBom as $k) {
            if (strpos($t, $k) !== false) return 'Bom';
        }

        return null;
    }

    // Indexa itens do quarto por chave composta: ambiente|item_type|subitem (normalizados)
    $indexItens = []; // chave => array de índices
    foreach ($resultados as $i => $it) {
        $amb = gm_norm_str($it['local'] ?? '');
        $item = gm_norm_str($it['item_type'] ?? '');
        $sub = gm_norm_str($it['subitem'] ?? '');
        $key = "{$amb}|{$item}|{$sub}";
        if (!isset($indexItens[$key])) $indexItens[$key] = [];
        $indexItens[$key][] = $i;
    }

    // 1) Busca manutenções finalizadas relacionadas ao quarto (match por local/like)
    $stmtManutFinal = $pdo->prepare("
        SELECT id, data, local, problema, tipo, observacoes
        FROM manutencoes
        WHERE status = 'finalizada'
          AND (local = ? OR local LIKE CONCAT(?, ' %') OR local LIKE CONCAT('% ', ?) OR local LIKE ?)
        ORDER BY data DESC
    ");
    $qLike = "%{$quarto_id}%";
    $stmtManutFinal->execute([$quarto_id, $quarto_id, $quarto_id, $qLike]);
    $manutFinal = $stmtManutFinal->fetchAll(PDO::FETCH_ASSOC);

    // Aplica manutenções finalizadas ao array $resultados
    $debug_merge_final = [];
    $final_applied_ts = []; // idx => timestamp da finalizada aplicada

    foreach ($manutFinal as $m) {
        $parsed = gm_parse_problema($m['problema']);
        $norm_item = gm_norm_str($parsed['categoria']);
        $norm_sub  = gm_norm_str($parsed['subitem']);

        // procura matches exatos por item+sub (qualquer ambiente)
        $candidates = [];
        foreach ($indexItens as $k => $arrIdx) {
            if (strpos($k, "|{$norm_item}|{$norm_sub}") !== false) {
                foreach ($arrIdx as $i) $candidates[] = $i;
            }
        }

        // se não encontrou, tenta só por subitem (mais permissivo)
        if (empty($candidates) && $norm_sub !== '') {
            foreach ($indexItens as $k => $arrIdx) {
                if (strpos($k, "|{$norm_sub}") !== false) {
                    foreach ($arrIdx as $i) $candidates[] = $i;
                }
            }
        }

        // Tentar afinar por ambiente: se manutenção local contém o quarto_id -> preferir ambiente 'quarto'
        if (!empty($candidates) && count($candidates) > 1) {
            $preferAmb = null;
            if (strpos((string)$m['local'], (string)$quarto_id) !== false) $preferAmb = gm_norm_str('quarto');
            if ($preferAmb) {
                $filtered = [];
                foreach ($indexItens as $k => $arrIdx) {
                    if (strpos($k, "{$preferAmb}|{$norm_item}|{$norm_sub}") === 0) {
                        foreach ($arrIdx as $i) $filtered[] = $i;
                    }
                }
                if (!empty($filtered)) $candidates = $filtered;
            }
        }

        $debug_entry = [
            'manut_id' => $m['id'],
            'problema_raw' => $m['problema'],
            'parsed' => $parsed,
            'tipo_raw' => $m['tipo'],
            'tipo_map' => gm_map_status_by_tipo($m['tipo']),
            'candidates_found' => count($candidates),
            'aplicados' => []
        ];

        if (empty($candidates)) {
            $debug_entry['reason'] = 'nao_encontrado';
            $debug_merge_final[] = $debug_entry;
            continue;
        }

        // aplicar a manutenção nos candidatos (normalmente 1)
        /*$tsManut = strtotime($m['data'] ?? '');
        foreach ($candidates as $idx) {
            $oldData = $resultados[$idx]['data_manutencao'] ?? null;
            $tsOld = $oldData ? strtotime($oldData) : null;

            $shouldUpdate = (!$tsOld) || ($tsManut && $tsManut > $tsOld);

            if ($shouldUpdate) {
                if ($tsManut) {
                    $resultados[$idx]['data_manutencao'] = date('Y-m-d', $tsManut);
                }
                if (!empty($m['observacoes'])) {
                    $resultados[$idx]['observacoes'] = $m['observacoes'];
                }
                $statusMap = gm_map_status_by_tipo($m['tipo']);
                if ($statusMap) {
                    $resultados[$idx]['status'] = $statusMap;
                }

                // marca que uma finalizada foi aplicada aqui (timestamp)
                $final_applied_ts[$idx] = $tsManut ?: null;

                $debug_entry['aplicados'][] = [
                    'idx' => $idx,
                    'item' => $resultados[$idx]['item_type'] . '|' . $resultados[$idx]['subitem'],
                    'old_date' => $oldData,
                    'new_date' => $resultados[$idx]['data_manutencao'],
                    'new_status' => $resultados[$idx]['status'] ?? null
                ];
            } else {
                $debug_entry['aplicados'][] = [
                    'idx' => $idx,
                    'item' => $resultados[$idx]['item_type'] . '|' . $resultados[$idx]['subitem'],
                    'reason' => 'data_mais_antiga'
                ];
            }
        }*/
                // aplicar a manutenção nos candidatos (normalmente 1)
        $tsManut = strtotime($m['data'] ?? '');
        foreach ($candidates as $idx) {
            $oldData = $resultados[$idx]['data_manutencao'] ?? null;
            $tsOld = $oldData ? strtotime($oldData) : null;

            // só atualiza se não houver data ou se a nova for mais recente
            if (!$tsOld || ($tsManut && $tsManut >= $tsOld)) {
                if ($tsManut) {
                    // sempre atualiza a data mais recente
                    $resultados[$idx]['data_manutencao'] = date('Y-m-d', $tsManut);
                }
                if (!empty($m['observacoes'])) {
                    $resultados[$idx]['observacoes'] = $m['observacoes'];
                }
                // sempre substitui o status pela manutenção mais recente
                $statusMap = gm_map_status_by_tipo($m['tipo']);
                if ($statusMap) {
                    $resultados[$idx]['status'] = $statusMap;
                }

                $debug_entry['aplicados'][] = [
                    'idx' => $idx,
                    'item' => $resultados[$idx]['item_type'] . '|' . $resultados[$idx]['subitem'],
                    'old_date' => $oldData,
                    'new_date' => $resultados[$idx]['data_manutencao'],
                    'new_status' => $resultados[$idx]['status'] ?? null
                ];
            } else {
                $debug_entry['aplicados'][] = [
                    'idx' => $idx,
                    'item' => $resultados[$idx]['item_type'] . '|' . $resultados[$idx]['subitem'],
                    'reason' => 'data_mais_antiga'
                ];
            }
        }

        $debug_merge_final[] = $debug_entry;
    }

    // 2) Agora lidar com PENDENTES: marcar como "Ruim" quando apropriado (não alteram data)
    $stmtManutPend = $pdo->prepare("
        SELECT id, data, local, problema, tipo, observacoes
        FROM manutencoes
        WHERE status = 'pendente'
          AND (local = ? OR local LIKE CONCAT(?, ' %') OR local LIKE CONCAT('% ', ?) OR local LIKE ?)
        ORDER BY data DESC
    ");
    $stmtManutPend->execute([$quarto_id, $quarto_id, $quarto_id, $qLike]);
    $manutPend = $stmtManutPend->fetchAll(PDO::FETCH_ASSOC);

    $debug_merge_pend = [];
    foreach ($manutPend as $m) {
        $parsed = gm_parse_problema($m['problema']);
        $norm_item = gm_norm_str($parsed['categoria']);
        $norm_sub  = gm_norm_str($parsed['subitem']);

        // encontra candidatos como antes
        $candidates = [];
        foreach ($indexItens as $k => $arrIdx) {
            if (strpos($k, "|{$norm_item}|{$norm_sub}") !== false) {
                foreach ($arrIdx as $i) $candidates[] = $i;
            }
        }
        if (empty($candidates) && $norm_sub !== '') {
            foreach ($indexItens as $k => $arrIdx) {
                if (strpos($k, "|{$norm_sub}") !== false) {
                    foreach ($arrIdx as $i) $candidates[] = $i;
                }
            }
        }

        $debug_entry = [
            'manut_id' => $m['id'],
            'problema_raw' => $m['problema'],
            'parsed' => $parsed,
            'candidates_found' => count($candidates),
            'aplicados' => []
        ];

        if (empty($candidates)) {
            $debug_entry['reason'] = 'nao_encontrado';
            $debug_merge_pend[] = $debug_entry;
            continue;
        }

        $tsPend = strtotime($m['data'] ?? '');
        foreach ($candidates as $idx) {
            // se houver finalizada aplicada com data >= pendente -> não marcar Ruim
            $final_ts = $final_applied_ts[$idx] ?? null;
            if ($final_ts && $final_ts >= $tsPend) {
                $debug_entry['aplicados'][] = [
                    'idx' => $idx,
                    'item' => $resultados[$idx]['item_type'].'|'.$resultados[$idx]['subitem'],
                    'reason' => 'finalizada_mais_recente_existente'
                ];
                continue;
            }

            // marcar como Ruim (não muda data)
            $old_status = $resultados[$idx]['status'] ?? null;
            $resultados[$idx]['status'] = 'Ruim';

            // opcional: se observações pendentes existir, atualiza
            if (!empty($m['observacoes'])) {
                $resultados[$idx]['observacoes'] = $m['observacoes'];
            }

            $debug_entry['aplicados'][] = [
                'idx' => $idx,
                'item' => $resultados[$idx]['item_type'].'|'.$resultados[$idx]['subitem'],
                'old_status' => $old_status,
                'new_status' => $resultados[$idx]['status']
            ];
        }

        $debug_merge_pend[] = $debug_entry;
    }

    // Prepara debugInfo (apenas estrutura; só será anexado ao JSON quando debug=1)
    $debugInfo = [
        'manut_finalizadas_encontradas_count' => count($manutFinal),
        'manut_finalizadas_sample' => array_slice($manutFinal, 0, 10),
        'manut_pendentes_count' => count($manutPend),
        'manut_pendentes_sample' => array_slice($manutPend, 0, 10),
        'index_itens' => $indexItens,
        'merge_finalizadas' => $debug_merge_final,
        'merge_pendentes' => $debug_merge_pend
    ];

    // ======================
    // FIM: integrar MANUTENÇÕES
    // ======================

    // Monta resposta
    $response = [
        'success' => true,
        'dados' => $resultados,
        'cabecalho' => $cabecalho,
        'pendencias_tarefas' => $tarefas,
        'pendencias_manutencoes' => $manutencoes
    ];

    if ($enableDebug) {
        // acrescenta debug detalhado apenas quando solicitado
        //$response['debug'] = $debugInfo;
    }

    echo json_encode($response, JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT);

} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'message' => 'Erro no banco de dados',
        'error_details' => $e->getMessage()
    ]);
}
