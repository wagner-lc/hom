<?php
ini_set('display_errors', 1);
error_reporting(E_ALL);

header('Content-Type: application/json');
require_once __DIR__ . '/conexao.php';

$data = json_decode(file_get_contents("php://input"), true);

if (!isset($data['id'])) {
    echo json_encode(["sucesso" => false, "erro" => "ID inválido"]);
    exit;
}

$id = (int)$data['id'];

try {
    // 🔎 Buscar manutenção atual
    $stmt = $pdo->prepare("SELECT * FROM manutencoes WHERE id = ?");
    $stmt->execute([$id]);
    $m = $stmt->fetch(PDO::FETCH_ASSOC);

    if (!$m) {
        echo json_encode(["sucesso" => false, "erro" => "Não encontrada"]);
        exit;
    }

    // ✅ 1. FINALIZA a atual
    $stmt = $pdo->prepare("UPDATE manutencoes SET status = 'finalizada' WHERE id = ?");
    $stmt->execute([$id]);

    // ✅ 2. CRIA nova para amanhã
    $novaData = date('Y-m-d', strtotime('+1 day'));

    $stmt = $pdo->prepare("
        INSERT INTO manutencoes 
        (data, local, problema, tipo, observacoes, status, imagem, usuario_nome, replay)
        VALUES (?, ?, ?, ?, ?, 'pendente', ?, ?, ?)
    ");

    $stmt->execute([
        $novaData,
        $m['local'],
        $m['problema'],
        $m['tipo'],
        $m['observacoes'],
        $m['imagem'],
        $m['usuario_nome'],
        $m['replay']
    ]);

    echo json_encode(["sucesso" => true]);

} catch (PDOException $e) {
    echo json_encode(["sucesso" => false, "erro" => $e->getMessage()]);
}