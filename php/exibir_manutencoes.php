<?php
header('Content-Type: application/json; charset=utf-8');
require_once __DIR__ . '/conexao.php';
require_once __DIR__ . '/garantir_colunas_lembrete.php';

try {
    garantirColunasLembrete($pdo);
    // Configurar charset da conexão para utf8mb4
    $pdo->exec("SET NAMES 'utf8mb4'");
    $pdo->exec("SET CHARACTER SET utf8mb4");
    
    // Consulta para obter todas as manutenções
    $stmt = $pdo->query("
    SELECT id, data, local, problema, tipo, observacoes, status, imagem, usuario_nome, checkout, lembrete, lembrete_proximo, lembrete_silenciado, lembrete_ultima_interacao, lembrete_ultima_acao, prioridade, replay
    FROM manutencoes 
    ORDER BY 
        prioridade DESC,  -- sobe prioridade pro topo
        data DESC, 
        id DESC
    ");
    $manutencoes = $stmt->fetchAll(PDO::FETCH_ASSOC);

    // Função para garantir a codificação UTF-8
    function ensureUtf8($data) {
        if (is_array($data)) {
            return array_map('ensureUtf8', $data);
        } elseif (is_string($data)) {
            return mb_convert_encoding($data, 'UTF-8', 'UTF-8');
        }
        return $data;
    }

    // Processar os dados
    $pendentes = [];
    $concluidas = [];

$hoje = date('Y-m-d');

foreach ($manutencoes as $manutencao) {

    if ($manutencao['status'] === 'pendente') {

        // 🔥 REGRA INTELIGENTE
        if (
            $manutencao['replay'] == 1 && 
            $manutencao['data'] > $hoje
        ) {
            // 🚫 É replay futuro → NÃO mostra
            continue;
        }

        // ✅ todo resto aparece
        $pendentes[] = $manutencao;

    } else {
        $concluidas[] = $manutencao;
    }
}

    // Retornar os dados com JSON_UNESCAPED_UNICODE
    echo json_encode([
        'success' => true,
        'pendentes' => $pendentes,
        'concluidas' => $concluidas
    ], JSON_UNESCAPED_UNICODE);

} catch (PDOException $e) {
    echo json_encode([
        'success' => false,
        'erro' => $e->getMessage()
    ], JSON_UNESCAPED_UNICODE);
}
