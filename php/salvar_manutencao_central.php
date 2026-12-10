<?php
header('Content-Type: application/json; charset=utf-8');
require_once __DIR__ . '/conexao.php';
require_once __DIR__ . '/log.php';
require_once __DIR__ . '/garantir_tabela_manutencoes_central.php';
session_start();
try {
    if (empty($_SESSION['usuario_id'])) throw new RuntimeException('Sessão expirada.');
    if (($_SESSION['nivel_acesso'] ?? '') !== 'admin') { http_response_code(403); throw new RuntimeException('Apenas administradores podem cadastrar manutenções.'); }
    $data = $_POST['data'] ?? '';
    garantirTabelaManutencoesCentral($pdo);
    $local = trim($_POST['local'] ?? '');
    $manutencao = trim($_POST['manutencao'] ?? '');
    $tecnico = trim($_POST['tecnico'] ?? '');
    $obs = trim($_POST['obs'] ?? '');
    if (!$data) $data = date('Y-m-d');
    if (!$local || !$manutencao || !$tecnico) throw new RuntimeException('Preencha local, manutenção e técnico.');
    $imagem = null;
    if (isset($_FILES['fotoHVAC']) && $_FILES['fotoHVAC']['error'] !== UPLOAD_ERR_NO_FILE) {
        if ($_FILES['fotoHVAC']['error'] !== UPLOAD_ERR_OK || $_FILES['fotoHVAC']['size'] > 10 * 1024 * 1024) throw new RuntimeException('A fotografia deve ter até 10 MB.');
        $mime = (new finfo(FILEINFO_MIME_TYPE))->file($_FILES['fotoHVAC']['tmp_name']);
        $extensoes = ['image/jpeg' => 'jpg', 'image/png' => 'png', 'image/webp' => 'webp'];
        if (!isset($extensoes[$mime]) || @getimagesize($_FILES['fotoHVAC']['tmp_name']) === false) throw new RuntimeException('Formato de imagem inválido.');
        $pasta = dirname(__DIR__) . '/imagens/manutencoes';
        if (!is_dir($pasta) && !mkdir($pasta, 0755, true) && !is_dir($pasta)) throw new RuntimeException('Não foi possível preparar a pasta de imagens.');
        $nomeArquivo = 'central_' . bin2hex(random_bytes(12)) . '.' . $extensoes[$mime];
        if (!move_uploaded_file($_FILES['fotoHVAC']['tmp_name'], $pasta . '/' . $nomeArquivo)) throw new RuntimeException('Não foi possível guardar a fotografia.');
        $imagem = 'imagens/manutencoes/' . $nomeArquivo;
    }
    $stmt = $pdo->prepare("INSERT INTO manutencoes_central (data, local, tecnico, manutencao, usuario, obs, imagem) VALUES (?, ?, ?, ?, ?, ?, ?)");
    $stmt->execute([$data, $local, $tecnico, $manutencao, $_SESSION['usuario_nome'] ?? 'Desconhecido', $obs, $imagem]);
    registrarLog($pdo, $_SESSION['usuario_id'], $_SESSION['usuario_nome'] ?? 'Desconhecido', 'CREATE', 'Manutenções - Central de incêndio', "criou uma manutenção em {$local}.");
    echo json_encode(['success' => true], JSON_UNESCAPED_UNICODE);
} catch (Throwable $erro) {
    if (http_response_code() < 400) http_response_code(400);
    echo json_encode(['success' => false, 'message' => $erro->getMessage()], JSON_UNESCAPED_UNICODE);
}
