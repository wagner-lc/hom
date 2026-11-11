<?php
header('Content-Type: application/json; charset=utf-8');
require_once __DIR__ . '/conexao.php';
require_once __DIR__ . '/log.php';
session_start();

try {
    if (($_SESSION['nivel_acesso'] ?? '') !== 'admin') {
        http_response_code(403);
        throw new RuntimeException('Apenas administradores podem editar registros da Central.');
    }

    $entrada = json_decode(file_get_contents('php://input'), true);
    $mapaColunas = [
        'central' => 'central', 'tipo' => 'tipo', 'data' => 'data', 'local' => 'local',
        'medida' => 'medida', 'observacoes' => 'observacoes', 'usuario' => 'usuario'
    ];
    $locais = [
        'Gat 1 - Geral' => 'gat1', 'Gat 2 - Geral' => 'gat2',
        'Corredores' => 'corredores', 'Elevador' => 'elevador', 'Escada principal' => 'escada',
        'Escada emergência' => 'escada_emergencia', 'Elevador - Gat 2' => 'elevador_gat2',
        'Garagem - Malagata/Gat 2' => 'garagem', '1º andar' => '1andar', 'Terraço' => 'terraco',
        'Corredor - Gat 2' => 'corredor_gat2', 'Terraço - Gat 2' => 'terraco_gat2',
        'Escada emergência Gat 2' => 'escada_emergencia_gat2', '2º andar' => '2andar',
        '3º andar' => '3andar', 'Armazém' => 'armazem', '4º andar' => '4andar',
        '5º andar' => '5andar', '6º andar' => '6andar',
        'Recepção' => 'recepcao', 'Back Office' => 'back', 'Ofício Housekeeping' => 'oficio_0',
        'Servidores' => 'servidores', 'Waiting Room' => 'waiting_room', 'Escritório gerência' => 'escritorio',
        'C/B clientes' => 'casas_banho', 'Bastidor da Malagata' => 'bastidor_malagata', 'Malagata' => 'malagata',
        '101' => '101', '102' => '102', '103' => '103', '104' => '104', '105' => '105',
        '113 - Gat 2' => '113', '114 - Gat 2' => '114', '115 - Gat 2' => '115', '116 - Gat 2' => '116', '117 - Gat 2' => '117',
        'Área de Pequeno Almoço' => 'pequeno_almoco', 'Room Room' => 'room_room',
        'Terraço - Gat 2' => 'terracogat2',
        'Corredor Esq. 2º andar' => 'ce2', 'Elevador 2º andar' => 'cc2', 'Corredor Dir. 2º andar' => 'cd2',
        '201' => '201', '202' => '202', '203' => '203', '204' => '204', '205' => '205', '206' => '206', '207' => '207', '208' => '208',
        '209' => '209', '210' => '210', '211' => '211', '212' => '212', '213 - Gat 2' => '213', '214 - Gat 2' => '214', '215 - Gat 2' => '215', '216 - Gat 2' => '216', '217 - Gat 2' => '217',
        'Vestiário feminino' => 'vestiario_feminino', 'Vestiário masculino' => 'vestiario_masculino', 'Refeitório - Gat 2' => 'refeitorio',
        'Corredor Esq. 3º andar' => 'ce3', 'Elevador 3º andar' => 'cc3', 'Corredor Dir. 3º andar' => 'cd3',
        '301' => '301', '302' => '302', '303' => '303', '304' => '304', '305' => '305', '306' => '306', '307' => '307', '308' => '308', '309' => '309', '310' => '310', '311' => '311', '312' => '312',
        'Área Técnica - Gat 2' => 'area_tecnica_gat2',
        'Corredor Esq. 4º andar' => 'ce4', 'Elevador 4º andar' => 'cc4', 'Corredor Dir. 4º andar' => 'cd4',
        '401' => '401', '402' => '402', '403' => '403', '404' => '404', '405' => '405', '406' => '406', '407' => '407', '408' => '408', '409' => '409', '410' => '410', '411' => '411', '412' => '412',
        'Ofício Manutenção' => 'oficio_manutencao',
        'Corredor Esq. 5º andar' => 'ce5', 'Elevador 5º andar' => 'cc5', 'Corredor Dir. 5º andar' => 'cd5',
        '501' => '501', '502' => '502', '503' => '503', '504' => '504', '505' => '505', '506' => '506', '507' => '507', '508' => '508', '509' => '509', '510' => '510', '511' => '511', '512' => '512',
        'Lavanderia' => 'lavanderia', 'Ofício Housekeeping chefia' => 'oficio_chefia',
        'Corredor Esq. 6º andar' => 'ce6', 'Elevador 6º andar' => 'cc6', 'Corredor Dir. 6º andar' => 'cd6',
        '601' => '601', '602' => '602', '603' => '603', '604' => '604', '605' => '605', '606' => '606', '607' => '607', '608' => '608',
        'Área Técnica' => 'area_tecnica'
    ];

    $alteracoes = $entrada['alteracoes'] ?? [];
    if (!is_array($alteracoes) || !$alteracoes) throw new RuntimeException('Nenhuma alteração recebida.');

    $pdo->beginTransaction();
    foreach ($alteracoes as $alteracao) {
        $id = filter_var($alteracao['id'] ?? null, FILTER_VALIDATE_INT);
        $coluna = $alteracao['coluna'] ?? '';
        $valor = $alteracao['valor'] ?? '';
        if (!$id || !isset($mapaColunas[$coluna]) || is_array($valor) || is_object($valor)) {
            throw new RuntimeException('Alteração inválida.');
        }
        $valor = trim((string)$valor);
        if ($coluna === 'central') $valor = ['Gat 1' => 'gat1', 'Gat 2' => 'gat2'][$valor] ?? $valor;
        if ($coluna === 'tipo') $valor = ['Fogo' => 'fogo', 'Avaria' => 'avaria'][$valor] ?? $valor;
        if ($coluna === 'local') $valor = $locais[$valor] ?? $valor;
        if ($coluna === 'data' && preg_match('/^(\d{2})\/(\d{2})\/(\d{4})$/', $valor, $partes)) {
            $valor = "$partes[3]-$partes[2]-$partes[1]";
        }
        $stmt = $pdo->prepare('UPDATE alarmes SET `' . $mapaColunas[$coluna] . '` = ? WHERE id = ?');
        $stmt->execute([$valor, $id]);
    }
    $pdo->commit();
    registrarLog($pdo, $_SESSION['usuario_id'] ?? 0, $_SESSION['usuario_nome'] ?? 'Desconhecido', 'UPDATE', 'Central de incêndio', 'editou registros na tabela da Central.');
    echo json_encode(['success' => true, 'message' => 'Alterações salvas.'], JSON_UNESCAPED_UNICODE);
} catch (Throwable $erro) {
    if ($pdo->inTransaction()) $pdo->rollBack();
    if (http_response_code() < 400) http_response_code(400);
    echo json_encode(['success' => false, 'message' => $erro->getMessage()], JSON_UNESCAPED_UNICODE);
}
