<?php
// Mostrar erros para debug
ini_set('display_errors', 1);
ini_set('display_startup_errors', 1);
error_reporting(E_ALL);

header('Content-Type: application/json');
require_once __DIR__ . '/conexao.php';

$data = json_decode(file_get_contents("php://input"), true);

if (isset($data['id']) && isset($data['novoStatus'])) {
    $id = (int)$data['id'];
    $novoStatus = trim($data['novoStatus']);

try {
    // 1. Buscar manutenção atual
    $stmt = $pdo->prepare("SELECT * FROM manutencoes WHERE id = ?");
    $stmt->execute([$id]);
    $manut = $stmt->fetch(PDO::FETCH_ASSOC);

    if (!$manut) {
        echo json_encode(["sucesso" => false, "erro" => "Manutenção não encontrada"]);
        exit;
    }

    // 2. SE FOR REPLAY
    if (!empty($data['replay']) && $manut['replay'] == 1) {

        // 🔁 CLONA PARA O DIA SEGUINTE
        $novaData = date('Y-m-d', strtotime('+1 day'));

        $stmt = $pdo->prepare("
            INSERT INTO manutencoes 
            (data, local, problema, tipo, observacoes, status, imagem, usuario_nome, replay)
            VALUES (?, ?, ?, ?, ?, 'pendente', ?, ?, ?)
        ");

        $stmt->execute([
            $novaData,
            $manut['local'],
            $manut['problema'],
            $manut['tipo'],
            $manut['observacoes'],
            $manut['imagem'],
            $manut['usuario_nome'],
            $manut['replay']
        ]);

        // ✅ MUITO IMPORTANTE → FINALIZA O ORIGINAL
        $stmt = $pdo->prepare("UPDATE manutencoes SET status = 'finalizada' WHERE id = ?");
        $stmt->execute([$id]);

    } else {
        // fluxo normal (sem replay)
        $stmt = $pdo->prepare("UPDATE manutencoes SET status = ? WHERE id = ?");
        $stmt->execute([$novoStatus, $id]);
    }

    echo json_encode(["sucesso" => true]);

} catch (PDOException $e) {
    echo json_encode(["sucesso" => false, "erro" => $e->getMessage()]);
}
} else {
    echo json_encode(["sucesso" => false, "erro" => "Dados incompletos"]);
    exit();
}