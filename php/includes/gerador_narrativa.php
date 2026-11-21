<?php

/** Monta uma síntese narrativa com os registros já consultados pelo módulo. */
function gerarNarrativaRelatorio(array $configuracao): array
{
    $registros = is_array($configuracao['registros'] ?? null) ? $configuracao['registros'] : [];
    if (!$registros) return [];

    $periodo = textoPeriodoNarrativa((string) ($configuracao['inicio'] ?? ''), (string) ($configuracao['fim'] ?? ''));
    $total = count($registros);
    $rotuloTotal = trim((string) ($configuracao['rotulo_total'] ?? 'registros'));
    $paragrafos = [$periodo . ', constam ' . formatarNumeroNarrativa($total) . ' ' . $rotuloTotal . '.'];
    $campos = is_array($configuracao['campos'] ?? null) ? $configuracao['campos'] : [];

    $categorias = $configuracao['categorias'] ?? [];
    $partesCategoria = [];
    $totalCategorias = 0;
    foreach (is_array($categorias) ? $categorias : [] as $categoria) {
        $quantidade = max(0, (int) ($categoria['quantidade'] ?? 0));
        if ($quantidade > 0) {
            $partesCategoria[] = formatarNumeroNarrativa($quantidade) . ' ' . (string) ($categoria['texto'] ?? '');
            $totalCategorias += $quantidade;
        }
    }
    if ($partesCategoria) {
        $prefixo = (string) ($configuracao['prefixo_categorias'] ?? '');
        if ($prefixo === '') $prefixo = 'Quanto à classificação, constam ';
        $paragrafos[] = $prefixo . unirNarrativa($partesCategoria) . '.';
    } elseif (!empty($campos['categoria'])) {
        $distribuicao = frequenciasNarrativa($registros, (string) $campos['categoria']);
        if ($distribuicao) {
            $itens = array_map(static function (array $item): string {
                return $item['valor'] . ' (' . formatarNumeroNarrativa($item['quantidade']) . ')';
            }, array_slice($distribuicao, 0, 5));
            $prefixo = (string) ($campos['prefixo_categoria'] ?? 'Os registros foram classificados como ');
            $paragrafos[] = $prefixo . unirNarrativa($itens) . '.';
        }
    }

    foreach (($configuracao['informacoes_adicionais'] ?? []) as $informacao) {
        $informacao = trim((string) $informacao);
        if ($informacao !== '') $paragrafos[] = $informacao;
    }
    $campoPrioridade = (string) ($campos['prioridade'] ?? '');
    if ($campoPrioridade !== '') {
        $prioridades = contarRegistrosComCampoNarrativa($registros, $campoPrioridade, true);
        if ($prioridades > 0) {
            $frase = count($partesCategoria) > 0 && $totalCategorias === $total
                ? 'Dessas, ' . formatarNumeroNarrativa($prioridades) . ' ' . ($prioridades === 1 ? 'está' : 'estão') . ' marcada' . ($prioridades === 1 ? '' : 's') . ' como prioridade.'
                : 'Há ' . formatarNumeroNarrativa($prioridades) . ' ' . ($prioridades === 1 ? 'manutenção marcada' : 'manutenções marcadas') . ' como prioridade.';
        } else {
            $frase = count($partesCategoria) > 0 ? 'Nenhuma está marcada como prioridade.' : 'Nenhuma manutenção está marcada como prioridade.';
        }
        if (count($paragrafos) > 1) {
            $paragrafos[1] = rtrim($paragrafos[1], '.') . ', ' . lcfirst($frase);
        } else {
            $paragrafos[] = $frase;
        }
    }

    $locais = frequenciasNarrativa($registros, (string) ($campos['local'] ?? ''));
    if ($locais) {
        $paragrafos[] = fraseLocaisNarrativa($locais);
    }

    $campoAssunto = (string) ($campos['assunto'] ?? '');
    $assuntos = frequenciasNarrativa($registros, $campoAssunto);
    if ($assuntos) {
        $rotuloAssunto = (string) ($campos['rotulo_assunto'] ?? 'itens');
        $rotuloPlural = (string) ($campos['rotulo_assunto_plural'] ?? ($rotuloAssunto . 's'));
        $itens = array_map(static function (array $item): string {
            return '“' . $item['valor'] . '” (' . formatarNumeroNarrativa($item['quantidade']) . ')';
        }, array_slice($assuntos, 0, 3));
        $paragrafos[] = 'Os ' . $rotuloPlural . ' mais recorrentes foram ' . unirNarrativa($itens) . '.';
    }

    $contribuicoes = [];
    foreach (($campos['responsaveis'] ?? []) as $responsavel) {
        if (!is_array($responsavel)) continue;
        $frequencias = frequenciasNarrativa($registros, (string) ($responsavel['campo'] ?? ''));
        if (!$frequencias) continue;
        $itens = array_map(static function (array $item): string {
            return $item['valor'] . ' (' . formatarNumeroNarrativa($item['quantidade']) . ')';
        }, $frequencias);
        $rotulo = strtolower(trim((string) ($responsavel['rotulo'] ?? '')));
        if ($rotulo === 'usuários') {
            $contribuicoes[] = 'Entre os usuários, ' . unirNarrativa($itens) . '.';
        } elseif ($rotulo === 'técnicos/empresas') {
            $contribuicoes[] = 'Técnicos e empresas informados: ' . unirNarrativa($itens) . '.';
        } else {
            $contribuicoes[] = (string) ($responsavel['rotulo'] ?? 'Registros') . ': ' . unirNarrativa($itens) . '.';
        }
    }
    if ($contribuicoes) {
        $paragrafos[] = implode(' ', $contribuicoes);
    }

    $anexos = 0;
    $campoAnexo = (string) ($campos['anexo'] ?? '');
    if ($campoAnexo !== '') {
        $anexos = contarRegistrosComCampoNarrativa($registros, $campoAnexo);
    }
    $observacoes = 0;
    $campoObservacao = (string) ($campos['observacao'] ?? '');
    if ($campoObservacao !== '') {
        $observacoes = contarRegistrosComCampoNarrativa($registros, $campoObservacao);
    }
    if ($anexos > 0 && $observacoes > 0) {
        $paragrafos[] = 'Há anexos em ' . formatarNumeroNarrativa($anexos) . ' registros e observações em ' . formatarNumeroNarrativa($observacoes) . ' registros.';
    } elseif ($anexos > 0) {
        $paragrafos[] = 'Há anexos em ' . formatarNumeroNarrativa($anexos) . ' registros.';
    } elseif ($observacoes > 0) {
        $paragrafos[] = 'Há observações em ' . formatarNumeroNarrativa($observacoes) . ' registros.';
    }

    $encerramento = trim((string) ($configuracao['encerramento'] ?? ''));
    if ($encerramento !== '' && count($paragrafos) > 1) $paragrafos[] = $encerramento;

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
        if (!isset($frequencias[$chave])) $frequencias[$chave] = ['valor' => textoLegivelNarrativa($valor), 'quantidade' => 0];
        $frequencias[$chave]['quantidade']++;
    }
    $resultado = array_values($frequencias);
    usort($resultado, static fn(array $a, array $b): int => ($b['quantidade'] <=> $a['quantidade']) ?: strnatcasecmp($a['valor'], $b['valor']));
    return $resultado;
}

