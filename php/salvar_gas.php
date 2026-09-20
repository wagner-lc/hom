<?php

require_once "conexao.php";
session_start();
require_once "log.php";

$usuarioId = $_SESSION['usuario_id'] ?? 0;
$nome = $_SESSION['usuario_nome'] ?? 'Desconhecido';

header("Content-Type: application/json; charset=utf-8");

try {

    $dados = json_decode(file_get_contents("php://input"), true);

    if (!isset($dados['alteracoes']) || !is_array($dados['alteracoes'])) {
        throw new Exception("Nenhuma alteração recebida.");
    }

    foreach ($dados['alteracoes'] as $alteracao) {

        $id = $alteracao['id'] ?? null;
        $coluna = $alteracao['coluna'] ?? '';
        $valor = $alteracao['valor'] ?? '';

        if (!$id || !$coluna) {
            continue;
        }

        $colunasPermitidas = [
            'data',
            'gas_gat1',
            'gas_gat2',
            'obs'
        ];

        if (!in_array($coluna, $colunasPermitidas, true)) {
            continue;
        }

        // Se a data ficar vazia, usa a data de hoje
        if ($coluna === 'data' && empty($valor)) {
            $valor = date('Y-m-d');
        }

        $sql = "
            UPDATE medicao_gas
            SET $coluna = :valor,
                usuario_nome = :usuario
            WHERE id = :id
        ";

        $stmt = $pdo->prepare($sql);

        $stmt->execute([
            ':valor' => $valor,
            ':usuario' => $nome,
            ':id' => $id
        ]);

        registrarLog(
            $pdo,
            $usuarioId,
            $nome,
            "UPDATE",
            "Apontamentos - Leitura de gás",
            "editou apontamento de gás."
        );
    }

    echo json_encode([
        "success" => true,
        "message" => "Alterações salvas com sucesso."
    ]);

} catch (Exception $e) {

    http_response_code(500);

    echo json_encode([
        "success" => false,
        "message" => $e->getMessage()
    ]);
}