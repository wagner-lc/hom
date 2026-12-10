<?php

require_once "conexao.php";
session_start();
require_once "log.php";

$usuarioId = $_SESSION['usuario_id'] ?? 0;
$nome = $_SESSION['usuario_nome'] ?? 'Desconhecido';

header("Content-Type: application/json; charset=utf-8");

try {

    // ==========================================
    // RECEBER IDS
    // ==========================================

    $entrada = file_get_contents("php://input");

    $dados = json_decode($entrada, true);

    $ids = $dados['ids'] ?? [];

    if (!is_array($ids) || empty($ids)) {

        echo json_encode([
            "success" => false,
            "error" => "ID inválido ou não fornecido"
        ]);

        exit;
    }


    // ==========================================
    // VALIDAR IDS
    // ==========================================

    $ids = array_map('intval', $ids);

    $ids = array_filter($ids, function ($id) {
        return $id > 0;
    });

    $ids = array_values($ids);

    if (empty($ids)) {

        echo json_encode([
            "success" => false,
            "error" => "IDs inválidos"
        ]);

        exit;
    }


    // ==========================================
    // MONTAR PLACEHOLDERS
    // ==========================================

    $placeholders = implode(
        ',',
        array_fill(0, count($ids), '?')
    );


    // ==========================================
    // EXCLUIR
    // ==========================================

    $sql = "
        DELETE FROM medicao_gas
        WHERE id IN ($placeholders)
    ";

    $stmt = $pdo->prepare($sql);

    $stmt->execute($ids);


    // ==========================================
    // LOG
    // ==========================================

    registrarLog(
        $pdo,
        $usuarioId,
        $nome,
        "DELETE",
        "Apontamentos - Leitura de gás",
        "excluiu " . count($ids) . " leitura(s) de gás."
    );


    // ==========================================
    // RESPOSTA
    // ==========================================

    echo json_encode([
        "success" => true,
        "message" => count($ids) . " leitura(s) excluída(s) com sucesso."
    ]);

} catch (Exception $e) {

    http_response_code(500);

    echo json_encode([
        "success" => false,
        "error" => $e->getMessage()
    ]);
}
?>