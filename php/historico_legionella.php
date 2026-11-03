<?php

header('Content-Type: application/json; charset=utf-8');

require '../php/conexao.php';

try {

    $sql = "
        SELECT
            id,
            data,
            DATE_FORMAT(data, '%Y-%m-%d') AS data_original,
            DATE_FORMAT(data, '%d/%m/%Y %H:%i:%s') AS data_formatada,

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

            CASE
                WHEN gat1_retorno1 IS NOT NULL
                 AND gat1_retorno2 IS NOT NULL
                    THEN ROUND((gat1_retorno1 + gat1_retorno2) / 2, 2)

                WHEN gat1_retorno1 IS NOT NULL
                    THEN gat1_retorno1

                WHEN gat1_retorno2 IS NOT NULL
                    THEN gat1_retorno2

                ELSE NULL
            END AS media_retorno_gat1,

            CASE
                WHEN gat2_retorno1 IS NOT NULL
                 AND gat2_retorno2 IS NOT NULL
                    THEN ROUND((gat2_retorno1 + gat2_retorno2) / 2, 2)

                WHEN gat2_retorno1 IS NOT NULL
                    THEN gat2_retorno1

                WHEN gat2_retorno2 IS NOT NULL
                    THEN gat2_retorno2

                ELSE NULL
            END AS media_retorno_gat2

        FROM medicao_legionella

        ORDER BY data DESC
    ";

    $stmt = $pdo->query($sql);

    $registros = $stmt->fetchAll(PDO::FETCH_ASSOC);

    echo json_encode([
        'success' => true,
        'dados' => $registros
    ], JSON_INVALID_UTF8_SUBSTITUTE);

} catch (Throwable $e) {

    http_response_code(500);

    error_log("Erro no histórico Legionella: " . $e->getMessage());

    echo json_encode([
        'success' => false,
        'message' => 'Erro ao carregar histórico de Legionella.'
    ]);

}