
<?php

session_start();

header("Content-Type: application/json; charset=utf-8");

require_once "conexao.php";
require_once "log.php";

$usuarioId = $_SESSION['usuario_id'] ?? 0;
$nome = $_SESSION['usuario_nome'] ?? 'Desconhecido';

$imagemPath = null;

try {

    $data = $_POST['data'] ?? date('Y-m-d');
    $tipo = trim($_POST['tipo'] ?? '');
    $motivo = trim($_POST['motivo'] ?? '');
    $local = trim($_POST['local'] ?? '');
    $empresa = trim($_POST['empresa'] ?? '');
    $obs = trim($_POST['obs'] ?? '');
    $tecnico = trim($_POST['tecnico'] ?? '');

    if ($tipo === '') {
        throw new Exception("Tipo de inspeção é obrigatório.");
    }

    // =========================================
    // UPLOAD DA IMAGEM
    // =========================================

    if (isset($_FILES['fotoPragas'])) {

        $arquivo = $_FILES['fotoPragas'];

        if ($arquivo['error'] !== UPLOAD_ERR_NO_FILE) {

            if ($arquivo['error'] !== UPLOAD_ERR_OK) {
                throw new Exception("Erro ao enviar a imagem.");
            }

            if ($arquivo['size'] > 10 * 1024 * 1024) {
                throw new Exception("A imagem deve ter no máximo 10 MB.");
            }

            $finfo = new finfo(FILEINFO_MIME_TYPE);
            $mime = $finfo->file($arquivo['tmp_name']);

            $extensoes = [
                'image/jpeg' => 'jpg',
                'image/png'  => 'png',
                'image/webp' => 'webp'
            ];

            if (!isset($extensoes[$mime])) {
                throw new Exception("Formato de imagem não permitido. Utilize JPG, PNG ou WEBP.");
            }

            $pasta = __DIR__ . '/../imagens/pragas/';

            if (!is_dir($pasta)) {

                if (!mkdir($pasta, 0755, true)) {
                    throw new Exception("Não foi possível criar a pasta de imagens.");
                }

            }

            $nomeSeguro = uniqid('img_', true) . '.' . $extensoes[$mime];

            $caminhoFinal = $pasta . $nomeSeguro;

            if (!move_uploaded_file($arquivo['tmp_name'], $caminhoFinal)) {
                throw new Exception("Não foi possível salvar a imagem.");
            }

            $imagemPath = 'imagens/pragas/' . $nomeSeguro;

        }

    }

    // =========================================
    // SALVAR NO BANCO
    // =========================================

    $stmt = $pdo->prepare("
        INSERT INTO pragas
        (
            data,
            tipo,
            motivo,
            local,
            tecnico,
            empresa,
            obs,
            imagem,
            usuario
        )
        VALUES
        (
            :data,
            :tipo,
            :motivo,
            :local,
            :tecnico,
            :empresa,
            :obs,
            :imagem,
            :usuario
        )
    ");

    $stmt->execute([
        ':data' => $data,
        ':tipo' => $tipo,
        ':motivo' => $motivo,
        ':local' => $local,
        ':empresa' => $empresa,
        ':tecnico' => $tecnico,
        ':obs' => $obs,
        ':imagem' => $imagemPath,
        ':usuario' => $nome
    ]);

    // =========================================
    // LOG
    // =========================================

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
    ], JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);

} catch (Throwable $e) {

    // Remove a imagem caso tenha sido enviada,
    // mas o registro não tenha sido salvo.

    if ($imagemPath !== null) {

        $arquivo = __DIR__ . '/../' . $imagemPath;

        if (is_file($arquivo)) {
            @unlink($arquivo);
        }

    }

    error_log("Erro ao salvar pragas: " . $e->getMessage());

    echo json_encode([
        "success" => false,
        "message" => $e->getMessage()
    ], JSON_UNESCAPED_UNICODE);

}
?>
