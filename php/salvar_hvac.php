
<?php
require_once "conexao.php";
session_start();
require_once "log.php";

$usuarioId = $_SESSION['usuario_id'] ?? 0;
$nome = $_SESSION['usuario_nome'] ?? 'Desconhecido';

header("Content-Type: application/json; charset=utf-8");

try {

    // ==========================================
    // DADOS DO FORMULÁRIO
    // ==========================================

    $data = $_POST['data'] ?? '';
    $local = trim($_POST['local'] ?? '');
    $tecnico = trim($_POST['tecnico'] ?? '');
    $manutencao = trim($_POST['manutencao'] ?? '');

    // ==========================================
    // VALIDAÇÕES
    // ==========================================

    if (empty($data)) {
        $data = date('Y-m-d');
    }

    if (empty($local)) {
        throw new Exception('Local é obrigatório.');
    }

    if (empty($tecnico)) {
        throw new Exception('Técnico é obrigatório.');
    }

    if (empty($manutencao)) {
        throw new Exception('Descrição da manutenção é obrigatória.');
    }

    // ==========================================
    // SALVAR NO BANCO
    // ==========================================

    $stmt = $pdo->prepare("
        INSERT INTO manutencoes_hvac
            (data, local, tecnico, manutencao, usuario)
        VALUES
            (:data, :local, :tecnico, :manutencao, :usuario)
    ");

    $stmt->execute([
        ':data' => $data,
        ':local' => $local,
        ':tecnico' => $tecnico,
        ':manutencao' => $manutencao,
        ':usuario' => $nome
    ]);

    // ==========================================
    // REGISTRAR LOG
    // ==========================================

    registrarLog(
        $pdo,
        $usuarioId,
        $nome,
        "CREATE",
        "Apontamentos - Manutenção HVAC",
        "criou um registro de manutenção HVAC no local $local."
    );

    // ==========================================
    // RESPOSTA
    // ==========================================

    echo json_encode([
        "success" => true,
        "message" => "Manutenção HVAC salva!"
    ]);

} catch (Throwable $e) {

    http_response_code(400);

    echo json_encode([
        "success" => false,
        "message" => $e->getMessage()
    ]);
}
?>
