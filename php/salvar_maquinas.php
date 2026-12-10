<?php
require_once "conexao.php";
session_start();
require_once "log.php";
require_once "helpers.php";

header("Content-Type: application/json");

$usuarioId = $_SESSION['usuario_id'] ?? 0;
$nome = $_SESSION['usuario_nome'] ?? 'Desconhecido';

try {
    
    $maquina = $_POST['maquina'] ?? '';  
    $temperatura = $_POST['temperatura'] ?? '';
    $data = $_POST['data'] ?? '';
    $status = $_POST['status'] ?? '';
    $manutencao = $_POST['manutencao'] ?? '';
    $obs = $_POST['obs'] ?? '';
    $imagemPath = '';
        if (isset($_FILES['fotoMaquinas']) && $_FILES['fotoMaquinas']['error'] === UPLOAD_ERR_OK) {
            $nomeTmp = $_FILES['fotoMaquinas']['tmp_name'];
            $extensao = pathinfo($_FILES['fotoMaquinas']['name'], PATHINFO_EXTENSION);
            $nomeSeguro = uniqid('img_', true) . '.' . $extensao;
            $caminhoFinal = __DIR__ . '/../imagens/maquinas/' . $nomeSeguro;

            if (move_uploaded_file($nomeTmp, $caminhoFinal)) {
                $imagemPath = 'imagens/maquinas/' . $nomeSeguro;
            }
    }
    if (empty(trim($maquina)) || empty(trim($data)) || empty(trim($status))) {
        echo json_encode([
            "success" => false,
            "message" => "Preencha todos os campos obrigatórios"
        ]);
        exit;
    }

    $stmt = $pdo->prepare("
        INSERT INTO maquinas (maquina, data, temperatura, status, manutencao, usuario, observacoes, imagem)
        VALUES (:maquina, :data, :temperatura, :status, :manutencao, :usuario, :observacoes, :imagem)
    ");

    $stmt->execute([
        ':maquina' => $maquina,
        ':temperatura' => $temperatura,
        ':data' => $data,
        ':status' => $status,
        ':manutencao' => $manutencao,
        ':usuario' => $nome,
        ':observacoes' => $obs,
        ':imagem' => $imagemPath
    ]);
    
    $maquinaBonita = nomeBonitoMaquina($maquina);
    $statusBonito = nomeBonitoStatus($status);

    registrarLog(
        $pdo,
        $usuarioId,
        $nome,
        "CREATE",
        "Apontamentos - Inspeção de máquinas",
        "criou uma inspeção de $maquinaBonita com status $statusBonito."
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