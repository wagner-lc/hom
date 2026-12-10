<?php
if (session_status() !== PHP_SESSION_ACTIVE) session_start();
header('Content-Type: application/json; charset=utf-8');

if (($_SESSION['nivel_acesso'] ?? '') !== 'admin') {
    http_response_code(403);
    echo json_encode(['success' => false, 'message' => 'Apenas administradores podem editar a galeria.'], JSON_UNESCAPED_UNICODE);
    exit;
}

require_once __DIR__ . '/conexao.php';
require_once __DIR__ . '/log.php';

try {
    $entrada = json_decode(file_get_contents('php://input'), true);
    $alteracoes = $entrada['alteracoes'] ?? [];
    if (!is_array($alteracoes) || !$alteracoes) throw new InvalidArgumentException('Nenhuma alteração foi recebida.');

    $colunas = ['data' => 'data', 'titulo' => 'titulo', 'descricao' => 'descricao'];
    $alteradas = [];
    $pdo->beginTransaction();

    foreach ($alteracoes as $alteracao) {
        $id = filter_var($alteracao['id'] ?? null, FILTER_VALIDATE_INT, ['options' => ['min_range' => 1]]);
        $coluna = $alteracao['coluna'] ?? '';
        $valor = trim((string)($alteracao['valor'] ?? ''));
        if (!$id || !isset($colunas[$coluna])) throw new InvalidArgumentException('O item ou campo editado é inválido.');
        if ($coluna === 'titulo' && $valor === '') throw new InvalidArgumentException('O título não pode ficar vazio.');
        $tamanhoTitulo = function_exists('mb_strlen') ? mb_strlen($valor, 'UTF-8') : strlen($valor);
        if ($coluna === 'titulo' && $tamanhoTitulo > 255) throw new InvalidArgumentException('O título pode ter no máximo 255 caracteres.');
        if ($coluna === 'data') {
            $dataValida = DateTime::createFromFormat('!Y-m-d', $valor);
            if (!$dataValida || $dataValida->format('Y-m-d') !== $valor) throw new InvalidArgumentException('Informe uma data válida.');
        }

        $verificar = $pdo->prepare('SELECT id FROM galeria WHERE id = ?');
        $verificar->execute([$id]);
        if (!$verificar->fetchColumn()) throw new RuntimeException('Um dos itens editados não existe mais.');

        $campoBanco = $colunas[$coluna];
        $atualizar = $pdo->prepare("UPDATE galeria SET `$campoBanco` = ? WHERE id = ?");
        $atualizar->execute([$valor, $id]);
        $alteradas[$id] = true;
    }

    foreach (array_keys($alteradas) as $id) {
        registrarLog(
            $pdo,
            $_SESSION['usuario_id'] ?? 0,
            $_SESSION['usuario_nome'] ?? 'Desconhecido',
            'UPDATE',
            'Galeria',
            "editou as informações do item ID {$id} da galeria."
        );
    }
    $pdo->commit();
    echo json_encode(['success' => true, 'message' => 'Alteração salva com sucesso.'], JSON_UNESCAPED_UNICODE);
} catch (Throwable $erro) {
    if ($pdo->inTransaction()) $pdo->rollBack();
    http_response_code($erro instanceof InvalidArgumentException ? 422 : 500);
    error_log('Erro ao editar a galeria: ' . $erro->getMessage());
    echo json_encode(['success' => false, 'message' => $erro instanceof InvalidArgumentException ? $erro->getMessage() : 'Não foi possível editar o item da galeria.'], JSON_UNESCAPED_UNICODE);
}
