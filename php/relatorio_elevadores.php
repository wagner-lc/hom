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
    $consulta = $pdo->prepare(
        'SELECT id, data, tipo, local, motivo, obs, imagem, usuario, tecnico
         FROM elevadores
         WHERE data BETWEEN :inicio AND :fim
         ORDER BY data ASC, id ASC'
    );
    $consulta->execute([':inicio' => $inicio, ':fim' => $fim]);
    $registros = $consulta->fetchAll(PDO::FETCH_ASSOC);
    foreach ($registros as &$registro) {
        $registro['imagem'] = caminhoImagemRelatorioValido($registro['imagem'] ?? null);
    }
    unset($registro);

    $preventivas = 0;
    $corretivas = 0;
    foreach ($registros as $registro) {
        $tipo = strtolower(trim((string) ($registro['tipo'] ?? '')));
        if ($tipo === 'preventiva') $preventivas++;
        if ($tipo === 'corretiva') $corretivas++;
    }

    $narrativa = [];
    if ($formato === 'detalhado' && $registros) {
        $total = count($registros);
        $frequencias = static function (array $itens, string $campo): array {
            $resultado = [];
            foreach ($itens as $item) {
                $valor = trim((string) ($item[$campo] ?? ''));
                if ($valor === '') continue;
                $chave = chaveTextoRelatorio($valor);
                if (!isset($resultado[$chave])) $resultado[$chave] = ['valor' => textoLegivelNarrativa($valor), 'quantidade' => 0];
                $resultado[$chave]['quantidade']++;
            }
            usort($resultado, static fn(array $a, array $b): int => ($b['quantidade'] <=> $a['quantidade']) ?: strnatcasecmp($a['valor'], $b['valor']));
            return array_values($resultado);
        };
        $textoFrequencias = static function (array $itens): string {
            $itens = array_slice($itens, 0, 3);
            return implode('; ', array_map(static fn(array $i): string => $i['valor'] . ' (' . formatarNumeroNarrativa($i['quantidade']) . ')', $itens));
        };
        $tiposPreventivos = array_values(array_filter($registros, static fn(array $r): bool => strtolower(trim((string) ($r['tipo'] ?? ''))) === 'preventiva'));
        $tiposCorretivos = array_values(array_filter($registros, static fn(array $r): bool => strtolower(trim((string) ($r['tipo'] ?? ''))) === 'corretiva'));
        $semTipo = $total - count($tiposPreventivos) - count($tiposCorretivos);
        $percentualPreventivas = $total ? number_format((count($tiposPreventivos) / $total) * 100, 1, ',', '.') . '%' : '0%';
        $percentualCorretivas = $total ? number_format((count($tiposCorretivos) / $total) * 100, 1, ',', '.') . '%' : '0%';
        $locais = $frequencias($registros, 'local');
        $motivos = $frequencias($registros, 'motivo');
        $tecnicos = $frequencias($registros, 'tecnico');
        $utilizadores = $frequencias($registros, 'usuario');
        $observacoes = $frequencias($registros, 'obs');
        $comObservacoes = count(array_filter($registros, static fn(array $r): bool => trim((string) ($r['obs'] ?? '')) !== ''));
        $comAnexos = count(array_filter($registros, static fn(array $r): bool => !empty($r['imagem'])));
        $tecnicoDestaque = $tecnicos[0] ?? null;
        $tiposTexto = [];
        if ($preventivas) $tiposTexto[] = formatarNumeroNarrativa($preventivas) . ' preventivas (' . $percentualPreventivas . ')';
        if ($corretivas) $tiposTexto[] = formatarNumeroNarrativa($corretivas) . ' corretivas (' . $percentualCorretivas . ')';
        if ($semTipo > 0) $tiposTexto[] = formatarNumeroNarrativa($semTipo) . ' sem tipo identificado';
        $narrativa = [
            ['titulo' => '1. Objetivo e âmbito', 'linhas' => ['Este relatório reúne as atividades de manutenção dos elevadores registadas no GatMan entre ' . date('d/m/Y', strtotime($inicio)) . ' e ' . date('d/m/Y', strtotime($fim)), 'A assistência e manutenção dos equipamentos são realizadas pela Enor.']],
            ['titulo' => '2. Resumo das manutenções', 'linhas' => ['No período foram registados ' . formatarNumeroNarrativa($total) . ' serviços de manutenção.', 'Distribuição por tipo: ' . ($tiposTexto ? implode('; ', $tiposTexto) . '.' : 'não há tipos identificados.')]],
            ['titulo' => '3. Manutenções preventivas e corretivas', 'linhas' => ['As intervenções preventivas corresponderam a ' . formatarNumeroNarrativa($preventivas) . ' registos; as corretivas totalizaram ' . formatarNumeroNarrativa($corretivas) . '.', $tiposPreventivos ? 'Locais com intervenções preventivas: ' . $textoFrequencias($frequencias($tiposPreventivos, 'local')) . '.' : 'Não há intervenções preventivas registadas.', $tiposCorretivos ? 'Motivos das intervenções corretivas: ' . $textoFrequencias($frequencias($tiposCorretivos, 'motivo')) . '.' : 'Não há intervenções corretivas registadas.']],
            ['titulo' => '4. Locais e motivos das intervenções', 'linhas' => [$locais ? 'Locais com mais intervenções: ' . $textoFrequencias($locais) . '.' : 'Não há locais identificados nos registos.', $motivos ? 'Motivos registados com maior frequência: ' . $textoFrequencias($motivos) . '.' : 'Não foram registados motivos para as intervenções.']],
            ['titulo' => '5. Técnicos responsáveis', 'linhas' => ['Os registos identificam ' . formatarNumeroNarrativa(count($tecnicos)) . ' técnicos.', $tecnicos ? 'Distribuição das intervenções por técnico: ' . $textoFrequencias($tecnicos) . '.' : 'Não há técnicos identificados nos registos.', $tecnicoDestaque ? 'O técnico com mais intervenções foi ' . $tecnicoDestaque['valor'] . ', com ' . formatarNumeroNarrativa($tecnicoDestaque['quantidade']) . ' serviços.' : 'Não foi possível identificar um técnico em destaque.']],
            ['titulo' => '6. Registos e informações complementares', 'linhas' => ['Foram incluídas observações em ' . formatarNumeroNarrativa($comObservacoes) . ' registos e anexos em ' . formatarNumeroNarrativa($comAnexos) . ' registos.', $utilizadores ? 'Utilizadores responsáveis pelos lançamentos: ' . $textoFrequencias($utilizadores) . '.' : 'Não há utilizadores identificados nos registos.', $observacoes ? 'Observações mais recorrentes: ' . $textoFrequencias($observacoes) . '.' : 'Não foram incluídas observações no período.']],
            ['titulo' => '7. Síntese do período', 'linhas' => ['Entre ' . date('d/m/Y', strtotime($inicio)) . ' e ' . date('d/m/Y', strtotime($fim)) . ', foram registados ' . formatarNumeroNarrativa($total) . ' serviços de manutenção dos elevadores, realizados pela Enor, dos quais ' . formatarNumeroNarrativa($preventivas) . ' preventivos e ' . formatarNumeroNarrativa($corretivas) . ' corretivos. O histórico reúne os locais atendidos, os motivos registados e os profissionais identificados.']],
        ];
    }

    $colunas = [
        ['campo' => 'data', 'rotulo' => 'Data', 'formato' => 'data'],
        ['campo' => 'tipo', 'rotulo' => 'Tipo'],
        ['campo' => 'local', 'rotulo' => 'Local'],
        ['campo' => 'motivo', 'rotulo' => 'Motivo'],
        ['campo' => 'tecnico', 'rotulo' => 'Técnico'],
        ['campo' => 'usuario', 'rotulo' => 'Usuário'],
        ['campo' => 'obs', 'rotulo' => 'Observações'],
        ['campo' => 'imagem', 'rotulo' => 'Anexos', 'formato' => 'imagem'],
    ];

    responderJsonRelatorio(200, [
        'success' => true,
        'formato' => $formato,
        'periodo' => ['inicio' => $inicio, 'fim' => $fim],
        'colunas' => $colunas,
        'indicadores' => [
            'total' => count($registros),
            'preventivas' => $preventivas,
            'corretivas' => $corretivas,
        ],
        'narrativa' => $narrativa,
        'dados' => $registros,
    ]);
} catch (Throwable $erro) {
    error_log('GatMan: erro ao gerar relatório de elevadores: ' . $erro->getMessage());
    responderJsonRelatorio(500, ['success' => false, 'erro' => 'Não foi possível gerar o relatório. Tente novamente.']);
}
