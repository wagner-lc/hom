<?php
header('Content-Type: application/json');
require 'conexao.php';
session_start();
require_once "log.php";
$usuarioId = $_SESSION['usuario_id'] ?? 0;
$nome = $_SESSION['usuario_nome'] ?? 'Desconhecido';
// Captura o nome do usuário logado
$usuario = $_SESSION['usuario_nome'] ?? 'Desconhecido';

try {
    $dataJson = file_get_contents("php://input");
    $input = json_decode($dataJson, true);

    if (!$input) {
        throw new Exception("JSON inválido.");
    }

    $data = $input['data'] ?? null;
    $obs = $input['observacoes'] ?? '';
    $locais = $input['locais'] ?? [];

    if (empty($locais)) {
        throw new Exception("Nenhum local informado.");
    }

    if (!$data) {
        $data = date('Y-m-d'); // formato ISO, compatível com MySQL
    } else {
        // Se veio do front em d-m-Y, converter para Y-m-d
        $dt = DateTime::createFromFormat('d-m-Y', $data);
        if ($dt) {
            $data = $dt->format('Y-m-d');
        }
    }


    $pdo->beginTransaction();

    // Calcular semestre com base na data
    $mes = (int)date('m', strtotime($data));
    $ano = (int)date('Y', strtotime($data));
    $semestres = ceil($mes / 2);

    foreach ($locais as $item) {
        $local = $item['nome'];
        $status = $item['status'];

        // Verifica se já existe inspeção no mesmo semestre e local
        $stmtCheck = $pdo->prepare("
            SELECT id FROM inspecao_sensores 
            WHERE local = :local 
              AND YEAR(data) = :ano 
              AND CEIL(MONTH(data) / 2) = :semestres
        ");
        $stmtCheck->execute([
            ':local' => $local,
            ':ano' => $ano,
            ':semestres' => $semestres
        ]);

        if ($row = $stmtCheck->fetch()) {
            // Atualiza a inspeção existente
            $stmtUpdate = $pdo->prepare("
                UPDATE inspecao_sensores 
                SET data = :data, status = :status, obs = :obs, usuario_nome = :usuario 
                WHERE id = :id
            ");
            $stmtUpdate->execute([
                ':data' => $data,
                ':status' => $status,
                ':obs' => $obs,
                ':usuario' => $usuario,
                ':id' => $row['id']
            ]);
        } else {
            // Insere nova inspeção
            $stmtInsert = $pdo->prepare("
                INSERT INTO inspecao_sensores (data, local, status, obs, usuario_nome) 
                VALUES (:data, :local, :status, :obs, :usuario)
            ");
            $stmtInsert->execute([
                ':data' => $data,
                ':local' => $local,
                ':status' => $status,
                ':obs' => $obs,
                ':usuario' => $usuario
            ]);
            registrarLog(
                $pdo,
                $usuarioId,
                $nome,
                "CREATE",
                "Apontamentos - Manutenção de sensores de incêndio",
                "criou uma nova inspeção de sensores de incêndio."
            );
        }
    }

    $pdo->commit();

    echo json_encode(["success" => true, "message" => "Inspeção salva."]);

} catch (Exception $e) {
    if ($pdo->inTransaction()) {
        $pdo->rollBack();
    }
    error_log("Erro ao salvar inspeção sensores: " . $e->getMessage());
    http_response_code(500);
    echo json_encode(["success" => false, "message" => $e->getMessage()]);
}
?>