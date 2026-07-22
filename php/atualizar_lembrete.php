<?php
header('Content-Type: application/json; charset=utf-8');
require_once __DIR__ . '/conexao.php'; // espera $pdo configurado

// Opcional: força timezone do PHP para evitar surpresas (ajuste conforme necessário)
date_default_timezone_set('Europe/Lisbon');

$id = isset($_POST['id']) ? (int)$_POST['id'] : 0;
$acao = $_POST['acao'] ?? '';

if ($id <= 0 || !$acao) {
    http_response_code(400);
    echo json_encode(['sucesso' => false, 'erro' => 'Parâmetros inválidos']);
    exit;
}

try {
    if ($acao === 'silenciar') {
        // marca como silenciado (não apaga a data, só impede tocar)
        $sql = "UPDATE manutencoes SET lembrete_silenciado = 1 WHERE id = :id";
        $stmt = $pdo->prepare($sql);
        $stmt->execute([':id' => $id]);

    } elseif ($acao === 'adiar5') {
        // se lembrete NULL, usa NOW()+5min; caso contrário soma 5 minutos ao lembrete atual
        $sql = "
            UPDATE manutencoes
            SET lembrete = CASE WHEN lembrete IS NULL THEN DATE_ADD(NOW(), INTERVAL 5 MINUTE) ELSE DATE_ADD(lembrete, INTERVAL 5 MINUTE) END,
                lembrete_silenciado = 0
            WHERE id = :id
        ";
        $stmt = $pdo->prepare($sql);
        $stmt->execute([':id' => $id]);

    } elseif ($acao === 'amanha') {
        // se lembrete NULL, usa NOW()+1day; caso contrário soma 1 dia ao lembrete atual
        $sql = "
            UPDATE manutencoes
            SET lembrete = CASE WHEN lembrete IS NULL THEN DATE_ADD(NOW(), INTERVAL 1 DAY) ELSE DATE_ADD(lembrete, INTERVAL 1 DAY) END,
                lembrete_silenciado = 0
            WHERE id = :id
        ";
        $stmt = $pdo->prepare($sql);
        $stmt->execute([':id' => $id]);

    } else {
        http_response_code(400);
        echo json_encode(['sucesso' => false, 'erro' => 'Ação inválida']);
        exit;
    }

    // ler o valor atualizado e retornar para o front
    $sel = $pdo->prepare("SELECT id, lembrete, lembrete_silenciado FROM manutencoes WHERE id = :id LIMIT 1");
    $sel->execute([':id' => $id]);
    $row = $sel->fetch(PDO::FETCH_ASSOC);

    echo json_encode(['sucesso' => true, 'manutencao' => $row]);

} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(['sucesso' => false, 'erro' => $e->getMessage()]);
}
