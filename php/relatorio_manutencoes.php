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
        $total = count($registros);
        $comObservacoes = count(array_filter($registros, static fn(array $r): bool => trim((string) ($r['observacoes'] ?? '')) !== ''));
        $comAnexos = count(array_filter($registros, static fn(array $r): bool => !empty($r['imagem'])));
        $prioritarias = count(array_filter($registros, static fn(array $r): bool => !in_array(strtolower(trim((string) ($r['prioridade'] ?? ''))), ['', '0', 'nao', 'não', 'false'], true)));
        $porData = $registros;
        usort($porData, static fn(array $a, array $b): int => strcmp((string) ($a['data'] ?? ''), (string) ($b['data'] ?? '')));
        $primeiraData = !empty($porData[0]['data']) ? date('d/m/Y', strtotime((string) $porData[0]['data'])) : '—';
        $ultimaData = !empty($porData[count($porData) - 1]['data']) ? date('d/m/Y', strtotime((string) $porData[count($porData) - 1]['data'])) : '—';
        $frequencias = static function (array $itens, string $campo): array {
            $contagem = [];
            foreach ($itens as $item) {
                $valor = trim((string) ($item[$campo] ?? ''));
                if ($valor === '') continue;
                $chave = chaveTextoRelatorio($valor);
                if (!isset($contagem[$chave])) $contagem[$chave] = ['valor' => $valor, 'quantidade' => 0];
                $contagem[$chave]['quantidade']++;
            }
            usort($contagem, static fn(array $a, array $b): int => ($b['quantidade'] <=> $a['quantidade']) ?: strnatcasecmp($a['valor'], $b['valor']));
            return array_slice(array_values($contagem), 0, 3);
        };
        $resumoFrequencias = static function (array $itens): string {
            return implode('; ', array_map(static fn(array $i): string => $i['valor'] . ' (' . $i['quantidade'] . ')', $itens));
        };
        $locais = $resumoFrequencias($frequencias($registros, 'local'));
        $problemas = $resumoFrequencias($frequencias($registros, 'problema'));
        $utilizadores = $resumoFrequencias($frequencias($registros, 'usuario_nome'));
        $situacao = [];
        if ($pendentes) $situacao[] = $pendentes . ' pendentes';
        if ($finalizadas) $situacao[] = $finalizadas . ' finalizadas';
        $outrosEstados = $total - $pendentes - $finalizadas;
        if ($outrosEstados > 0) $situacao[] = $outrosEstados . ' com outro estado ou sem estado indicado';

        $narrativa = [
            ['titulo' => '1. Objetivo e âmbito', 'linhas' => ['Este relatório apresenta a síntese dos registos de manutenção inseridos no GatMan entre ' . date('d/m/Y', strtotime($inicio)) . ' e ' . date('d/m/Y', strtotime($fim)) . ', incluindo o estado, os locais, as descrições e as informações complementares disponíveis.']],
            ['titulo' => '2. Resumo das manutenções', 'linhas' => ['No período de referência foram registados ' . $total . ' pedidos de manutenção. A distribuição por estado é: ' . implode(', ', $situacao) . '.', $prioritarias . ' registos estão assinalados como prioritários.']],
            ['titulo' => '3. Registos ao longo do período', 'linhas' => ['Os registos abrangem o intervalo entre ' . $primeiraData . ' e ' . $ultimaData . '.', $locais !== '' ? 'Os locais com mais registos foram ' . $locais . '.' : 'Não foram indicados locais nos registos do período.', $problemas !== '' ? 'Entre os problemas mais frequentes encontram-se ' . $problemas . '.' : 'Não foram indicadas descrições de problemas nos registos.']],
            ['titulo' => '4. Situação das manutenções', 'linhas' => ['A distribuição apresentada permite acompanhar os pedidos pendentes e as manutenções finalizadas no período. Os restantes estados, quando existentes, são discriminados na tabela de registos detalhados.']],
            ['titulo' => '5. Observações e registos complementares', 'linhas' => [$comObservacoes . ' registos incluem observações e ' . $comAnexos . ' incluem anexo fotográfico.', $utilizadores !== '' ? 'Utilizadores com mais lançamentos: ' . $utilizadores . '.' : 'Não há utilizadores identificados nos registos.']],
            ['titulo' => '6. Síntese do período', 'linhas' => ['Os dados permitem consultar os pedidos de manutenção, acompanhar os respetivos estados e identificar os locais e problemas mais recorrentes no intervalo selecionado.']],
            ['titulo' => 'Registos detalhados', 'linhas' => ['A tabela seguinte apresenta as datas, os locais, os problemas, o tipo de manutenção, as observações, a programação, os anexos e os utilizadores responsáveis pelos lançamentos.']],
        ];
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
