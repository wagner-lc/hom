<?php
header('Content-Type: application/json; charset=utf-8');
require_once __DIR__ . '/conexao.php';
require_once __DIR__ . '/garantir_colunas_lembrete.php';
require_once __DIR__ . '/garantir_colunas_fast.php';
session_start();

if (empty($_SESSION['usuario_id'])) {
    http_response_code(401);
    echo json_encode(['sucesso' => false, 'erro' => 'Sessão expirada.']);
    exit;
}

$id = filter_input(INPUT_POST, 'id', FILTER_VALIDATE_INT) ?: 0;
$acao = $_POST['acao'] ?? '';
$tipo = $_POST['tipo'] ?? 'manutencao';

if ($id <= 0 || !in_array($tipo, ['manutencao', 'recado'], true) || !in_array($acao, ['silenciar', 'resolvido', 'ignorado', 'adiar5', 'amanha'], true)) {
    http_response_code(400);
    echo json_encode(['sucesso' => false, 'erro' => 'Parâmetros inválidos.']);
    exit;
}

try {
    if ($tipo === 'recado') {
        garantirColunasFast($pdo);
        $tabela = 'fast_recados';
        $rotuloResolvido = 'Lido';
    } else {
        garantirColunasLembrete($pdo);
        $tabela = 'manutencoes';
        $rotuloResolvido = 'Resolvido';
    }

    $rotulo = match ($acao) {
        'silenciar', 'resolvido' => $rotuloResolvido,
        'ignorado' => 'Ignorado',
        'adiar5' => 'Adiado 5 min',
        'amanha' => 'Adiado amanhã',
    };
    $sqlAcoes = [
        'silenciar' => "UPDATE `$tabela` SET lembrete_silenciado = 1, lembrete_ultima_interacao = NOW(), lembrete_ultima_acao = :acao WHERE id = :id",
        'resolvido' => "UPDATE `$tabela` SET lembrete_silenciado = 1, lembrete_ultima_interacao = NOW(), lembrete_ultima_acao = :acao WHERE id = :id",
        'ignorado' => "UPDATE `$tabela` SET lembrete_silenciado = 1, lembrete_ultima_interacao = NOW(), lembrete_ultima_acao = :acao WHERE id = :id",
        'adiar5' => "UPDATE `$tabela` SET lembrete_proximo = DATE_ADD(NOW(), INTERVAL 5 MINUTE), lembrete_silenciado = 0, lembrete_ultima_interacao = NOW(), lembrete_ultima_acao = :acao WHERE id = :id",
        'amanha' => "UPDATE `$tabela` SET lembrete_proximo = DATE_ADD(lembrete, INTERVAL (FLOOR(GREATEST(TIMESTAMPDIFF(SECOND, lembrete, NOW()), 0) / 86400) + 1) DAY), lembrete_silenciado = 0, lembrete_ultima_interacao = NOW(), lembrete_ultima_acao = :acao WHERE id = :id AND lembrete IS NOT NULL",
    ];
    $sql = $sqlAcoes[$acao];
    $atualizar = $pdo->prepare($sql);
    $atualizar->execute([':acao' => $rotulo, ':id' => $id]);

    if ($atualizar->rowCount() === 0) {
        $existe = $pdo->prepare("SELECT id FROM `$tabela` WHERE id = :id LIMIT 1");
        $existe->execute([':id' => $id]);
        if (!$existe->fetchColumn()) {
            http_response_code(404);
            echo json_encode(['sucesso' => false, 'erro' => 'Manutenção não encontrada.']);
            exit;
        }
    }

    $camposRecado = $tipo === 'recado' ? ', local, recado' : ', local, problema';
    $consulta = $pdo->prepare("SELECT id$camposRecado, lembrete, lembrete_proximo, lembrete_silenciado, lembrete_ultima_interacao, lembrete_ultima_acao FROM `$tabela` WHERE id = :id LIMIT 1");
    $consulta->execute([':id' => $id]);
    echo json_encode(['sucesso' => true, 'manutencao' => $consulta->fetch(PDO::FETCH_ASSOC)], JSON_UNESCAPED_UNICODE);
} catch (Throwable $erro) {
    http_response_code(500);
    echo json_encode(['sucesso' => false, 'erro' => 'Não foi possível atualizar o lembrete.']);
}
