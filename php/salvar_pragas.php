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

    // Processar upload de imagem
    $imagemPath = '';
    if (isset($_FILES['fotoPragas']) && $_FILES['fotoPragas']['error'] === UPLOAD_ERR_OK) {
        $nomeTmp = $_FILES['fotoPragas']['tmp_name'];
        $extensao = pathinfo($_FILES['fotoPragas']['name'], PATHINFO_EXTENSION);
        $nomeSeguro = uniqid('img_', true) . '.' . $extensao;
        $caminhoFinal = __DIR__ . '/../imagens/pragas/' . $nomeSeguro;

        if (move_uploaded_file($nomeTmp, $caminhoFinal)) {
            $imagemPath = 'imagens/pragas/' . $nomeSeguro;
        }
    }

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
        INSERT INTO pragas (data, tipo, motivo, local, empresa, obs, imagem)
        VALUES (:data, :tipo, :motivo, :local, :empresa, :obs, :imagem)
    ");

    $stmt->execute([
        ':data' => $data,
        ':tipo' => $tipo,
        ':motivo' => $motivo,
        ':local' => $local,
        ':empresa' => $empresa,
        ':obs' => $obs,
        ':imagem' => $imagemPath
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