<?php
if (session_status() !== PHP_SESSION_ACTIVE) session_start();
header('Content-Type: application/json; charset=utf-8');
require __DIR__ . '/conexao.php';
require_once __DIR__ . '/garantir_usuario_quartos.php';

function responderEdicaoSubitem(int $status, array $dados): void {
    http_response_code($status);
    echo json_encode($dados, JSON_UNESCAPED_UNICODE);
    exit;
}

if (empty($_SESSION['usuario_id'])) {
    responderEdicaoSubitem(401, ['sucesso' => false, 'mensagem' => 'Sessão expirada. Entre novamente.']);
}
if (($_SESSION['nivel_acesso'] ?? '') !== 'admin' && ($_SESSION['usuario_nome'] ?? '') !== 'Wagner Cardoso') {
    responderEdicaoSubitem(403, ['sucesso' => false, 'mensagem' => 'Você não tem permissão para editar este subitem.']);
}

try {
    garantirColunaUsuarioQuartos($pdo);
    $entrada = json_decode(file_get_contents('php://input'), true) ?: [];
    $id = filter_var($entrada['id'] ?? null, FILTER_VALIDATE_INT);
    $campo = (string)($entrada['campo'] ?? '');
    $valor = trim((string)($entrada['valor'] ?? ''));
    if (!in_array($campo, ['status', 'observacoes', 'pintura', 'quantidade_funcionando', 'marca', 'modelo', 'tamanho', 'unidades', 'medidas'], true)) {
        responderEdicaoSubitem(400, ['sucesso' => false, 'mensagem' => 'Subitem ou campo inválido.']);
    }
    if ($campo === 'status' && !in_array($valor, ['novo', 'bom', 'ruim', 'manutencao', 'n/a'], true)) {
        responderEdicaoSubitem(422, ['sucesso' => false, 'mensagem' => 'Status inválido.']);
    }

    if ($campo === 'pintura' && !in_array($valor, ['', 'sim', 'nao', 'bom', 'ruim'], true)) {
        responderEdicaoSubitem(422, ['sucesso' => false, 'mensagem' => 'Selecione Bom, Ruim ou N/A para pintura.']);
    }
    if ($campo === 'quantidade_funcionando' && (!ctype_digit($valor) || (int)$valor > 8)) {
        responderEdicaoSubitem(422, ['sucesso' => false, 'mensagem' => 'Informe uma quantidade entre 0 e 8.']);
    }
    if ($campo === 'unidades' && (!ctype_digit($valor) || (int)$valor > 50)) {
        responderEdicaoSubitem(422, ['sucesso' => false, 'mensagem' => 'Informe uma quantidade válida.']);
    }
    $tamanhoValor = function_exists('mb_strlen') ? mb_strlen($valor, 'UTF-8') : strlen($valor);
    if (in_array($campo, ['marca', 'modelo', 'tamanho'], true) && $tamanhoValor > 150) {
        responderEdicaoSubitem(422, ['sucesso' => false, 'mensagem' => 'O campo pode ter no máximo 150 caracteres.']);
    }
    if ($id && $campo === 'status') {
        $verificar = $pdo->prepare('SELECT local, item_type, subitem FROM quartos_itens WHERE id = ?');
        $verificar->execute([$id]);
        $subitemAtual = $verificar->fetch(PDO::FETCH_ASSOC);
        $tiposAutomaticos = ['quarto' => ['porta', 'parede', 'janelas', 'piso', 'teto'], 'casa_banho' => ['porta', 'paredes', 'janela', 'piso', 'teto']];
        if ($subitemAtual && trim((string)$subitemAtual['subitem']) === 'condicoes' && in_array($subitemAtual['item_type'], $tiposAutomaticos[$subitemAtual['local']] ?? [], true)) {
            responderEdicaoSubitem(422, ['sucesso' => false, 'mensagem' => 'O status das condições gerais é calculado automaticamente.']);
        }
    }
    if (!$id) {
        $identificador = is_array($entrada['identificador'] ?? null) ? $entrada['identificador'] : [];
        $quartoId = filter_var($identificador['quarto_id'] ?? null, FILTER_VALIDATE_INT);
        $local = trim((string)($identificador['local'] ?? ''));
        $itemType = trim((string)($identificador['item_type'] ?? ''));
        $subitem = trim((string)($identificador['subitem'] ?? ''));
        $tiposAutomaticos = ['quarto' => ['porta', 'parede', 'janelas', 'piso', 'teto'], 'casa_banho' => ['porta', 'paredes', 'janela', 'piso', 'teto']];
        $edicaoStatusInternoMovel = $local === 'quarto' && $itemType === 'moveis' && in_array($subitem, ['controle', 'pilhas', 'colchao'], true) && $campo === 'status';
        $identidadeComplementar = "{$local}|{$itemType}|{$subitem}";
        $camposComplementares = [
            'quarto|moveis|cabides' => ['status', 'unidades', 'observacoes'],
            'quarto|piso|carpete' => ['status', 'observacoes'],
            'casa_banho|piso|rejunte' => ['status', 'observacoes'],
            'casa_banho|porta|dobradicas' => ['status', 'observacoes']
        ];
        $edicaoComplementar = in_array($campo, $camposComplementares[$identidadeComplementar] ?? [], true);
        $mapaLocaisNaoQuartos = require __DIR__ . '/mapa_locais_status.php';
        $tiposLocaisGerais = ['porta', 'paredes', 'luzes', 'piso', 'teto', 'tomadas'];
        if (isset($mapaLocaisNaoQuartos[$quartoId])) {
            $tiposLocaisGerais = array_merge($tiposLocaisGerais, $mapaLocaisNaoQuartos[$quartoId]['extras'] ?? []);
        }
        $edicaoLocalGeral = isset($mapaLocaisNaoQuartos[$quartoId])
            && $mapaLocaisNaoQuartos[$quartoId]['slug'] === $local
            && in_array($itemType, $tiposLocaisGerais, true)
            && $subitem === 'estado'
            && in_array($campo, ['status', 'pintura'], true);
        $edicaoCondicoes = in_array($itemType, $tiposAutomaticos[$local] ?? [], true) && $subitem === 'condicoes' && in_array($campo, ['pintura', 'observacoes'], true);
        if (!$quartoId || (!$edicaoStatusInternoMovel && !$edicaoComplementar && !$edicaoLocalGeral && !$edicaoCondicoes)) {
            responderEdicaoSubitem(400, ['sucesso' => false, 'mensagem' => 'Identificação do subitem invÃ¡lida.']);
        }
        $buscar = $pdo->prepare("SELECT id FROM quartos_itens WHERE quarto_id = ? AND local = ? AND item_type = ? AND COALESCE(NULLIF(TRIM(subitem), ''), '') = ? LIMIT 1");
        $buscar->execute([$quartoId, $local, $itemType, $subitem]);
        $id = (int)($buscar->fetchColumn() ?: 0);
        if (!$id) {
            if ($edicaoStatusInternoMovel || $edicaoComplementar || $edicaoLocalGeral) {
                $statusNovo = $campo === 'status' ? $valor : 'n/a';
                $unidadesNovo = $campo === 'unidades' ? (int)$valor : null;
                $observacoesNovo = $campo === 'observacoes' ? $valor : '';
                $pinturaNova = $campo === 'pintura' ? $valor : null;
                $inserir = $pdo->prepare("INSERT INTO quartos_itens (quarto_id, local, item_type, subitem, status, pintura, unidades, observacoes, data_registro, usuario_nome) VALUES (?, ?, ?, ?, ?, ?, ?, ?, NOW(), ?)");
                $inserir->execute([$quartoId, $local, $itemType, $subitem, $statusNovo, $pinturaNova, $unidadesNovo, $observacoesNovo, $_SESSION['usuario_nome'] ?? 'Desconhecido']);
                responderEdicaoSubitem(200, ['sucesso' => true, 'mensagem' => 'Estado atualizado.', 'id' => (int)$pdo->lastInsertId()]);
            }
            $pintura = $campo === 'pintura' && $valor !== '' ? $valor : null;
            $observacoes = $campo === 'observacoes' ? $valor : '';
            $inserir = $pdo->prepare("INSERT INTO quartos_itens (quarto_id, local, item_type, subitem, status, pintura, observacoes, data_registro, usuario_nome) VALUES (?, ?, ?, ?, 'N/A', ?, ?, NOW(), ?)");
            $inserir->execute([$quartoId, $local, $itemType, $subitem, $pintura, $observacoes, $_SESSION['usuario_nome'] ?? 'Desconhecido']);
            responderEdicaoSubitem(200, ['sucesso' => true, 'mensagem' => 'Subitem atualizado.', 'id' => (int)$pdo->lastInsertId()]);
        }
    }

    $valorPersistido = in_array($campo, ['quantidade_funcionando', 'unidades'], true) ? (int)$valor : ($campo === 'pintura' && $valor === '' ? null : $valor);
    $stmt = $pdo->prepare("UPDATE quartos_itens SET {$campo} = ?, data_registro = NOW(), usuario_nome = ? WHERE id = ?");
    $stmt->execute([$valorPersistido, $_SESSION['usuario_nome'] ?? 'Desconhecido', $id]);
    if ($stmt->rowCount() === 0) {
        $check = $pdo->prepare('SELECT id FROM quartos_itens WHERE id = ?');
        $check->execute([$id]);
        if (!$check->fetchColumn()) responderEdicaoSubitem(404, ['sucesso' => false, 'mensagem' => 'Subitem não encontrado.']);
    }

    responderEdicaoSubitem(200, ['sucesso' => true, 'mensagem' => 'Subitem atualizado.']);
} catch (Throwable $erro) {
    error_log('Erro ao editar subitem de quarto: ' . $erro->getMessage());
    responderEdicaoSubitem(500, ['sucesso' => false, 'mensagem' => 'Não foi possível atualizar o subitem.']);
}
