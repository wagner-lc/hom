
<?php

require 'conexao.php';

header('Content-Type: application/json; charset=utf-8');

try {

    // Busca todos os registros
    $stmt = $pdo->query("
        SELECT
            id,
            data,
            local,
            status,
            obs,
            usuario_nome
        FROM inspecao_filtros
        ORDER BY data ASC, id ASC
    ");

    $inspecoes = $stmt->fetchAll(PDO::FETCH_ASSOC);

    $ciclos = [];
    $dados = [];

    $inicioCiclo = null;
    $limiteCiclo = null;
    $idCiclo = 0;

    foreach ($inspecoes as $row) {

        $data = new DateTimeImmutable($row['data']);

        // Inicia um novo ciclo quando necessário
        if (
            $inicioCiclo === null ||
            $data >= $limiteCiclo
        ) {

            $idCiclo++;

            $inicioCiclo = $data;
            $limiteCiclo = $inicioCiclo->modify('+30 days');

            $ciclos[] = [
                'id' => $idCiclo,
                'data_inicio' => $inicioCiclo->format('Y-m-d'),
                'data_inicio_formatada' => $inicioCiclo->format('d/m/Y')
            ];

        }

        // Guarda o registro com seu ciclo
        $dados[] = [
            'id' => $row['id'],
            'local' => $row['local'],
            'ciclo_id' => $idCiclo,
            'data' => $row['data'],
            'status' => $row['status'],
            'obs' => $row['obs'] ?? '',
            'usuario_nome' => $row['usuario_nome'] ?? ''
        ];

    }

    echo json_encode([
        'success' => true,
        'ciclos' => $ciclos,
        'dados' => $dados
    ], JSON_UNESCAPED_UNICODE);

} catch (Throwable $e) {

    http_response_code(500);

    echo json_encode([
        'success' => false,
        'erro' => $e->getMessage()
    ], JSON_UNESCAPED_UNICODE);

}
