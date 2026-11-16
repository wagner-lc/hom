<?php
header('Content-Type: application/json; charset=utf-8');
require_once __DIR__ . '/conexao.php';
require_once __DIR__ . '/garantir_colunas_fast.php';
session_start();

if (empty($_SESSION['usuario_id'])) {
    http_response_code(401);
    echo json_encode(['success' => false, 'message' => 'Sessão expirada.']);
    exit;
}

function normalizarDataRecado(string $valor, bool $comHora = false): ?string
{
    $valor = trim($valor);
    if ($valor === '' || $valor === '—') return null;
    if ($comHora) {
        $valor = str_replace('T', ' ', $valor);
        if (preg_match('/^(\d{2})\/(\d{2})\/(\d{4})\s+(\d{2}):(\d{2})$/', $valor, $partes)) {
            $valor = "$partes[3]-$partes[2]-$partes[1] $partes[4]:$partes[5]:00";
        } elseif (preg_match('/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}$/', $valor)) {
            $valor .= ':00';
        }
        if (!preg_match('/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/', $valor)) throw new InvalidArgumentException('Informe o lembrete como DD/MM/AAAA HH:MM.');
        return $valor;
    }
    if (preg_match('/^(\d{2})\/(\d{2})\/(\d{4})$/', $valor, $partes)) $valor = "$partes[3]-$partes[2]-$partes[1]";
    if (!preg_match('/^\d{4}-\d{2}-\d{2}$/', $valor)) throw new InvalidArgumentException('Data inválida.');
    return $valor;
}

try {
    garantirColunasFast($pdo);
    $dados = json_decode(file_get_contents('php://input'), true);
    $alteracoes = $dados['alteracoes'] ?? [];
    if (!is_array($alteracoes) || !$alteracoes) throw new InvalidArgumentException('Nenhuma alteração recebida.');

    $permitidas = ['data' => 'data_recado', 'local' => 'local', 'recado' => 'recado', 'checkout' => 'checkout', 'lembrete' => 'lembrete'];
    $atualizadas = 0;
    foreach ($alteracoes as $alteracao) {
        $id = filter_var($alteracao['id'] ?? null, FILTER_VALIDATE_INT);
        $coluna = $alteracao['coluna'] ?? '';
        if (!$id || !isset($permitidas[$coluna])) continue;
        $valor = (string)($alteracao['valor'] ?? '');
        if ($coluna === 'data' || $coluna === 'checkout') $valor = normalizarDataRecado($valor);
        if ($coluna === 'lembrete') $valor = normalizarDataRecado($valor, true);
        if ($coluna === 'local' && trim($valor) === '') throw new InvalidArgumentException('O local não pode ficar vazio.');
        if ($coluna === 'recado' && trim($valor) === '') throw new InvalidArgumentException('O recado não pode ficar vazio.');

        if ($coluna === 'lembrete') {
            $sql = 'UPDATE fast_recados SET lembrete = :valor, lembrete_proximo = NULL, lembrete_silenciado = 0, lembrete_ultima_interacao = NULL, lembrete_ultima_acao = NULL WHERE id = :id';
        } else {
            $campo = $permitidas[$coluna];
            $sql = "UPDATE fast_recados SET `$campo` = :valor WHERE id = :id";
        }
        $stmt = $pdo->prepare($sql);
        $stmt->execute([':valor' => $valor, ':id' => $id]);
        $atualizadas += $stmt->rowCount();
    }

    echo json_encode(['success' => true, 'message' => 'Recado atualizado.']);
} catch (InvalidArgumentException $erro) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => $erro->getMessage()], JSON_UNESCAPED_UNICODE);
} catch (Throwable $erro) {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Não foi possível atualizar o recado.']);
}
