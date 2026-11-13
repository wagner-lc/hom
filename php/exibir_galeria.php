<?php
require_once __DIR__ . '/verifica_login.php';
require_once __DIR__ . '/conexao.php';

header('Content-Type: application/json; charset=utf-8');

try {
    $stmt = $pdo->query("SELECT g.id, g.titulo, g.data, g.descricao, g.foto_antes, g.foto_depois,
        COALESCE((
            SELECT l.usuario_nome
            FROM log_atividades l
            WHERE l.modulo = 'Galeria'
              AND l.acao = 'CREATE'
              AND LOCATE(g.titulo, l.descricao) > 0
              AND l.data_hora BETWEEN DATE_SUB(g.criado_em, INTERVAL 10 MINUTE)
                                  AND DATE_ADD(g.criado_em, INTERVAL 10 MINUTE)
            ORDER BY ABS(TIMESTAMPDIFF(SECOND, l.data_hora, g.criado_em)), l.id DESC
            LIMIT 1
        ), '—') AS usuario
        FROM galeria g
        ORDER BY g.data DESC, g.criado_em DESC");
    echo json_encode(['status' => 'sucesso', 'dados' => $stmt->fetchAll(PDO::FETCH_ASSOC)], JSON_UNESCAPED_UNICODE);
} catch (Throwable $erro) {
    http_response_code(500);
    error_log('Erro ao carregar galeria: ' . $erro->getMessage());
    echo json_encode(['status' => 'erro', 'msg' => 'Não foi possível carregar os itens da galeria.'], JSON_UNESCAPED_UNICODE);
}
