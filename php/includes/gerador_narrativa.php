<?php

/**
 * Gera uma narrativa factual a partir dos registros já consultados pelo módulo.
 * Não consulta o banco e retorna texto estruturado para renderização segura no cliente.
 */
function gerarNarrativaRelatorio(array $configuracao): array
{
    $registros = is_array($configuracao['registros'] ?? null) ? $configuracao['registros'] : [];
    if (!$registros) return [];

    $modulo = trim((string) ($configuracao['modulo'] ?? ''));
    $periodo = textoPeriodoNarrativa((string) ($configuracao['inicio'] ?? ''), (string) ($configuracao['fim'] ?? ''));
    $total = count($registros);
    $rotuloTotal = trim((string) ($configuracao['rotulo_total'] ?? ('registros de ' . $modulo)));
    $paragrafos = [];

    $paragrafos[] = $periodo . ', constam ' . $total . ' ' . $rotuloTotal . '.';

    $categorias = $configuracao['categorias'] ?? [];
    if (is_array($categorias) && $categorias) {
        $partes = [];
        $totalClassificado = 0;
        foreach ($categorias as $categoria) {
            $quantidade = max(0, (int) ($categoria['quantidade'] ?? 0));
            if ($quantidade === 0) continue;
            $partes[] = $quantidade . ' ' . (string) ($categoria['texto'] ?? '');
            $totalClassificado += $quantidade;
        }
        if ($partes) {
            $prefixo = isset($configuracao['prefixo_categorias'])
                ? (string) $configuracao['prefixo_categorias']
                : ($totalClassificado === $total
                    ? 'A classificação ficou distribuída entre '
                    : 'Entre os registros classificados, constam ');
            $paragrafos[] = $prefixo . unirNarrativa($partes) . '.';
        }
    }

    $campos = is_array($configuracao['campos'] ?? null) ? $configuracao['campos'] : [];
    $local = frequenciasNarrativa($registros, (string) ($campos['local'] ?? ''));
    if ($local) {
        $paragrafos[] = fraseFrequenciasNarrativa(
            $local,
            (string) ($campos['rotulo_local'] ?? 'local'),
            (string) ($campos['rotulo_local_plural'] ?? 'locais'),
            'Os registros foram distribuídos pelos locais informados',
            'O local com mais registros foi'
        );
    }

    $assuntoCampo = (string) ($campos['assunto'] ?? '');
    $assuntos = frequenciasNarrativa($registros, $assuntoCampo);
    if ($assuntos) {
        $rotuloAssunto = (string) ($campos['rotulo_assunto'] ?? 'assunto');
        $principais = array_slice($assuntos, 0, 3);
        if (count($principais) === 1) {
            $paragrafos[] = ucfirst($rotuloAssunto) . ' informado: “' . $principais[0]['valor'] . '”.';
        } elseif ($principais[0]['quantidade'] === 1) {
            $itens = array_map(static fn(array $item): string => '“' . $item['valor'] . '”', $principais);
            $paragrafos[] = ucfirst($rotuloAssunto) . 's informados: ' . unirNarrativa($itens) . '.';
        } else {
            $itens = array_map(static function (array $item): string {
                return '“' . $item['valor'] . '” (' . $item['quantidade'] . ')';
            }, $principais);
            $paragrafos[] = ucfirst($rotuloAssunto) . 's mais recorrentes: ' . unirNarrativa($itens) . '.';
        }
    }

    $complementares = [];
    foreach (($campos['responsaveis'] ?? []) as $responsavel) {
        if (!is_array($responsavel)) continue;
        $campo = (string) ($responsavel['campo'] ?? '');
        $frequencias = frequenciasNarrativa($registros, $campo);
        if (!$frequencias) continue;
        $maisFrequente = $frequencias[0];
        if ($maisFrequente['quantidade'] < 2 && $total > 1) continue;
        $rotuloResponsavel = trim((string) ($responsavel['rotulo'] ?? 'Responsável'));
        $complementares[] = $rotuloResponsavel . ': ' . $maisFrequente['valor'] . ' (' . $maisFrequente['quantidade'] . ')';
    }

    $anexoCampo = (string) ($campos['anexo'] ?? '');
    $textoAnexos = '';
    if ($anexoCampo !== '') {
        $comAnexo = count(array_filter($registros, static fn(array $registro): bool => trim((string) ($registro[$anexoCampo] ?? '')) !== ''));
        if ($comAnexo > 0) {
            $textoAnexos = $comAnexo === 1 ? 'Há anexo em 1 registro.' : 'Há anexos em ' . $comAnexo . ' registros.';
        }
    }

    if ($complementares) {
        $paragrafoComplementar = unirNarrativa($complementares) . '.';
        if ($textoAnexos !== '') $paragrafoComplementar .= ' ' . $textoAnexos;
        $paragrafos[] = $paragrafoComplementar;
    } elseif ($textoAnexos !== '') {
        $paragrafos[] = $textoAnexos;
    }

    $campoObservacao = (string) ($campos['observacao'] ?? '');
    $observacoes = frequenciasNarrativa($registros, $campoObservacao);
    if ($observacoes) {
        $observacoes = array_slice($observacoes, 0, 2);
        $textos = array_map(static function (array $item): string {
            $repeticao = $item['quantidade'] > 1 ? ' (em ' . $item['quantidade'] . ' registros)' : '';
            return '“' . $item['valor'] . '”' . $repeticao;
        }, $observacoes);
        $paragrafos[] = 'Nas observações, os registros mencionam ' . unirNarrativa($textos) . '.';
    }

    $encerramento = trim((string) ($configuracao['encerramento'] ?? ''));
    if ($encerramento !== '' && count($paragrafos) > 1) {
        $paragrafos[] = $encerramento;
    }

    return [['titulo' => 'Resumo do período', 'linhas' => $paragrafos]];
}

