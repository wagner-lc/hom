<?php

require_once "conexao.php";
session_start();
require_once "log.php";

$usuarioId = $_SESSION['usuario_id'] ?? 0;
$nome = $_SESSION['usuario_nome'] ?? 'Desconhecido';

header("Content-Type: application/json; charset=utf-8");

try {

    // =====================================================
    // 1. EDIÇÃO PELO DATA GRID
    // =====================================================

    $entrada = file_get_contents("php://input");
    $dadosJson = json_decode($entrada, true);

    if (isset($dadosJson['alteracoes']) && is_array($dadosJson['alteracoes'])) {

        foreach ($dadosJson['alteracoes'] as $alteracao) {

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

            // Se a data ficar vazia, usa a data atual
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

        exit;
    }


    // =====================================================
    // 2. NOVO REGISTRO PELO FORMULÁRIO
    // =====================================================

    $data = $_POST['data'] ?? '';
    $gas_gat1 = $_POST['gas_gat1'] ?? null;
    $gas_gat2 = $_POST['gas_gat2'] ?? null;
    $obs = $_POST['obs'] ?? '';

    // Se não informar a data, usa a data atual
    if (empty($data)) {
        $data = date('Y-m-d');
    }

    // Ano/mês da medição
    $ano_mes = date('Y-m', strtotime($data));

    $stmt = $pdo->prepare("
        INSERT INTO medicao_gas
        (
            ano_mes,
            data,
            gas_gat1,
            gas_gat2,
            obs,
            usuario_nome
        )
        VALUES
        (
            :ano_mes,
            :data,
            :gas_gat1,
            :gas_gat2,
            :obs,
            :usuario_nome
        )
    ");

    $stmt->execute([
        ':ano_mes' => $ano_mes,
        ':data' => $data,
        ':gas_gat1' => $gas_gat1,
        ':gas_gat2' => $gas_gat2,
        ':obs' => $obs,
        ':usuario_nome' => $nome
    ]);

    registrarLog(
        $pdo,
        $usuarioId,
        $nome,
        "CREATE",
        "Apontamentos - Leitura de gás",
        "criou nova leitura de gás."
    );

    echo json_encode([
        "success" => true,
        "message" => "Medição salva com sucesso."
    ]);

} catch (Exception $e) {

    http_response_code(500);

    echo json_encode([
        "success" => false,
        "message" => $e->getMessage()
    ]);
}
?>
