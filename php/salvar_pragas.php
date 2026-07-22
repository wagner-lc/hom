<?php
require_once "conexao.php";
session_start();
require_once "log.php";
$usuarioId = $_SESSION['usuario_id'] ?? 0;
$nome = $_SESSION['usuario_nome'] ?? 'Desconhecido';

header("Content-Type: application/json");

try {
    
    $data = $_POST['data'] ?? '';
    $tipo = $_POST['tipo'] ?? '';
    $motivo = $_POST['motivo'] ?? '';
    $local = $_POST['local'] ?? '';
    $empresa = $_POST['empresa'] ?? '';
    $obs = $_POST['obs'] ?? '';

    if (empty($data)) {
        $data = date('Y-m-d');
    }

    if (empty($tipo)) {
        echo json_encode([
            "success" => false, 
            "message" => "Tipo de inspeção é obrigatório."
        ]);
        exit;
    }

    $stmt = $pdo->prepare("
        INSERT INTO pragas (data, tipo, motivo, local, empresa, obs)
        VALUES (:data, :tipo, :motivo, :local, :empresa, :obs)
    ");

    $stmt->execute([
        ':data' => $data,
        ':tipo' => $tipo,
        ':motivo' => $motivo,
        ':local' => $local,
        ':empresa' => $empresa,
        ':obs' => $obs
    ]);

    // 🔥 LOG AQUI (somente se deu certo)
    registrarLog(
        $pdo,
        $usuarioId,
        $nome,
        "CREATE",
        "Apontamentos - Controle de pragas",
        "criou o apontamento controle de pragas $motivo no $local do tipo $tipo."
    );

    echo json_encode([
        "success" => true, 
        "message" => "Inspeção salva!"
    ]);

} catch (Exception $e) {
    echo json_encode([
        "success" => false, 
        "message" => $e->getMessage()
    ]);
}
?>