function textoPeriodoNarrativa(string $inicio, string $fim): string
{
    $meses = [1 => 'janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
    $dataInicio = DateTimeImmutable::createFromFormat('!Y-m-d', $inicio);
    $dataFim = DateTimeImmutable::createFromFormat('!Y-m-d', $fim);
    if ($dataInicio && $dataFim
        && $dataInicio->format('Y-m') === $dataFim->format('Y-m')
        && $dataInicio->format('d') === '01'
        && $dataFim->format('d') === $dataFim->format('t')) {
        return 'Em ' . $meses[(int) $dataInicio->format('n')] . ' de ' . $dataInicio->format('Y');
    }
    return 'No período de ' . $dataInicio?->format('d/m/Y') . ' a ' . $dataFim?->format('d/m/Y');
}

function frequenciasNarrativa(array $registros, string $campo): array
{
    if ($campo === '') return [];
    $frequencias = [];
    foreach ($registros as $registro) {
        $valor = trim((string) ($registro[$campo] ?? ''));
        if ($valor === '') continue;
        $chave = chaveTextoRelatorio($valor);
        if (!isset($frequencias[$chave])) $frequencias[$chave] = ['valor' => $valor, 'quantidade' => 0];
        $frequencias[$chave]['quantidade']++;
    }
    $resultado = array_values($frequencias);
    usort($resultado, static fn(array $a, array $b): int => ($b['quantidade'] <=> $a['quantidade']) ?: strnatcasecmp($a['valor'], $b['valor']));
    return $resultado;
}

function fraseFrequenciasNarrativa(array $frequencias, string $rotulo, string $rotuloPlural, string $frasePlural, string $frasePrincipal): string
{
    if (count($frequencias) === 1) {
        $item = $frequencias[0];
        return 'Todos os registros com ' . $rotulo . ' informado referem-se a ' . $item['valor'] . '.';
    }
    $maior = $frequencias[0]['quantidade'];
    $empatados = array_values(array_filter($frequencias, static fn(array $item): bool => $item['quantidade'] === $maior));
    if (count($empatados) > 1) {
        $itens = array_map(static fn(array $item): string => $item['valor'] . ' (' . $item['quantidade'] . ')', array_slice($empatados, 0, 3));
        return ucfirst($rotuloPlural) . ' com maior número de registros: ' . unirNarrativa($itens) . '.';
    }
    if ($frequencias[0]['quantidade'] > 1 || count($frequencias) > 2) {
        return $frasePrincipal . ' ' . $frequencias[0]['valor'] . ' (' . $frequencias[0]['quantidade'] . '). Também há registros em outros locais informados.';
    }
    $itens = array_map(static fn(array $item): string => $item['valor'] . ' (' . $item['quantidade'] . ')', array_slice($frequencias, 0, 3));
    return $frasePlural . ': ' . unirNarrativa($itens) . '.';
}

function unirNarrativa(array $itens): string
{
    $itens = array_values(array_filter($itens, static fn($item): bool => trim((string) $item) !== ''));
    if (count($itens) < 2) return $itens[0] ?? '';
    $ultimo = array_pop($itens);
    return implode(', ', $itens) . ' e ' . $ultimo;
}
