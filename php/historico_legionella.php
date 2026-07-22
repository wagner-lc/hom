<?php
header('Content-Type: application/json');
require '../php/conexao.php';

try {
    // 1. Buscar TODOS os registros do banco
    $sql = "SELECT 
        id,
        data,
        DATE_FORMAT(data, '%Y-%m-%d') as data_original,
        DATE_FORMAT(data, '%d/%m/%Y %H:%i:%s') as data_formatada,
        usuario_nome,
        obs,
        quarto,
        temp_quente,
        temp_fria,
        cloro,
        ph,
        gat1_caldeira1,
        gat1_caldeira2,
        gat1_saida,
        gat1_retorno1,
        gat1_retorno2,
        gat1_agua,
        gat2_caldeira1,
        gat2_caldeira2,
        gat2_saida,
        gat2_retorno1,
        gat2_retorno2,
        gat2_agua,
        ROUND((COALESCE(gat1_retorno1, 0) + COALESCE(gat1_retorno2, 0)) / 2, 2) as media_retorno_gat1,
        ROUND((COALESCE(gat2_retorno1, 0) + COALESCE(gat2_retorno2, 0)) / 2, 2) as media_retorno_gat2
    FROM medicao_legionella";

    $stmt = $pdo->query($sql);
    $registros = $stmt->fetchAll(PDO::FETCH_ASSOC);

    // 2. Mapear por data
    $dadosPorData = [];
    foreach ($registros as $r) {
        $data = $r['data_original'];
        $dadosPorData[$data] = $r;
    }

    // 3. Definir intervalo (ex: 01/07 até hoje)
    $inicio = new DateTime('2025-07-01'); // << Mude aqui se necessário
    $hoje = new DateTime();               // até hoje
    $intervalo = new DateInterval('P1D');
    $periodo = new DatePeriod($inicio, $intervalo, $hoje->modify('+1 day'));

    $listaFinal = [];

    foreach ($periodo as $data) {
        $dataStr = $data->format('Y-m-d');
        $dataFormatada = $data->format('d/m/Y');

        if (isset($dadosPorData[$dataStr])) {
            $registro = $dadosPorData[$dataStr];

            foreach ($registro as $k => $v) {
                if ($v === null) {
                    $registro[$k] = '-';
                }
            }

            $registro['folga'] = false;
            $listaFinal[] = $registro;
        } else {
            $listaFinal[] = [
                'id' => '-',
                'data' => $dataStr,
                'data_formatada' => $dataFormatada,
                'usuario_nome' => '-',
                'obs' => '-',
                'quarto' => '-',
                'temp_quente' => '-',
                'temp_fria' => '-',
                'cloro' => '-',
                'ph' => '-',
                'gat1_caldeira1' => '-',
                'gat1_caldeira2' => '-',
                'gat1_saida' => '-',
                'gat1_retorno1' => '-',
                'gat1_retorno2' => '-',
                'gat1_agua' => '-',
                'gat2_caldeira1' => '-',
                'gat2_caldeira2' => '-',
                'gat2_saida' => '-',
                'gat2_retorno1' => '-',
                'gat2_retorno2' => '-',
                'gat2_agua' => '-',
                'media_retorno_gat1' => '-',
                'media_retorno_gat2' => '-',
                'folga' => true
            ];
        }
    }

    // Ordenar do mais recente para o mais antigo
    usort($listaFinal, function ($a, $b) {
        return strcmp($b['data'], $a['data']);
    });

    echo json_encode([
        'success' => true,
        'dados' => $listaFinal
    ]);

} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'message' => 'Erro de banco de dados: ' . $e->getMessage()
    ]);
    error_log("PDO Error: " . $e->getMessage());
}
