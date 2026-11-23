<?php
header('Content-Type: application/json; charset=utf-8');
session_start();

if (!isset($_SESSION['usuario_id']) || ($_SESSION['nivel_acesso'] ?? '') !== 'admin') {
    http_response_code(403);
    echo json_encode(['sucesso' => false, 'erro' => 'Apenas administradores podem editar a programação.']);
    exit;
}

require_once __DIR__ . '/conexao.php';
require_once __DIR__ . '/log.php';

try {
    $dados = json_decode(file_get_contents('php://input'), true);
    $ids = array_values(array_unique(array_filter(array_map('intval', $dados['ids'] ?? []), static fn($id) => $id > 0)));
    if (!$ids) throw new InvalidArgumentException('Selecione ao menos uma manutenção.');

    $sets = [];
    $params = [];
    if (array_key_exists('prioridade', $dados)) {
        if (!in_array((string)$dados['prioridade'], ['0', '1'], true)) throw new InvalidArgumentException('Prioridade inválida.');
        $sets[] = 'prioridade = ?';
        $params[] = (int)$dados['prioridade'];
    }
    if (array_key_exists('replay', $dados)) {
        if (!in_array((string)$dados['replay'], ['0', '1'], true)) throw new InvalidArgumentException('Replay inválido.');
        $sets[] = 'replay = ?';
        $params[] = (int)$dados['replay'];
    }
    if (array_key_exists('checkout', $dados)) {
        $checkout = $dados['checkout'];
        if ($checkout !== null && $checkout !== '') {
            $data = DateTime::createFromFormat('!Y-m-d', (string)$checkout);
            if (!$data || $data->format('Y-m-d') !== $checkout) throw new InvalidArgumentException('Checkout inválido.');
        }
        $sets[] = 'checkout = ?';
        $params[] = $checkout ?: null;
    }
    if (array_key_exists('lembrete', $dados)) {
        $lembrete = $dados['lembrete'];
        if ($lembrete !== null && $lembrete !== '' && !preg_match('/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/', (string)$lembrete)) {
            throw new InvalidArgumentException('Alerta inválido.');
        }
        $sets[] = 'lembrete = ?';
        $params[] = $lembrete ?: null;
        $sets[] = 'lembrete_proximo = NULL';
        $sets[] = 'lembrete_silenciado = 0';
        $sets[] = 'lembrete_ultima_interacao = NULL';
        $sets[] = 'lembrete_ultima_acao = NULL';
    }
    if (!$sets) throw new InvalidArgumentException('Nenhuma opção foi selecionada para alteração.');

    $placeholders = implode(',', array_fill(0, count($ids), '?'));
    $pdo->beginTransaction();
    $stmt = $pdo->prepare('UPDATE manutencoes SET ' . implode(', ', $sets) . " WHERE id IN ($placeholders)");
    $stmt->execute(array_merge($params, $ids));
    registrarLog($pdo, $_SESSION['usuario_id'], $_SESSION['usuario_nome'] ?? 'Desconhecido', 'UPDATE', 'Manutenções', 'editou a programação de ' . count($ids) . ' manutenção(ões).');
    $pdo->commit();
    echo json_encode(['sucesso' => true]);
} catch (Throwable $e) {
    if (isset($pdo) && $pdo->inTransaction()) $pdo->rollBack();
    error_log('Erro ao editar programação das manutenções: ' . $e->getMessage());
    http_response_code($e instanceof InvalidArgumentException ? 400 : 500);
    echo json_encode(['sucesso' => false, 'erro' => $e->getMessage()]);
}
