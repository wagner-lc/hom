<?php
header('Content-Type: application/json; charset=utf-8');
require 'conexao.php';
session_start();
require_once "log.php";
$usuarioId = $_SESSION['usuario_id'] ?? 0;
$nome = $_SESSION['usuario_nome'] ?? 'Desconhecido';
$usuario = $_SESSION['usuario_nome'] ?? 'Desconhecido';

try {
    $raw = file_get_contents('php://input');
    if (!$raw) {
        throw new Exception('Body vazio.');
    }

    $input = json_decode($raw, true);
    if (json_last_error() !== JSON_ERROR_NONE) {
        throw new Exception('JSON inválido: ' . json_last_error_msg());
    }

    $data   = $input['data'] ?? date('Y-m-d');
    $obs    = $input['observacoes'] ?? '';
    $locais = $input['locais'] ?? [];

    if (!is_array($locais) || empty($locais)) {
        throw new Exception('Nenhum local informado.');
    }

    $mes      = (int) date('m', strtotime($data));
    $ano      = (int) date('Y', strtotime($data));
    $bimestre = ceil($mes / 2);

    $pdo->beginTransaction();

    $stmtCheck = $pdo->prepare("
        SELECT id 
        FROM inspecao_filtros
        WHERE local = :local
          AND YEAR(data) = :ano
          AND CEIL(MONTH(data) / 2) = :bimestre
        LIMIT 1
    ");

    $stmtUpdate = $pdo->prepare("
        UPDATE inspecao_filtros
        SET data = :data,
            status = :status,
            obs = :obs,
            usuario_nome = :usuario
        WHERE id = :id
    ");

    $stmtInsert = $pdo->prepare("
        INSERT INTO inspecao_filtros
        (data, local, status, obs, usuario_nome)
        VALUES
        (:data, :local, :status, :obs, :usuario)
    ");

    foreach ($locais as $item) {
        if (!isset($item['nome'], $item['status'])) {
            continue;
        }

        $local  = $item['nome'];
        $status = strtolower($item['status']) === 'dnd' ? 'dnd' : 'Feito';

        $stmtCheck->execute([
            ':local'    => $local,
            ':ano'      => $ano,
            ':bimestre' => $bimestre
        ]);

        if ($row = $stmtCheck->fetch(PDO::FETCH_ASSOC)) {
            $stmtUpdate->execute([
                ':data'    => $data,
                ':status'  => $status,
                ':obs'     => $obs,
                ':usuario' => $usuario,
                ':id'      => $row['id']
            ]);
        } else {
            $stmtInsert->execute([
                ':data'    => $data,
                ':local'   => $local,
                ':status'  => $status,
                ':obs'     => $obs,
                ':usuario' => $usuario
            ]);
        }
    }
    registrarLog(
        $pdo,
        $usuarioId,
        $nome,
        "CREATE",
        "Apontamentos - Manutenção de filtros HVAC",
        "criou uma nova inspeção de filtros hvac."
    );

    $pdo->commit();

    echo json_encode([
        'success' => true,
        'message' => 'Inspeção salva!'
    ]);

} catch (Throwable $e) {
    if ($pdo->inTransaction()) {
        $pdo->rollBack();
    }

    error_log('Erro salvar_inspecao_filtros: ' . $e->getMessage());

    http_response_code(500);
    echo json_encode([
        'success' => false,
        'message' => $e->getMessage()
    ]);
}