function fraseLocaisNarrativa(array $frequencias): string
{
    $itens = array_map(static function (array $item): string {
        return $item['valor'] . ' (' . formatarNumeroNarrativa($item['quantidade']) . ')';
    }, array_slice($frequencias, 0, 3));
    if (count($itens) === 1) return 'Todos os registros com local identificado estão em ' . $itens[0] . '.';
    $maior = $frequencias[0]['quantidade'];
    $empatados = count(array_filter($frequencias, static fn(array $item): bool => $item['quantidade'] === $maior));
    if ($empatados > 1) return 'Os locais com mais registros foram ' . unirNarrativa($itens) . '.';
    $seguintes = array_slice($itens, 1);
    return 'O local com mais registros foi ' . $itens[0] . ', seguido de ' . unirNarrativa($seguintes) . '.';
}

function textoLegivelNarrativa(string $valor): string
{
    $mapa = [
        'vestiario' => 'Vestiário', 'frigorifico' => 'Frigorífico', 'frigorifico2' => 'Frigorífico da copa limpa',
        'maquina' => 'Máquina', 'inspecao' => 'Inspeção', 'manutencao' => 'Manutenção',
        'atencao' => 'Atenção', 'novo' => 'Novo', 'bom' => 'Bom', 'ruim' => 'Ruim',
        'fogo' => 'Fogo', 'avaria' => 'Avaria', 'dnd' => 'DND', 'gat1' => 'Gat 1', 'gat2' => 'Gat 2',
        'feito' => 'Feito', 'sim' => 'Sim', 'nao' => 'Não', 'preventiva' => 'Preventiva', 'corretiva' => 'Corretiva', 'pendente' => 'Pendente', 'finalizada' => 'Finalizada',
        'recepcao' => 'Recepção', 'back' => 'Back Office', 'oficio_0' => 'Ofício Housekeeping', 'oficio_1' => 'Ofício Housekeeping',
        'oficio_3' => 'Ofício Housekeeping', 'oficio_4' => 'Ofício Housekeeping', 'oficio_6' => 'Ofício Housekeeping',
        'oficio_manutencao' => 'Ofício Manutenção', 'oficio_chefia' => 'Ofício Housekeeping chefia', 'waiting_room' => 'Waiting Room',
        'pequeno_almoco' => 'Área de Pequeno-almoço', 'room_room' => 'Room Room', 'area_tecnica' => 'Área Técnica', 'area_tecnica_gat2' => 'Área Técnica - Gat 2',
        'casas_banho' => 'Casas de banho de clientes', 'escritorio' => 'Escritório gerência', 'corredores' => 'Corredores', 'escada' => 'Escada principal',
        'escada_emergencia' => 'Escada de emergência', 'escada_emergencia_gat2' => 'Escada de emergência - Gat 2', 'corredor_gat2' => 'Corredor - Gat 2',
        'terracogat1' => 'Terraço', 'terracogat2' => 'Terraço - Gat 2', 'garagem' => 'Garagem - Malagata/Gat 2', 'elevador' => 'Elevador', 'elevador_gat2' => 'Elevador - Gat 2',
        'servidores' => 'Servidores', 'bastidor_malagata' => 'Bastidor da Malagata', 'malagata' => 'Malagata', 'armazem' => 'Armazém', 'lavanderia' => 'Lavanderia', 'refeitorio' => 'Refeitório - Gat 2',
        '1andar' => '1.º Andar', '2andar' => '2.º Andar', '3andar' => '3.º Andar', '4andar' => '4.º Andar', '5andar' => '5.º Andar', '6andar' => '6.º Andar',
        'gat1elevador' => 'GAT 1', 'gat2elevador' => 'GAT 2',
        'louca' => 'Máquina de lavar louça', 'frigorifico1' => 'Frigorífico da copa suja',
        'fiambre' => 'Máquina de cortar fiambre', 'sumo' => 'Máquina de sumo', 'gelo' => 'Máquina de gelo',
        'cafe' => 'Máquina de café', 'pista' => 'Pista de gelo', 'rechaud' => 'Rechaud',
        'lavar' => 'Máquina de lavar roupa', 'secar' => 'Máquina de secar roupa',
    ];
    $chaveCompleta = strtolower(trim($valor));
    if (isset($mapa[$chaveCompleta])) return $mapa[$chaveCompleta];
    if (!str_contains($valor, '_')) return $valor;
    $palavras = preg_split('/_+/u', trim($valor), -1, PREG_SPLIT_NO_EMPTY) ?: [];
    $palavras = array_map(static function (string $palavra) use ($mapa): string {
        $chave = strtolower($palavra);
        if (isset($mapa[$chave])) return $mapa[$chave];
        return function_exists('mb_convert_case') ? mb_convert_case($palavra, MB_CASE_TITLE, 'UTF-8') : ucfirst(strtolower($palavra));
    }, $palavras);
    return implode(' ', $palavras);
}

function contarRegistrosComCampoNarrativa(array $registros, string $campo, bool $booleano = false): int
{
    if ($campo === '') return 0;
    return count(array_filter($registros, static function (array $registro) use ($campo, $booleano): bool {
        $valor = trim((string) ($registro[$campo] ?? ''));
        if ($valor === '') return false;
        return !$booleano || !in_array(strtolower($valor), ['0', 'false', 'nao', 'não', 'null'], true);
    }));
}

function formatarNumeroNarrativa(int $quantidade): string
{
    return number_format($quantidade, 0, ',', '.');
}

function unirNarrativa(array $itens): string
{
    $itens = array_values(array_filter($itens, static fn($item): bool => trim((string) $item) !== ''));
    if (count($itens) < 2) return $itens[0] ?? '';
    $ultimo = array_pop($itens);
    return implode(', ', $itens) . ' e ' . $ultimo;
}
