<?php
require 'conexao.php'; // seu PDO
session_start();
require_once "log.php";

$usuarioId = $_SESSION['usuario_id'] ?? 0;
$nome = $_SESSION['usuario_nome'] ?? 'Desconhecido';

header("Content-Type: application/json");

try {
    // 📥 1. Ler JSON vindo do fetch
    $data = json_decode(file_get_contents("php://input"), true);
    $central = $data['central'] ?? null;
    $tipo = $data['tipo'] ?? null;
    $local = $data['local'] ?? null;
    $dataAlarme = $data['data'] ?? null;
    $medida = $data['medida'] ?? "";
    $observacoes = $data['observacoes'] ?? "";
    $usuario = $data['usuario'] ?? "";

    // 🛑 2. Validação (backend SEMPRE valida)
    if (!$central || !$tipo || !$local || !$medida || !$usuario) {
        echo json_encode([
            "success" => false,
            "message" => "Campos obrigatórios faltando"
        ]);
        exit;
    }

    // 🧠 3. Se quiser tratar data nula
    if (!$dataAlarme) {
        $dataAlarme = date("Y-m-d");
    }

    // 🔒 4. Prepared Statement (segurança contra SQL injection)
    $sql = "INSERT INTO alarmes 
        (central, tipo, local, data, medida, observacoes, usuario)
        VALUES (:central, :tipo, :local, :data, :medida, :observacoes, :usuario)";

    $stmt = $pdo->prepare($sql);

    $stmt->execute([
        ":central" => $central,
        ":tipo" => $tipo,
        ":local" => $local,
        ":data" => $dataAlarme,
        ":medida" => $medida,
        ":observacoes" => $observacoes,
        ":usuario" => $usuario
    ]);
    
    registrarLog(
        $pdo,
        $usuarioId,
        $nome,
        "CREATE",
        "Apontamentos - Central de alarmes",
        "criou apontamento ($tipo) na central $central - $local"
    );

    // 📤 5. Resposta pro JS
    echo json_encode([
        "success" => true
    ]);

} catch (Exception $e) {
    echo json_encode([
        "success" => false,
        "message" => $e->getMessage()
    ]);
}