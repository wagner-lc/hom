<?php
require 'conexao.php';
require_once __DIR__ . '/garantir_usuario_quartos.php';
header('Content-Type: application/json');
header('Cache-Control: no-store, no-cache, must-revalidate, max-age=0');
header('Pragma: no-cache');

try {
    garantirColunaUsuarioQuartos($pdo);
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
                            quantidade_funcionando, medidas, unidades, marca, modelo, tamanho,
                            foto1, foto2, foto3, data_registro, usuario_nome, bloqueio,
                            DATE_FORMAT(data_registro, '%d/%m/%Y') AS ultima_atualizacao_data
                          FROM quartos_itens 
                          WHERE quarto_id = ?");
    $stmt->execute([$quarto_id]);
    $resultados = $stmt->fetchAll(PDO::FETCH_ASSOC);

    // Locais gerais usam o mesmo quarto_id numérico e a mesma tabela de itens.
    // Inspeção, filtros e sensores permanecem exclusivos dos quartos.
    $mapaLocaisNaoQuartos = require __DIR__ . '/mapa_locais_status.php';
    if (isset($mapaLocaisNaoQuartos[$quarto_id])) {
        $localGeral = $mapaLocaisNaoQuartos[$quarto_id];
        $catalogoGeral = [
            'porta' => 'Porta', 'paredes' => 'Paredes', 'luzes' => 'Luzes', 'piso' => 'Piso', 'teto' => 'Teto',
            'tomadas' => 'Tomadas', 'sanita' => 'Sanita', 'lavatorio' => 'Lavatório', 'pia' => 'Pia', 'ac' => 'AC'
        ];
        $tiposGerais = array_merge(['porta', 'paredes', 'luzes', 'piso', 'teto', 'tomadas'], $localGeral['extras'] ?? []);
        $itensGerais = [];
        foreach (array_unique($tiposGerais) as $tipoGeral) {
            $nomeGeral = $catalogoGeral[$tipoGeral];
            $registro = null;
            foreach ($resultados as $resultado) {
                if (($resultado['local'] ?? '') === $localGeral['slug']
                    && ($resultado['item_type'] ?? '') === $tipoGeral
                    && ($resultado['subitem'] ?? '') === 'estado') {
                    $registro = $resultado;
                    break;
                }
            }
            $itensGerais[] = $registro ?: [
                'id' => null, 'quarto_id' => $quarto_id, 'local' => $localGeral['slug'],
                'item_type' => $tipoGeral, 'subitem' => 'estado', 'status' => 'n/a',
                'pintura' => null, 'observacoes' => '', 'unidades' => null,
                'foto1' => null, 'foto2' => null, 'foto3' => null,
                'data_registro' => null, 'usuario_nome' => null, '_virtual' => true
            ];
        }

        $valoresLocalManutencao = array_values(array_unique(array_merge([$localGeral['slug'], $localGeral['nome']], $localGeral['aliases'] ?? [])));
        $condicoesLocalManutencao = [];
        $parametrosLocalManutencao = [];
        foreach ($valoresLocalManutencao as $valorLocalManutencao) {
            $condicoesLocalManutencao[] = '(local = ? OR local LIKE ?)';
            $parametrosLocalManutencao[] = $valorLocalManutencao;
            $parametrosLocalManutencao[] = $valorLocalManutencao . ' %';
        }
        $whereLocalManutencao = implode(' OR ', $condicoesLocalManutencao);
        $stmtManutencaoGeral = $pdo->prepare("SELECT DATE_FORMAT(data, '%d/%m/%Y') AS data, usuario_nome, problema FROM manutencoes WHERE status = 'finalizada' AND ({$whereLocalManutencao}) ORDER BY data DESC, id DESC LIMIT 1");
        $stmtManutencaoGeral->execute($parametrosLocalManutencao);
        $manutencaoGeral = $stmtManutencaoGeral->fetch(PDO::FETCH_ASSOC) ?: [];
        $stmtPendenciasGeral = $pdo->prepare("SELECT COUNT(*) FROM manutencoes WHERE status = 'pendente' AND ({$whereLocalManutencao})");
        $stmtPendenciasGeral->execute($parametrosLocalManutencao);
        $quantidadePendenciasGeral = (int)$stmtPendenciasGeral->fetchColumn();
        $ultimaAtualizacao = null;
        foreach ($itensGerais as $itemGeral) {
            if (!empty($itemGeral['data_registro']) && (!$ultimaAtualizacao || strtotime($itemGeral['data_registro']) > strtotime($ultimaAtualizacao['data_registro']))) $ultimaAtualizacao = $itemGeral;
        }
        $fotoCapa = null;
        foreach ($itensGerais as $itemGeral) {
            $fotos = [];
            foreach (['foto1', 'foto2', 'foto3'] as $campoFoto) if (!empty($itemGeral[$campoFoto])) $fotos[] = ['imagem' => $itemGeral[$campoFoto], 'campoFoto' => $campoFoto, 'id' => $itemGeral['id']];
            if ($fotos) { $fotoCapa = ['id' => $itemGeral['id'], 'fotos' => $fotos]; break; }
        }
        if (!$fotoCapa) {
            $registrosComId = array_values(array_filter($itensGerais, static fn($item) => !empty($item['id'])));
            $registroFoto = $registrosComId[0] ?? null;
            $fotoCapa = $registroFoto ? ['id' => $registroFoto['id'], 'campoVazio' => 'foto1', 'fotos' => []] : null;
        }
        $cabecalhoGeral = [
            'ultima_inspecao' => 'N/A', 'usuario_ultima_inspecao' => 'N/A',
            'ultima_manutencao' => $manutencaoGeral['data'] ?? 'N/A',
            'usuario_ultima_manutencao' => $manutencaoGeral['usuario_nome'] ?? 'N/A',
            'item_ultima_manutencao' => null, 'reforma' => 'N/A', 'bloqueio' => 'Não',
            'condicoes_gerais' => 'N/A', 'pendencias' => $quantidadePendenciasGeral ? $quantidadePendenciasGeral . ' manutenção(ões) pendente(s)' : 'Nenhuma',
            'troca_filtro' => 'N/A', 'teste_sensor' => 'N/A',
            'foto_capa_registro' => $fotoCapa,
            'itens_atualizacao' => $ultimaAtualizacao ? [[
                'timestamp' => strtotime($ultimaAtualizacao['data_registro']),
                'data' => date('d/m/Y', strtotime($ultimaAtualizacao['data_registro'])),
                'usuario' => $ultimaAtualizacao['usuario_nome'] ?? 'N/A'
            ]] : []
        ];
        echo json_encode(['success' => true, 'dados' => $itensGerais, 'cabecalho' => $cabecalhoGeral, 'pendencias_tarefas' => [], 'pendencias_manutencoes' => []], JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT);
        exit;
    }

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

    // Última inspeção e usuário vêm do histórico da página Inspeções.
    $stmtUltimaInspecao = $pdo->prepare("
        SELECT DATE_FORMAT(data_inspecao, '%d/%m/%Y') AS data, usuario_nome
        FROM inspecoes
        WHERE quarto_id = ?
        ORDER BY data_inspecao DESC, id DESC
        LIMIT 1
    ");
    $stmtUltimaInspecao->execute([$quarto_id]);
    $ultimaInspecaoQuarto = $stmtUltimaInspecao->fetch(PDO::FETCH_ASSOC) ?: [];

    // Última manutenção considera somente registros finalizados.
    $quartoLike = "%{$quarto_id}%";
    $stmtUltimaManutencao = $pdo->prepare("
        SELECT DATE_FORMAT(data, '%d/%m/%Y') AS data, usuario_nome, problema
        FROM manutencoes
        WHERE status = 'finalizada'
          AND (local = ? OR local LIKE CONCAT(?, ' %') OR local LIKE CONCAT('% ', ?) OR local LIKE ?)
        ORDER BY manutencoes.data DESC, manutencoes.id DESC
        LIMIT 1
    ");
    $stmtUltimaManutencao->execute([$quarto_id, $quarto_id, $quarto_id, $quartoLike]);
    $ultimaManutencaoQuarto = $stmtUltimaManutencao->fetch(PDO::FETCH_ASSOC) ?: [];

    $itemUltimaManutencao = null;
    if (!empty($ultimaManutencaoQuarto['problema'])) {
        $separadorProblema = strpos($ultimaManutencaoQuarto['problema'], '>') !== false ? '>' : '-';
        $partesProblema = array_map('trim', explode($separadorProblema, $ultimaManutencaoQuarto['problema']));
        $grupoProblema = $partesProblema[0] ?? '';
        $tipoProblema = trim(explode('-', $grupoProblema)[0] ?? '');
        $areaProblema = stripos($grupoProblema, 'banho') !== false ? 'casa_banho' : 'quarto';
        $subitemProblema = $separadorProblema === '>' ? ($partesProblema[1] ?? '') : ($partesProblema[1] ?? '');
        if ($tipoProblema !== '') {
            $tipoAscii = iconv('UTF-8', 'ASCII//TRANSLIT//IGNORE', $tipoProblema);
            $subitemAscii = iconv('UTF-8', 'ASCII//TRANSLIT//IGNORE', $subitemProblema);
            $itemUltimaManutencao = [
                'local' => $areaProblema,
                'item_type' => strtolower(preg_replace('/[^a-z0-9_]+/i', '', $tipoAscii !== false ? $tipoAscii : $tipoProblema)),
                'subitem' => strtolower(preg_replace('/[^a-z0-9_]+/i', '', $subitemAscii !== false ? $subitemAscii : $subitemProblema))
            ];
        }
    }

    foreach ($resultados as &$itemResultado) {
        $itemResultado['ultima_inspecao_data'] = $ultimaInspecaoQuarto['data'] ?? 'N/A';
        $itemResultado['ultima_inspecao_usuario'] = $ultimaInspecaoQuarto['usuario_nome'] ?? 'N/A';
        $itemResultado['ultima_atualizacao_data'] = $itemResultado['ultima_atualizacao_data'] ?: 'N/A';
        $itemResultado['ultima_atualizacao_usuario'] = $itemResultado['usuario_nome'] ?: 'N/A';
        $itemResultado['ultima_manutencao_data'] = 'N/A';
        $itemResultado['ultima_manutencao_usuario'] = 'N/A';
    }
    unset($itemResultado);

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
        'ultima_inspecao' => $ultimaInspecaoQuarto['data'] ?? 'N/A',
        'usuario_ultima_inspecao' => $ultimaInspecaoQuarto['usuario_nome'] ?? 'N/A',
        'ultima_manutencao' => $ultimaManutencaoQuarto['data'] ?? 'N/A',
        'usuario_ultima_manutencao' => $ultimaManutencaoQuarto['usuario_nome'] ?? 'N/A',
        'item_ultima_manutencao' => $itemUltimaManutencao,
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

        if (
            (strpos($t, 'trocado') !== false && strpos($t, 'novo') !== false) ||
            (strpos($t, 'pilhas') !== false && strpos($t, 'trocadas') !== false) ||
            strpos($t, 'substituidoporoutro') !== false
        ) return 'novo';
        return 'bom';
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
        SELECT id, data, local, problema, tipo, observacoes, usuario_nome
        FROM manutencoes
        WHERE status = 'finalizada'
          AND (local = ? OR local LIKE CONCAT(?, ' %') OR local LIKE CONCAT('% ', ?) OR local LIKE ?)
        ORDER BY data DESC, id DESC
    ");
    $qLike = "%{$quarto_id}%";
    $stmtManutFinal->execute([$quarto_id, $quarto_id, $quarto_id, $qLike]);
    $manutFinal = $stmtManutFinal->fetchAll(PDO::FETCH_ASSOC);

    // Aplica manutenções finalizadas ao array $resultados
    $debug_merge_final = [];
    $final_status_applied = []; // idx => manutenção finalizada mais recente aplicada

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

            // A consulta vem da mais recente para a mais antiga. Uma manutenção antiga
            // não deve desfazer uma edição de status feita depois dela no próprio card.
            if (isset($final_status_applied[$idx])) {
                $debug_entry['aplicados'][] = [
                    'idx' => $idx,
                    'item' => $resultados[$idx]['item_type'] . '|' . $resultados[$idx]['subitem'],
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
                $debug_entry['aplicados'][] = [
                    'idx' => $idx,
                    'item' => $resultados[$idx]['item_type'] . '|' . $resultados[$idx]['subitem'],
                    'reason' => 'edição_do_item_mais_recente_que_a_manutenção'
                ];
                continue;
            }
            if ($tsManut) $resultados[$idx]['data_manutencao'] = date('Y-m-d', $tsManut);
            if (!empty($m['observacoes'])) $resultados[$idx]['observacoes'] = $m['observacoes'];
            $resultados[$idx]['status'] = gm_map_status_by_tipo($m['tipo']);
            $resultados[$idx]['ultima_manutencao_data'] = $tsManut ? date('d/m/Y', $tsManut) : 'N/A';
            $resultados[$idx]['ultima_manutencao_usuario'] = $m['usuario_nome'] ?: 'N/A';
            $resultados[$idx]['ultima_atualizacao_data'] = $tsManut ? date('d/m/Y', $tsManut) : ($resultados[$idx]['ultima_atualizacao_data'] ?? 'N/A');
            $resultados[$idx]['ultima_atualizacao_usuario'] = $m['usuario_nome'] ?: ($resultados[$idx]['ultima_atualizacao_usuario'] ?? 'N/A');

            $debug_entry['aplicados'][] = [
                'idx' => $idx,
                'item' => $resultados[$idx]['item_type'] . '|' . $resultados[$idx]['subitem'],
                'old_date' => $oldData,
                'new_date' => $resultados[$idx]['data_manutencao'],
                'new_status' => $resultados[$idx]['status']
            ];
        }

        $debug_merge_final[] = $debug_entry;
    }

    // 2) Manutenção pendente deixa o subitem Ruim (não altera as datas).
    $stmtManutPend = $pdo->prepare("
        SELECT id, data, local, problema, tipo, observacoes, usuario_nome
        FROM manutencoes
        WHERE status = 'pendente'
          AND (local = ? OR local LIKE CONCAT(?, ' %') OR local LIKE CONCAT('% ', ?) OR local LIKE ?)
        ORDER BY data DESC, id DESC
    ");
    $stmtManutPend->execute([$quarto_id, $quarto_id, $quarto_id, $qLike]);
    $manutPend = $stmtManutPend->fetchAll(PDO::FETCH_ASSOC);

    $debug_merge_pend = [];
    $pendente_atualizacao_aplicada = [];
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

        foreach ($candidates as $idx) {
            // Ruim enquanto a manutenção estiver pendente.
            $old_status = $resultados[$idx]['status'] ?? null;
            $resultados[$idx]['status'] = 'ruim';
            if (!isset($pendente_atualizacao_aplicada[$idx])) {
                $pendente_atualizacao_aplicada[$idx] = true;
                $tsPendencia = strtotime($m['data'] ?? '');
                $resultados[$idx]['ultima_atualizacao_data'] = $tsPendencia ? date('d/m/Y', $tsPendencia) : ($resultados[$idx]['ultima_atualizacao_data'] ?? 'N/A');
                $resultados[$idx]['ultima_atualizacao_usuario'] = $m['usuario_nome'] ?: ($resultados[$idx]['ultima_atualizacao_usuario'] ?? 'N/A');
            }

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

    // Itens incorporados ao catálogo recentemente: disponibiliza a linha no
    // card mesmo para quartos que ainda não tenham um registo persistido.
    $itensComplementares = [
        ['local' => 'quarto', 'item_type' => 'moveis', 'subitem' => 'cabides'],
        ['local' => 'quarto', 'item_type' => 'piso', 'subitem' => 'carpete'],
        ['local' => 'casa_banho', 'item_type' => 'piso', 'subitem' => 'rejunte'],
        ['local' => 'casa_banho', 'item_type' => 'porta', 'subitem' => 'dobradicas']
    ];
    foreach ($itensComplementares as $complementar) {
        $jaExiste = false;
        foreach ($resultados as $resultado) {
            if (strcasecmp((string)($resultado['local'] ?? ''), $complementar['local']) === 0
                && strcasecmp((string)($resultado['item_type'] ?? ''), $complementar['item_type']) === 0
                && strcasecmp((string)($resultado['subitem'] ?? ''), $complementar['subitem']) === 0) {
                $jaExiste = true;
                break;
            }
        }
        if (!$jaExiste) {
            $resultados[] = array_merge($complementar, [
                'id' => null,
                'quarto_id' => $quarto_id,
                'status' => 'n/a',
                'pintura' => null,
                'observacoes' => '',
                'quantidade_funcionando' => null,
                'unidades' => null,
                'medidas' => null,
                'foto1' => null,
                'foto2' => null,
                'foto3' => null,
                'data_registro' => null,
                'ultima_atualizacao_data' => 'N/A',
                'ultima_atualizacao_usuario' => 'N/A',
                'ultima_inspecao_data' => $ultimaInspecaoQuarto['data'] ?? 'N/A',
                'ultima_inspecao_usuario' => $ultimaInspecaoQuarto['usuario_nome'] ?? 'N/A',
                'ultima_manutencao_data' => 'N/A',
                'ultima_manutencao_usuario' => 'N/A',
                '_virtual' => true
            ]);
        }
    }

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
