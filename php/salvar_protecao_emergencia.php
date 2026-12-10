<?php
header('Content-Type: application/json; charset=utf-8');
require_once __DIR__ . '/verifica_login.php';
require_once __DIR__ . '/conexao.php';
require_once __DIR__ . '/log.php';
require_once __DIR__ . '/garantir_tabela_protecao_emergencia.php';
$caminhoImagem = null;
try {
    if (($_SESSION['nivel_acesso'] ?? '') !== 'admin') { http_response_code(403); throw new RuntimeException('Apenas administradores podem cadastrar registros.'); }
    garantirTabelaProtecaoEmergencia($pdo);
    $entrada = str_contains($_SERVER['CONTENT_TYPE'] ?? '', 'multipart/form-data')
        ? $_POST
        : (json_decode(file_get_contents('php://input'), true) ?? []);
    $tipo = $entrada['tipo_registro'] ?? '';
    $data = $entrada['data'] ?? date('Y-m-d');
    if (!in_array($tipo, ['inspecao', 'manutencao'], true)) throw new RuntimeException('Tipo de registro inválido.');
    if (!preg_match('/^\d{4}-\d{2}-\d{2}$/', $data)) throw new RuntimeException('Informe uma data válida.');
    $registros = $tipo === 'inspecao'
        ? ($entrada['registros'] ?? [])
        : [$entrada];
    if (!is_array($registros) || count($registros) < 1) throw new RuntimeException('Selecione pelo menos um equipamento.');
    if ($tipo === 'manutencao' && isset($_FILES['imagem']) && $_FILES['imagem']['error'] !== UPLOAD_ERR_NO_FILE) {
        $foto = $_FILES['imagem'];
        if ($foto['error'] !== UPLOAD_ERR_OK || $foto['size'] > 10 * 1024 * 1024) throw new RuntimeException('O anexo deve ter até 10 MB.');
        $mime = (new finfo(FILEINFO_MIME_TYPE))->file($foto['tmp_name']);
        $extensoesPermitidas = ['image/jpeg' => 'jpg', 'image/png' => 'png', 'image/webp' => 'webp'];
        if (!isset($extensoesPermitidas[$mime]) || @getimagesize($foto['tmp_name']) === false) throw new RuntimeException('O anexo precisa ser uma imagem JPG, PNG ou WebP.');
        $pasta = dirname(__DIR__) . '/imagens/protecao_emergencia';
        if (!is_dir($pasta) && !mkdir($pasta, 0755, true) && !is_dir($pasta)) throw new RuntimeException('Não foi possível preparar a pasta de anexos.');
        $nomeArquivo = bin2hex(random_bytes(16)) . '.' . $extensoesPermitidas[$mime];
        if (!move_uploaded_file($foto['tmp_name'], $pasta . '/' . $nomeArquivo)) throw new RuntimeException('Não foi possível guardar o anexo.');
        $caminhoImagem = 'imagens/protecao_emergencia/' . $nomeArquivo;
    }
    $stmt = $pdo->prepare('INSERT INTO seguranca_protecao_registros (tipo_registro, data, equipamento_codigo, edificio, andar, setor, item, status, modelo, observacoes, manutencao, tecnico, usuario, imagem) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)');
    $pdo->beginTransaction();
    foreach ($registros as $registro) {
        if (!is_array($registro)) throw new RuntimeException('Dados do equipamento inválidos.');
        $codigo = trim($registro['equipamento_codigo'] ?? '');
        $edificio = trim($registro['edificio'] ?? '');
        $andar = trim($registro['andar'] ?? '');
        $setor = trim($registro['setor'] ?? '');
        $item = trim($registro['item'] ?? '');
        if (!$codigo || !$edificio || !$andar || !$item) throw new RuntimeException('Selecione um equipamento válido.');
        $status = $tipo === 'inspecao' ? ($registro['status'] ?? '') : null;
        if ($tipo === 'inspecao' && !in_array($status, ['novo', 'bom', 'ruim'], true)) throw new RuntimeException('Estado de inspeção inválido.');
        if ($tipo === 'manutencao' && trim($registro['manutencao'] ?? '') === '') throw new RuntimeException('Descreva o serviço realizado.');
        $stmt->execute([$tipo, $data, $codigo, $edificio, $andar, $setor, $item, $status, trim($registro['modelo'] ?? ''), trim($entrada['observacoes'] ?? ''), trim($registro['manutencao'] ?? ''), trim($registro['tecnico'] ?? ''), $_SESSION['usuario_nome'] ?? 'Desconhecido', $tipo === 'manutencao' ? $caminhoImagem : null]);
        registrarLog($pdo, $_SESSION['usuario_id'] ?? 0, $_SESSION['usuario_nome'] ?? 'Desconhecido', 'CREATE', 'Proteção e emergência', ($tipo === 'inspecao' ? 'registrou uma inspeção de ' : 'registrou uma manutenção de ') . $item . '.');
    }
    $pdo->commit();
    echo json_encode(['success' => true, 'message' => 'Registro(s) salvo(s).'], JSON_UNESCAPED_UNICODE);
} catch (Throwable $erro) {
    if ($pdo->inTransaction()) $pdo->rollBack();
    if ($caminhoImagem && is_file(dirname(__DIR__) . '/' . $caminhoImagem)) @unlink(dirname(__DIR__) . '/' . $caminhoImagem);
    if (http_response_code() < 400) http_response_code(400);
    echo json_encode(['success' => false, 'message' => $erro->getMessage()], JSON_UNESCAPED_UNICODE);
}
