
<?php
require_once "conexao.php";
session_start();
require_once "log.php";



$usuarioId = $_SESSION['usuario_id'] ?? 0;
$nome = $_SESSION['usuario_nome'] ?? 'Desconhecido';
header("Content-Type: application/json; charset=utf-8");

try {
    $data = $_POST['data'] ?? '';
    $tipo = $_POST['tipo'] ?? '';
    $motivo = $_POST['motivo'] ?? '';
    $local = $_POST['local'] ?? '';
    $tecnico = trim($_POST['tecnico'] ?? '');
    $obs = $_POST['obs'] ?? '';

    $imagemPath = '';

    if (
        isset($_FILES['fotoElevadores']) &&
        $_FILES['fotoElevadores']['error'] === UPLOAD_ERR_OK
    ) {
        $nomeTmp = $_FILES['fotoElevadores']['tmp_name'];
        $extensao = strtolower(pathinfo(
            $_FILES['fotoElevadores']['name'],
            PATHINFO_EXTENSION
        ));

        $extensoesPermitidas = ['jpg', 'jpeg', 'png', 'gif', 'webp'];

        if (!in_array($extensao, $extensoesPermitidas, true)) {
            throw new Exception('Formato de imagem não permitido.');
        }

        $nomeSeguro = uniqid('img_', true) . '.' . $extensao;
        $caminhoFinal = __DIR__ . '/../imagens/elevadores/' . $nomeSeguro;

        if (!move_uploaded_file($nomeTmp, $caminhoFinal)) {
            throw new Exception('Não foi possível salvar a imagem.');
        }

        $imagemPath = 'imagens/elevadores/' . $nomeSeguro;
    }

    if (empty($data)) {
        $data = date('Y-m-d');
    }

    if (empty($tipo)) {
        throw new Exception('Tipo de manutenção é obrigatório.');
    }

    $stmt = $pdo->prepare("
        INSERT INTO elevadores
            (data, tipo, motivo, local, tecnico, usuario, obs, imagem)
        VALUES
            (:data, :tipo, :motivo, :local, :tecnico, :usuario, :obs, :imagem)
    ");

    $stmt->execute([
        ':data' => $data,
        ':tipo' => $tipo,
        ':motivo' => $motivo,
        ':local' => $local,
        ':tecnico' => $tecnico,
        ':usuario' => $nome,
        ':obs' => $obs,
        ':imagem' => $imagemPath
    ]);

    registrarLog(
        $pdo,
        $usuarioId,
        $nome,
        "CREATE",
        "Apontamentos - Manutenção de elevadores",
        "criou uma manutenção de elevadores do tipo $tipo."
    );

    echo json_encode([
        "success" => true,
        "message" => "Manutenção salva!"
    ]);

} catch (Throwable $e) {
    http_response_code(400);

    echo json_encode([
        "success" => false,
        "message" => $e->getMessage()
    ]);
}
?>
