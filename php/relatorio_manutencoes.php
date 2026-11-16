<?php
require_once __DIR__ . '/verifica_login.php';
require_once __DIR__ . '/conexao.php';
require_once __DIR__ . '/relatorios_helpers.php';
require_once __DIR__ . '/includes/gerador_narrativa.php';

header('Content-Type: application/json; charset=utf-8');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    responderJsonRelatorio(405, ['success' => false, 'erro' => 'Método não permitido.']);
}

$inicio = trim((string) ($_POST['data_inicio'] ?? ''));
$fim = trim((string) ($_POST['data_fim'] ?? ''));
$formato = trim((string) ($_POST['formato'] ?? ''));
validarPeriodoRelatorio($inicio, $fim);
if (!in_array($formato, ['simples', 'detalhado'], true)) {
    responderJsonRelatorio(422, ['success' => false, 'erro' => 'Selecione um formato de relatório válido.']);
}

try {
    $ignorarTarefas = !empty($_POST['ignorar_tarefas']);
    $sql =
        'SELECT *
         FROM manutencoes
         WHERE data BETWEEN :inicio AND :fim';
    if ($ignorarTarefas) {
        $sql .= " AND NOT (LOWER(TRIM(COALESCE(problema, ''))) LIKE '%tarefas de manutenção%' OR LOWER(TRIM(COALESCE(tipo, ''))) LIKE '%tarefas de manutenção%')";
    }
    $sql .= ' ORDER BY data ASC, id ASC';
    $consulta = $pdo->prepare($sql);
    $consulta->execute([':inicio' => $inicio, ':fim' => $fim]);
    $registros = $consulta->fetchAll(PDO::FETCH_ASSOC);

    $pendentes = 0;
    $finalizadas = 0;
    foreach ($registros as &$registro) {
        $status = strtolower(trim((string) ($registro['status'] ?? '')));
        if ($status === 'pendente') $pendentes++;
        if ($status === 'finalizada') $finalizadas++;

        $registro['imagem'] = caminhoImagemRelatorioValido($registro['imagem'] ?? null);
        $programacao = [];
        if (!empty($registro['checkout'])) $programacao[] = 'Checkout: ' . date('d/m/Y', strtotime((string) $registro['checkout']));
        $lembrete = $registro['lembrete_proximo'] ?? $registro['lembrete'] ?? null;
        if (!empty($lembrete)) $programacao[] = 'Lembrete: ' . date('d/m/Y H:i', strtotime((string) $lembrete));
        if (!empty($registro['lembrete_ultima_interacao']) && !empty($registro['lembrete_ultima_acao'])) {
            $programacao[] = 'Última interação: ' . date('d/m/Y H:i', strtotime((string) $registro['lembrete_ultima_interacao'])) . ' — ' . $registro['lembrete_ultima_acao'];
        }
        if (!empty($registro['replay'])) $programacao[] = 'Replay';
        if (!empty($registro['prioridade'])) $programacao[] = 'Prioridade';
        $registro['programacao'] = implode(' · ', $programacao);
    }
    unset($registro);

    $narrativa = [];
    if ($formato === 'detalhado' && $registros) {
        $narrativa = gerarNarrativaRelatorio([
            'modulo' => 'manutenções',
            'inicio' => $inicio,
            'fim' => $fim,
            'registros' => $registros,
            'rotulo_total' => 'registros de manutenção',
            'prefixo_categorias' => 'Quanto ao status, constam ',
            'encerramento' => 'O conjunto documenta os status e as informações associados às manutenções registradas no período.',
            'categorias' => [
                ['quantidade' => $pendentes, 'texto' => 'manutenções pendentes'],
                ['quantidade' => $finalizadas, 'texto' => 'manutenções finalizadas'],
            ],
            'campos' => [
                'local' => 'local',
                'rotulo_local' => 'local',
                'assunto' => 'problema',
                'rotulo_assunto' => 'problema',
                'observacao' => 'observacoes',
                'anexo' => 'imagem',
                'responsaveis' => [
                    ['campo' => 'usuario_nome', 'rotulo' => 'Usuário com mais registros'],
                ],
            ],
        ]);
    }

    $colunas = [
        ['campo' => 'data', 'rotulo' => 'Data', 'formato' => 'data'],
        ['campo' => 'local', 'rotulo' => 'Local'],
        ['campo' => 'problema', 'rotulo' => 'Problema'],
        ['campo' => 'tipo', 'rotulo' => 'Manutenção'],
        ['campo' => 'observacoes', 'rotulo' => 'Observações'],
        ['campo' => 'programacao', 'rotulo' => 'Programação'],
        ['campo' => 'imagem', 'rotulo' => 'Anexo', 'formato' => 'imagem'],
        ['campo' => 'usuario_nome', 'rotulo' => 'Usuário'],
    ];

    responderJsonRelatorio(200, [
        'success' => true,
        'modulo' => 'manutencoes',
        'formato' => $formato,
        'periodo' => ['inicio' => $inicio, 'fim' => $fim],
        'colunas' => $colunas,
        'indicadores' => ['total' => count($registros), 'pendentes' => $pendentes, 'finalizadas' => $finalizadas],
        'narrativa' => $narrativa,
        'dados' => $registros,
    ]);
} catch (Throwable $erro) {
    error_log('GatMan: erro ao gerar relatório de manutenções: ' . $erro->getMessage());
    responderJsonRelatorio(500, ['success' => false, 'erro' => 'Não foi possível gerar o relatório. Tente novamente.']);
}
