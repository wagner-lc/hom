<?php
if (session_status() !== PHP_SESSION_ACTIVE) {
    session_start();
}
header('Content-Type: application/json; charset=utf-8');

if (($_SESSION['nivel_acesso'] ?? '') !== 'admin') {
    http_response_code(403);
    echo json_encode(['status' => 'erro', 'msg' => 'Apenas administradores podem alterar a galeria.'], JSON_UNESCAPED_UNICODE);
    exit;
}

require_once __DIR__ . '/conexao.php';
require_once __DIR__ . '/log.php';

$arquivosCriados = [];

function responderGaleria(string $status, string $mensagem, int $codigo = 200): void
{
    http_response_code($codigo);
    echo json_encode(['status' => $status, 'msg' => $mensagem], JSON_UNESCAPED_UNICODE);
}

function salvarFotoGaleria(string $campo, string $prefixo, string $diretorio): ?string
{
    if (!isset($_FILES[$campo]) || $_FILES[$campo]['error'] === UPLOAD_ERR_NO_FILE) {
        return null;
    }
    if ($_FILES[$campo]['error'] !== UPLOAD_ERR_OK || !is_uploaded_file($_FILES[$campo]['tmp_name'])) {
        throw new RuntimeException("Falha no envio da foto {$prefixo}.");
    }

    $arquivo = $_FILES[$campo];
    if ($arquivo['size'] < 1 || $arquivo['size'] > 10 * 1024 * 1024) {
        throw new InvalidArgumentException("A foto {$prefixo} deve ter até 10 MB.");
    }

    $info = @getimagesize($arquivo['tmp_name']);
    if ($info === false) {
        throw new InvalidArgumentException("O arquivo selecionado para a foto {$prefixo} não é uma imagem válida.");
    }

    $extensoes = [
        'image/jpeg' => 'jpg',
        'image/png' => 'png',
        'image/gif' => 'gif',
        'image/webp' => 'webp'
    ];
    $mime = (new finfo(FILEINFO_MIME_TYPE))->file($arquivo['tmp_name']);
    if (!isset($extensoes[$mime]) || ($info['mime'] ?? '') !== $mime) {
        throw new InvalidArgumentException("Formato não suportado para a foto {$prefixo}. Use JPG, PNG, GIF ou WebP.");
    }

    $nome = $prefixo . '_' . bin2hex(random_bytes(12)) . '.' . $extensoes[$mime];
    $destino = $diretorio . $nome;
    if (!move_uploaded_file($arquivo['tmp_name'], $destino)) {
        throw new RuntimeException("Não foi possível salvar a foto {$prefixo}.");
    }
    return $nome;
}

try {
    $titulo = trim($_POST['titulo'] ?? '');
    $data = trim($_POST['data'] ?? '');
    $descricao = trim($_POST['descricao'] ?? '');
    $id = filter_var($_POST['id'] ?? null, FILTER_VALIDATE_INT, ['options' => ['min_range' => 1]]) ?: null;

    if ($titulo === '' || !preg_match('/^\d{4}-\d{2}-\d{2}$/', $data)) {
        responderGaleria('erro', 'Informe um título e uma data válida.', 422);
        exit;
    }
    if (!$id && (empty($_FILES['fotoAntes']['name']) || empty($_FILES['fotoDepois']['name']))) {
        responderGaleria('erro', 'As duas fotos são obrigatórias para um novo item.', 422);
        exit;
    }

    $diretorio = __DIR__ . '/../imagens/galeria/';
    if (!is_dir($diretorio) && !mkdir($diretorio, 0755, true) && !is_dir($diretorio)) {
        throw new RuntimeException('Não foi possível preparar a pasta da galeria.');
    }

    $registroAtual = null;
    if ($id) {
        $stmt = $pdo->prepare('SELECT id, titulo, foto_antes, foto_depois FROM galeria WHERE id = ?');
        $stmt->execute([$id]);
        $registroAtual = $stmt->fetch(PDO::FETCH_ASSOC);
        if (!$registroAtual) {
            responderGaleria('erro', 'Item não encontrado.', 404);
            exit;
        }
    }

    $fotoAntes = salvarFotoGaleria('fotoAntes', 'antes', $diretorio);
    if ($fotoAntes) $arquivosCriados[] = $diretorio . $fotoAntes;
    $fotoDepois = salvarFotoGaleria('fotoDepois', 'depois', $diretorio);
    if ($fotoDepois) $arquivosCriados[] = $diretorio . $fotoDepois;

    if (!$id && (!$fotoAntes || !$fotoDepois)) {
        throw new RuntimeException('As duas fotos são obrigatórias para um novo item.');
    }

    if ($id) {
        $fotoAntesFinal = $fotoAntes ?: $registroAtual['foto_antes'];
        $fotoDepoisFinal = $fotoDepois ?: $registroAtual['foto_depois'];
        $stmt = $pdo->prepare('UPDATE galeria SET titulo = ?, data = ?, descricao = ?, foto_antes = ?, foto_depois = ? WHERE id = ?');
        $stmt->execute([$titulo, $data, $descricao, $fotoAntesFinal, $fotoDepoisFinal, $id]);
        $acao = 'UPDATE';
        $descricaoLog = "editou o item {$titulo} na galeria.";
        foreach ([[$fotoAntes, $registroAtual['foto_antes']], [$fotoDepois, $registroAtual['foto_depois']]] as [$novo, $antigo]) {
            if ($novo && $antigo) {
                $caminhoAntigo = $diretorio . basename($antigo);
                if (is_file($caminhoAntigo)) @unlink($caminhoAntigo);
            }
        }
        $mensagem = 'Item atualizado com sucesso.';
    } else {
        $stmt = $pdo->prepare('INSERT INTO galeria (titulo, data, descricao, foto_antes, foto_depois) VALUES (?, ?, ?, ?, ?)');
        $stmt->execute([$titulo, $data, $descricao, $fotoAntes, $fotoDepois]);
        $acao = 'CREATE';
        $descricaoLog = "criou o item {$titulo} na galeria.";
        $mensagem = 'Item adicionado com sucesso.';
    }

    try {
        registrarLog($pdo, $_SESSION['usuario_id'] ?? 0, $_SESSION['usuario_nome'] ?? 'Desconhecido', $acao, 'Galeria', $descricaoLog);
    } catch (Throwable $erroLog) {
        error_log('Não foi possível registar a ação da galeria: ' . $erroLog->getMessage());
    }
    $arquivosCriados = [];
    responderGaleria('sucesso', $mensagem);
} catch (Throwable $erro) {
    foreach ($arquivosCriados as $caminho) {
        if (is_file($caminho)) @unlink($caminho);
    }
    error_log('Erro ao salvar item da galeria: ' . $erro->getMessage());
    responderGaleria(
        'erro',
        $erro instanceof InvalidArgumentException ? $erro->getMessage() : 'Não foi possível salvar o item da galeria.',
        $erro instanceof InvalidArgumentException ? 422 : 500
    );
}
