<?php
require 'conexao.php';
header('Content-Type: application/json');

try {
    if (isset($_GET['quarto_id'])) {
        $quarto_id = (int)$_GET['quarto_id'];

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

        // 3. Busca manutenções pendentes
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

        // DEBUG
        error_log("DEBUG troca_filtro quarto_id={$quarto_id} => " . var_export($ultimaTrocaFiltro, true));
        $debugInfo = [
            'quarto_id' => $quarto_id,
            'ultima_troca_filtro_raw' => $ultimaTrocaFiltro
        ];

        // 5. Busca última inspeção de sensores de incêndio
        $stmtSensor = $pdo->prepare("
            SELECT DATE_FORMAT(MAX(data), '%d/%m/%Y') AS teste_sensores
            FROM inspecao_sensores
            WHERE local = ? OR local LIKE CONCAT(?, ' %') OR local LIKE CONCAT('% ', ?)
        ");
        $stmtSensor->execute([$quarto_id, $quarto_id, $quarto_id]);
        $ultimaInspecaoSensor = $stmtSensor->fetchColumn();

        // 🔹 NOVAS QUERIES PARA MERGE
        // Última manutenção finalizada
        $stmtUltManut = $pdo->prepare("
            SELECT data, observacoes, imagem
            FROM manutencoes
            WHERE status = 'finalizada'
              AND local LIKE ?
            ORDER BY data DESC
            LIMIT 1
        ");
        $stmtUltManut->execute(["%$quarto_id%"]);
        $ultimaManutencaoFinalizada = $stmtUltManut->fetch(PDO::FETCH_ASSOC);

        // Última inspeção
        $stmtUltInsp = $pdo->prepare("
            SELECT data, observacoes, imagem
            FROM inspecoes
            WHERE local LIKE ?
            ORDER BY data DESC
            LIMIT 1
        ");
        $stmtUltInsp->execute(["%$quarto_id%"]);
        $ultimaInspecao = $stmtUltInsp->fetch(PDO::FETCH_ASSOC);

        // 6. Construir dados do cabeçalho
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

        // 🔹 MERGE DAS REGRAS (Data, Obs, Foto)
        foreach ($resultados as &$item) {
            // Data -> mais recente entre data_manutencao e manutenção finalizada
            $datasComparar = [];
            if (!empty($item['data_manutencao'])) $datasComparar[] = $item['data_manutencao'];
            if ($ultimaManutencaoFinalizada && !empty($ultimaManutencaoFinalizada['data'])) {
                $datasComparar[] = $ultimaManutencaoFinalizada['data'];
            }
            if (!empty($datasComparar)) {
                $maisRecente = max(array_map('strtotime', $datasComparar));
                $item['data_manutencao'] = date('Y-m-d', $maisRecente);
            }

            // Obs -> pega da data mais recente, se não for vazio
            $obsOrigem = $item['observacoes'];
            $obsManut = $ultimaManutencaoFinalizada['observacoes'] ?? null;
            $obsInsp = $ultimaInspecao['observacoes'] ?? null;

            $obsCandidatos = [];
            if (!empty($obsOrigem)) $obsCandidatos[] = ['data' => $item['data_manutencao'], 'obs' => $obsOrigem];
            if ($ultimaManutencaoFinalizada && !empty($obsManut)) {
                $obsCandidatos[] = ['data' => $ultimaManutencaoFinalizada['data'], 'obs' => $obsManut];
            }
            if ($ultimaInspecao && !empty($obsInsp)) {
                $obsCandidatos[] = ['data' => $ultimaInspecao['data'], 'obs' => $obsInsp];
            }

            if (!empty($obsCandidatos)) {
                usort($obsCandidatos, fn($a, $b) => strtotime($b['data']) <=> strtotime($a['data']));
                $item['observacoes'] = $obsCandidatos[0]['obs'];
            }

            // Foto -> mais recente entre edição e inspeção (NUNCA manutenção finalizada)
            $fotoOrigem = $item['foto1'];
            $fotoInsp = $ultimaInspecao['imagem'] ?? null;

            $fotoCandidatos = [];
            if (!empty($fotoOrigem)) $fotoCandidatos[] = ['data' => $item['data_manutencao'], 'foto' => $fotoOrigem];
            if ($ultimaInspecao && !empty($fotoInsp)) {
                $fotoCandidatos[] = ['data' => $ultimaInspecao['data'], 'foto' => $fotoInsp];
            }

            if (!empty($fotoCandidatos)) {
                usort($fotoCandidatos, fn($a, $b) => strtotime($b['data']) <=> strtotime($a['data']));
                $item['foto1'] = $fotoCandidatos[0]['foto'];
            }
        }
        unset($item);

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

        echo json_encode([
            'success' => true,
            'dados' => $resultados,
            'cabecalho' => $cabecalho,
            'pendencias_tarefas' => $tarefas,
            'pendencias_manutencoes' => $manutencoes,
            'debug' => $debugInfo
        ]);

    } else {
        http_response_code(400);
        echo json_encode(['success' => false, 'message' => 'ID do quarto não fornecido']);
    }
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'message' => 'Erro no banco de dados',
        'error_details' => $e->getMessage()
    ]);
}
