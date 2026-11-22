<?php
require_once __DIR__ . '/verifica_login.php';
require_once __DIR__ . '/conexao.php';
require_once __DIR__ . '/relatorios_helpers.php';
require_once __DIR__ . '/includes/gerador_narrativa.php';
require_once __DIR__ . '/includes/botoeiras_helpers.php';

header('Content-Type: application/json; charset=utf-8');
if ($_SERVER['REQUEST_METHOD'] !== 'POST') responderJsonRelatorio(405, ['success' => false, 'erro' => 'Método não permitido.']);

$inicio = trim((string) ($_POST['data_inicio'] ?? ''));
$fim = trim((string) ($_POST['data_fim'] ?? ''));
$formato = trim((string) ($_POST['formato'] ?? ''));
$modulo = trim((string) ($_POST['modulo'] ?? ''));
$maquinaSelecionada = trim((string) ($_POST['maquina'] ?? ''));
validarPeriodoRelatorio($inicio, $fim);
if (!in_array($formato, ['simples', 'detalhado'], true)) responderJsonRelatorio(422, ['success' => false, 'erro' => 'Selecione um formato válido.']);

$colunas = static fn(array $campos): array => array_map(static fn(array $campo): array => ['campo' => $campo[0], 'rotulo' => $campo[1], 'formato' => $campo[2] ?? 'texto'], $campos);
$fontes = [
    'legionella' => ['titulo' => 'Medidas de prevenção a Legionella', 'tabela' => 'medicao_legionella', 'campos' => $colunas([
        ['data', 'Data', 'data'], ['usuario_nome', 'Usuário'], ['quarto', 'Quarto / Local'], ['temp_quente', 'Temp. Quente'], ['temp_fria', 'Temp. Fria'], ['cloro', 'Cloro'], ['ph', 'pH'],
        ['gat1_caldeira1', 'GAT1 Caldeira 1'], ['gat1_caldeira2', 'GAT1 Caldeira 2'], ['gat1_saida', 'GAT1 Saída'], ['gat1_retorno1', 'GAT1 Retorno 1'], ['gat1_retorno2', 'GAT1 Retorno 2'], ['media_retorno_gat1', 'GAT1 Média'], ['gat1_agua', 'GAT1 Água'],
        ['gat2_caldeira1', 'GAT2 Caldeira 1'], ['gat2_caldeira2', 'GAT2 Caldeira 2'], ['gat2_saida', 'GAT2 Saída'], ['gat2_retorno1', 'GAT2 Tanque 1'], ['gat2_retorno2', 'GAT2 Tanque 2'], ['media_retorno_gat2', 'GAT2 Média'], ['gat2_agua', 'GAT2 Água'], ['obs', 'Observações']
    ])],
    'gas' => ['titulo' => 'Leitura de gás', 'tabela' => 'medicao_gas', 'campos' => $colunas([
        ['data', 'Data', 'data'], ['gas_gat1', 'GAT 1'], ['gas_gat2', 'GAT 2'], ['obs', 'Observações'], ['usuario_nome', 'Usuário']
    ])],
    'inspecoes_quartos' => ['titulo' => 'Inspeções de quartos', 'tabela' => 'inspecoes', 'coluna_data' => 'data_inspecao', 'campos' => $colunas([
        ['data', 'Data', 'data'], ['quarto_id', 'Quarto'], ['observacoes', 'Observações'], ['usuario_nome', 'Usuário']
    ])],
    'filtros_inspecao' => ['titulo' => 'Troca de filtros HVAC', 'tabela' => 'inspecao_filtros', 'campos' => $colunas([
        ['data', 'Data', 'data'], ['local', 'Local'], ['status', 'Status'], ['obs', 'Observações'], ['usuario_nome', 'Usuário']
    ])],
    'filtros_manutencao' => ['titulo' => 'Manutenção de filtros HVAC', 'tabela' => 'manutencoes_hvac', 'campos' => $colunas([
        ['data', 'Data', 'data'], ['local', 'Local'], ['manutencao', 'Manutenção'], ['tecnico', 'Técnico'], ['usuario', 'Usuário'], ['obs', 'Observações'], ['imagem', 'Anexos', 'imagem']
    ])],
    'pragas' => ['titulo' => 'Controle de pragas', 'tabela' => 'pragas', 'campos' => $colunas([
        ['data', 'Data', 'data'], ['tipo', 'Tipo'], ['local', 'Local'], ['motivo', 'Motivo'], ['empresa', 'Empresa'], ['tecnico', 'Técnico'], ['usuario', 'Usuário'], ['obs', 'Observações'], ['imagem', 'Anexos', 'imagem']
    ])],
    'maquinas' => ['titulo' => 'Inspeção de máquinas', 'tabela' => 'maquinas', 'campos' => $colunas([
        ['data', 'Data', 'data'], ['maquina', 'Máquina'], ['temperatura', 'Temperatura'], ['status', 'Status'], ['manutencao', 'Manutenção'], ['usuario', 'Usuário'], ['observacoes', 'Observações'], ['imagem', 'Anexos', 'imagem']
    ])],
    'seguranca_sensores' => ['titulo' => 'Sensores de incêndio', 'tabela' => 'inspecao_sensores', 'campos' => $colunas([
        ['data', 'Data', 'data'], ['local', 'Local'], ['status', 'Status'], ['obs', 'Observações'], ['usuario_nome', 'Usuário']
    ])],
    'seguranca_botoeiras' => ['titulo' => 'Botoeiras', 'tabela' => 'inspecoes_botoeiras', 'campos' => $colunas([
        ['data', 'Data', 'data'], ['edificio', 'Edifício'], ['andar', 'Andar'], ['local', 'Local'], ['status', 'Status'], ['obs', 'Observações'], ['usuario_nome', 'Usuário']
    ])],
    'seguranca_legacy' => ['titulo' => 'Inventário de segurança', 'tabela' => 'seguranca', 'datas' => true, 'campos' => $colunas([
        ['andar', 'Andar'], ['setor', 'Setor'], ['item', 'Item'], ['status', 'Status'], ['modelo', 'Modelo'], ['observacoes', 'Observações'],
        ['data_manutencao', 'Data manutenção', 'data'], ['data_inspecao', 'Data inspeção', 'data'], ['usuario', 'Usuário']
    ])],
    'seguranca_alarmes' => ['titulo' => 'Registros da central', 'tabela' => 'alarmes', 'campos' => $colunas([
        ['central', 'Central'], ['tipo', 'Tipo'], ['data', 'Data', 'data'], ['local', 'Local'], ['medida', 'Medida tomada'], ['observacoes', 'Observações'], ['usuario', 'Feito por']
    ])],
    'seguranca_manutencoes' => ['titulo' => 'Manutenção de central e sensores de incêndio', 'tabela' => 'manutencoes_central', 'campos' => $colunas([
        ['data', 'Data', 'data'], ['local', 'Local'], ['manutencao', 'Manutenção'], ['tecnico', 'Técnico'], ['usuario', 'Usuário'], ['obs', 'Observações'], ['imagem', 'Anexos', 'imagem']
    ])],
    'extintores_inspecao' => ['titulo' => 'Inspeção de extintores', 'tabela' => 'inspecao_extintores', 'campos' => $colunas([
        ['data', 'Data', 'data'], ['feito_por', 'Feito por'], ['mudancas', 'Mudanças?'], ['observacao', 'Observações']
    ])],
    'extintores_manutencao' => ['titulo' => 'Manutenção de extintores', 'tabela' => 'manutencoes_extintores', 'campos' => $colunas([
        ['data', 'Data', 'data'], ['local', 'Local'], ['manutencao', 'Manutenção'], ['tecnico', 'Técnico'], ['usuario', 'Usuário'], ['obs', 'Observações'], ['imagem', 'Anexos', 'imagem']
    ])],
    'protecao_inspecao' => ['titulo' => 'Inspeções de itens de segurança', 'tabela' => 'seguranca_protecao_registros', 'filtro' => 'inspecao', 'campos' => $colunas([
        ['data', 'Data', 'data'], ['edificio', 'Edifício'], ['andar', 'Andar'], ['setor', 'Setor'], ['item', 'Equipamento'], ['status', 'Status'], ['modelo', 'Modelo'], ['observacoes', 'Observações'], ['usuario', 'Usuário']
    ])],
    'protecao_manutencao' => ['titulo' => 'Manutenções de itens de segurança', 'tabela' => 'seguranca_protecao_registros', 'filtro' => 'manutencao', 'campos' => $colunas([
        ['data', 'Data', 'data'], ['edificio', 'Edifício'], ['andar', 'Andar'], ['setor', 'Setor'], ['item', 'Equipamento'], ['manutencao', 'Serviço realizado'], ['tecnico', 'Técnico'], ['observacoes', 'Observações'], ['usuario', 'Usuário'], ['imagem', 'Anexo', 'imagem']
    ])]
];
if (!isset($fontes[$modulo])) responderJsonRelatorio(422, ['success' => false, 'erro' => 'Selecione um módulo válido.']);

try {
    $fonte = $fontes[$modulo];
    if ($modulo === 'seguranca_botoeiras') garantirTabelaBotoeirasGatman($pdo);
    $colunaData = (string) ($fonte['coluna_data'] ?? 'data');
    $sql = !empty($fonte['datas'])
        ? 'SELECT *, COALESCE(data_inspecao, data_manutencao) AS data FROM `seguranca` WHERE ((data_inspecao >= :inicio_inspecao AND data_inspecao < DATE_ADD(:fim_inspecao, INTERVAL 1 DAY)) OR (data_manutencao >= :inicio_manutencao AND data_manutencao < DATE_ADD(:fim_manutencao, INTERVAL 1 DAY)))'
        : 'SELECT *' . ($colunaData !== 'data' ? ', `' . $colunaData . '` AS data' : '') . ' FROM `' . $fonte['tabela'] . '` WHERE `' . $colunaData . '` >= :inicio AND `' . $colunaData . '` < DATE_ADD(:fim, INTERVAL 1 DAY)';
    $parametros = [':inicio' => $inicio, ':fim' => $fim];
    if (!empty($fonte['datas'])) $parametros = [':inicio_inspecao' => $inicio, ':fim_inspecao' => $fim, ':inicio_manutencao' => $inicio, ':fim_manutencao' => $fim];
    if (empty($fonte['datas']) && !empty($fonte['filtro'])) {
        $sql .= ' AND tipo_registro = :tipo_registro';
        $parametros[':tipo_registro'] = $fonte['filtro'];
    }
    if ($modulo === 'maquinas' && $maquinaSelecionada !== '') {
        $sql .= ' AND maquina = :maquina';
        $parametros[':maquina'] = $maquinaSelecionada;
    }
    $sql .= !empty($fonte['datas']) ? ' ORDER BY COALESCE(data_inspecao, data_manutencao) ASC, id ASC' : ' ORDER BY `' . $colunaData . '` ASC, `id` ASC';
    $consulta = $pdo->prepare($sql);
    $consulta->execute($parametros);
    $originais = $consulta->fetchAll(PDO::FETCH_ASSOC);

    $registos = [];
    $paraNarrativa = [];
    foreach ($originais as $origem) {
        if ($modulo === 'legionella') {
            foreach ([['gat1_retorno1', 'gat1_retorno2', 'media_retorno_gat1'], ['gat2_retorno1', 'gat2_retorno2', 'media_retorno_gat2']] as [$campoA, $campoB, $campoMedia]) {
                if (!array_key_exists($campoMedia, $origem) || $origem[$campoMedia] === null) {
                    $valores = array_values(array_filter([$origem[$campoA] ?? null, $origem[$campoB] ?? null], static fn($valor): bool => $valor !== null && $valor !== ''));
                    $origem[$campoMedia] = $valores ? round(array_sum(array_map('floatval', $valores)) / count($valores), 2) : null;
                }
            }
        }
        $registo = [];
        foreach ($fonte['campos'] as $coluna) {
            $valor = $origem[$coluna['campo']] ?? null;
            if ($coluna['formato'] === 'imagem') $valor = caminhoImagemRelatorioValido($valor);
            $registo[$coluna['campo']] = $valor;
        }
        $registos[] = $registo;
        $local = trim((string) ($origem['local'] ?? $origem['quarto'] ?? $origem['quarto_id'] ?? $origem['maquina'] ?? $origem['equipamento_codigo'] ?? $origem['item'] ?? $origem['edificio'] ?? $origem['central'] ?? ''));
        if (!empty($origem['edificio'])) {
            $partesLocal = [];
            foreach (['edificio', 'andar', 'setor', 'item'] as $campoLocal) if (!empty($origem[$campoLocal])) $partesLocal[] = trim((string) $origem[$campoLocal]);
            $local = implode(' · ', array_unique($partesLocal));
        }
        if ($modulo === 'seguranca_legacy') {
            $partesLocal = [];
            foreach (['andar', 'setor', 'item'] as $campoLocal) if (!empty($origem[$campoLocal])) $partesLocal[] = trim((string) $origem[$campoLocal]);
            if ($partesLocal) $local = implode(' · ', array_unique($partesLocal));
        }
        if ($modulo === 'seguranca_alarmes' && !empty($origem['central']) && !empty($origem['local'])) {
            $local = trim((string) $origem['central']) . ' · ' . trim((string) $origem['local']);
        }
        $categoria = trim((string) ($origem['tipo'] ?? $origem['status'] ?? $origem['manutencao'] ?? $origem['tipo_registro'] ?? ''));
        $problema = trim((string) ($origem['problema'] ?? $origem['motivo'] ?? $origem['medida'] ?? ''));
        if ($problema === '' && in_array($modulo, ['maquinas', 'filtros_manutencao', 'seguranca_manutencoes', 'extintores_manutencao', 'protecao_manutencao'], true)) {
            $problema = trim((string) ($origem['manutencao'] ?? ''));
        }
        $obs = trim((string) ($origem['obs'] ?? $origem['observacoes'] ?? $origem['observacao'] ?? ''));
        $usuario = trim((string) ($origem['usuario_nome'] ?? $origem['usuario'] ?? $origem['feito_por'] ?? ''));
        $tecnico = trim((string) ($origem['tecnico'] ?? ''));
        $empresa = trim((string) ($origem['empresa'] ?? ''));
        $localNarrativa = textoLegivelNarrativa($local);
        if ($modulo === 'seguranca_botoeiras') {
            $localNarrativa = implode(' · ', array_filter([
                textoLegivelNarrativa((string) ($origem['edificio'] ?? '')),
                trim((string) ($origem['andar'] ?? '')),
                trim((string) ($origem['local'] ?? '')),
            ]));
        }
        if ($modulo === 'pragas') {
            $localNarrativa = ['gat1' => 'Gat 1 - Geral', 'gat2' => 'Gat 2 - Geral'][strtolower($local)] ?? $localNarrativa;
        }
        $paraNarrativa[] = [
            'local' => $localNarrativa,
            'tipo' => textoLegivelNarrativa($categoria),
            'problema' => textoLegivelNarrativa($problema),
            'observacoes' => $obs,
            'usuario' => $usuario,
            'tecnico' => $tecnico,
            'empresa' => textoLegivelNarrativa($empresa),
            'anexo' => !empty($registo['imagem']) ? '1' : '',
        ];
    }

    $tituloRelatorio = $fonte['titulo'];
    if ($modulo === 'maquinas' && $maquinaSelecionada !== '') {
        $mapaMaquinas = [
            'louca' => 'Máquina de lavar louça',
            'frigorifico1' => 'Frigorífico da copa suja',
            'frigorifico2' => 'Frigorífico da copa limpa',
            'fiambre' => 'Máquina de cortar fiambre',
            'sumo' => 'Máquina de sumo',
            'gelo' => 'Máquina de gelo',
            'cafe' => 'Máquina de café',
            'pista' => 'Pista de gelo',
            'rechaud' => 'Rechaud',
            'lavar' => 'Máquina de lavar roupa',
            'secar' => 'Máquina de secar roupa',
            'vestiario_feminino' => 'Vestiário Feminino',
            'vestiario_masculino' => 'Vestiário Masculino',
            'frigorifico' => 'Frigorífico',
            'maquina_de_lavar' => 'Máquina de Lavar',
        ];
        $chaveMaquina = strtolower($maquinaSelecionada);
        $nomeMaquina = $mapaMaquinas[$chaveMaquina] ?? str_replace('_', ' ', $maquinaSelecionada);
        if (!isset($mapaMaquinas[$chaveMaquina])) {
            $nomeMaquina = function_exists('mb_convert_case') ? mb_convert_case($nomeMaquina, MB_CASE_TITLE, 'UTF-8') : ucwords(strtolower($nomeMaquina));
            $nomeMaquina = str_replace(['Frigorifico', 'Maquina', 'Vestiario'], ['Frigorífico', 'Máquina', 'Vestiário'], $nomeMaquina);
        }
        $tituloRelatorio .= ' · ' . $nomeMaquina;
    }

    $narrativa = [];
    if ($formato === 'detalhado' && $registos) {
        $camposNarrativa = [
            'local' => 'local',
            'categoria' => 'tipo',
            'prefixo_categoria' => 'Os registros foram classificados como ',
            'assunto' => 'problema',
            'rotulo_assunto_plural' => match ($modulo) {
                'pragas' => 'motivos',
                'maquinas' => 'serviços registrados',
                'seguranca_alarmes' => 'medidas tomadas',
                'filtros_manutencao', 'seguranca_manutencoes', 'extintores_manutencao', 'protecao_manutencao' => 'serviços registrados',
                default => 'itens registrados',
            },
            'observacao' => 'observacoes',
            'anexo' => 'anexo',
            'responsaveis' => [['campo' => 'usuario', 'rotulo' => 'Usuários']],
        ];
        $temTecnicos = in_array($modulo, ['filtros_manutencao', 'pragas', 'seguranca_manutencoes', 'extintores_manutencao', 'protecao_manutencao'], true);
        if ($temTecnicos) $camposNarrativa['responsaveis'][] = ['campo' => 'tecnico', 'rotulo' => 'Técnicos/empresas'];
        if (in_array($modulo, ['legionella', 'gas', 'extintores_inspecao'], true)) {
            unset($camposNarrativa['categoria']);
        }
        if (in_array($modulo, ['legionella', 'gas', 'extintores_inspecao'], true)) {
            unset($camposNarrativa['assunto']);
        }
        if ($modulo === 'gas') {
            unset($camposNarrativa['local']);
        }

        $informacoesAdicionais = [];
        if ($modulo === 'gas') {
            $leituras = [];
            $ultimaLeitura = end($originais);
            foreach (['gas_gat1' => 'GAT 1', 'gas_gat2' => 'GAT 2'] as $campo => $rotulo) {
                $quantidade = count(array_filter($originais, static fn(array $item): bool => isset($item[$campo]) && trim((string) $item[$campo]) !== ''));
                if ($quantidade > 0) $leituras[] = number_format($quantidade, 0, ',', '.') . ' leituras em ' . $rotulo;
                if ($ultimaLeitura && isset($ultimaLeitura[$campo]) && trim((string) $ultimaLeitura[$campo]) !== '') {
                    $informacoesAdicionais[] = 'Última leitura registrada em ' . $rotulo . ': ' . trim((string) $ultimaLeitura[$campo]) . '.';
                }
            }
            if ($leituras) $informacoesAdicionais[] = 'No período, foram registradas ' . implode(' e ', $leituras) . '.';
        }
        if ($modulo === 'legionella') {
            $leiturasPreenchidas = [];
            foreach (['temp_quente' => 'temperatura da água quente', 'temp_fria' => 'temperatura da água fria', 'cloro' => 'cloro', 'ph' => 'pH'] as $campo => $rotulo) {
                $quantidade = count(array_filter($originais, static fn(array $item): bool => isset($item[$campo]) && trim((string) $item[$campo]) !== ''));
                if ($quantidade > 0) $leiturasPreenchidas[] = number_format($quantidade, 0, ',', '.') . ' registros com ' . $rotulo;
            }
            if ($leiturasPreenchidas) $informacoesAdicionais[] = 'Os dados incluem ' . implode(', ', $leiturasPreenchidas) . '.';
        }
        if ($modulo === 'maquinas') {
            $temperaturas = count(array_filter($originais, static fn(array $item): bool => isset($item['temperatura']) && trim((string) $item['temperatura']) !== ''));
            if ($temperaturas > 0) $informacoesAdicionais[] = 'Há temperaturas registradas em ' . number_format($temperaturas, 0, ',', '.') . ' inspeções.';
        }

        $frequenciasInspecao = static function (array $itens, string $campo): array {
            $contagem = [];
            foreach ($itens as $item) {
                $valor = trim((string) ($item[$campo] ?? ''));
                if ($valor === '') continue;
                $chave = chaveTextoRelatorio($valor);
                if (!isset($contagem[$chave])) $contagem[$chave] = ['valor' => $valor, 'quantidade' => 0];
                $contagem[$chave]['quantidade']++;
            }
            usort($contagem, static fn(array $a, array $b): int => ($b['quantidade'] <=> $a['quantidade']) ?: strnatcasecmp($a['valor'], $b['valor']));
            return array_values($contagem);
        };
        $textoFrequenciasInspecao = static function (array $itens): string {
            $itens = array_slice($itens, 0, 3);
            return implode('; ', array_map(static fn(array $item): string => $item['valor'] . ' (' . $item['quantidade'] . ')', $itens));
        };
        $rotulosMesesRelatorio = ['01' => 'janeiro', '02' => 'fevereiro', '03' => 'março', '04' => 'abril', '05' => 'maio', '06' => 'junho', '07' => 'julho', '08' => 'agosto', '09' => 'setembro', '10' => 'outubro', '11' => 'novembro', '12' => 'dezembro'];
        $textoDistribuicaoMensal = static function (array $meses) use ($rotulosMesesRelatorio): string {
            ksort($meses);
            $partes = [];
            foreach ($meses as $mes => $quantidade) {
                $partes[] = ($rotulosMesesRelatorio[substr((string) $mes, 5, 2)] ?? (string) $mes) . ' de ' . substr((string) $mes, 0, 4) . ': ' . number_format((int) $quantidade, 0, ',', '.');
            }
            return implode('; ', $partes);
        };
        $modulosInspecao = ['filtros_inspecao', 'seguranca_sensores', 'seguranca_botoeiras', 'seguranca_legacy', 'extintores_inspecao', 'protecao_inspecao'];
        if ($modulo === 'maquinas') {
            $totalMaquinas = count($registos);
            $temperaturas = [];
            $temperaturasPorMes = [];
            foreach ($originais as $r) {
                $temperatura = trim((string) ($r['temperatura'] ?? ''));
                if ($temperatura === '' || !is_numeric($temperatura)) continue;
                $valorTemperatura = (float) $temperatura;
                $temperaturas[] = $valorTemperatura;
                $mes = substr((string) ($r['data'] ?? ''), 0, 7);
                if ($mes !== '') $temperaturasPorMes[$mes][] = $valorTemperatura;
            }
            $mediaTemperatura = $temperaturas ? array_sum($temperaturas) / count($temperaturas) : null;
            $mediaMensalTemperatura = [];
            foreach ($temperaturasPorMes as $mes => $valores) $mediaMensalTemperatura[$mes] = array_sum($valores) / count($valores);
            ksort($mediaMensalTemperatura);
            $textoEvolucaoTemperatura = [];
            foreach ($mediaMensalTemperatura as $mes => $mediaMes) {
                $textoEvolucaoTemperatura[] = $textoDistribuicaoMensal([$mes => count($temperaturasPorMes[$mes])]) . ' medições; média ' . number_format($mediaMes, 2, ',', '.');
            }
            $statusMaquinas = $frequenciasInspecao($paraNarrativa, 'tipo');
            $manutencoesMaquinas = count(array_filter($originais, static fn(array $r): bool => trim((string) ($r['manutencao'] ?? '')) !== ''));
            $descricoesManutencaoMaquinas = $textoFrequenciasInspecao($frequenciasInspecao($paraNarrativa, 'problema'));
            $usuariosMaquinas = $textoFrequenciasInspecao($frequenciasInspecao($paraNarrativa, 'usuario'));
            $observacoesMaquinas = $textoFrequenciasInspecao($frequenciasInspecao($paraNarrativa, 'observacoes'));
            $comObservacoesMaquinas = count(array_filter($paraNarrativa, static fn(array $r): bool => $r['observacoes'] !== ''));
            $comAnexosMaquinas = count(array_filter($paraNarrativa, static fn(array $r): bool => $r['anexo'] !== ''));
            $equipamentosMaquinas = $frequenciasInspecao($paraNarrativa, 'local');
            $ultimoEstado = [];
            $alteracoesEstado = [];
            foreach ($originais as $r) {
                $equipamento = trim((string) ($r['maquina'] ?? ''));
                $estado = strtolower(trim((string) ($r['status'] ?? '')));
                if ($equipamento === '' || $estado === '') continue;
                $chaveEquipamento = strtolower($equipamento);
                if (isset($ultimoEstado[$chaveEquipamento]) && $ultimoEstado[$chaveEquipamento]['estado'] !== $estado) {
                    $alteracoesEstado[] = textoLegivelNarrativa($equipamento) . ': ' . textoLegivelNarrativa($ultimoEstado[$chaveEquipamento]['estado']) . ' → ' . textoLegivelNarrativa($estado);
                }
                $ultimoEstado[$chaveEquipamento] = ['estado' => $estado, 'data' => (string) ($r['data'] ?? '')];
            }
            $nomeEquipamento = $maquinaSelecionada !== '' ? $tituloRelatorio : 'as máquinas monitorizadas';
            $resumoTemperatura = $temperaturas
                ? 'A temperatura média foi ' . number_format($mediaTemperatura, 2, ',', '.') . '; o mínimo foi ' . number_format(min($temperaturas), 2, ',', '.') . ' e o máximo foi ' . number_format(max($temperaturas), 2, ',', '.') . '.'
                : 'Não foram registados valores numéricos de temperatura no período.';
            $abrangenciaMaquinas = $maquinaSelecionada !== ''
                ? 'O relatório abrange o equipamento ' . $nomeEquipamento . '.'
                : 'O relatório abrange ' . number_format(count($equipamentosMaquinas), 0, ',', '.') . ' equipamentos identificados: ' . ($equipamentosMaquinas ? $textoFrequenciasInspecao($equipamentosMaquinas) : 'sem identificação') . '.';
            $narrativa = [
                ['titulo' => '1. Objetivo e âmbito', 'linhas' => ['Este relatório reúne os registos de monitorização e manutenção das máquinas no GatMan entre ' . date('d/m/Y', strtotime($inicio)) . ' e ' . date('d/m/Y', strtotime($fim)) . ', incluindo temperaturas, estados e intervenções documentadas.', $abrangenciaMaquinas]],
                ['titulo' => '2. Resumo do monitoramento', 'linhas' => ['Foram registados ' . number_format($totalMaquinas, 0, ',', '.') . ' monitorizações.', $resumoTemperatura, $textoEvolucaoTemperatura ? 'Evolução mensal da temperatura: ' . implode('; ', $textoEvolucaoTemperatura) . '.' : 'Não há valores de temperatura para apresentar uma evolução mensal.']],
                ['titulo' => '3. Estado dos equipamentos', 'linhas' => [$statusMaquinas ? 'Distribuição dos estados: ' . $textoFrequenciasInspecao($statusMaquinas) . '.' : 'Não foram indicados estados nos registos.', $alteracoesEstado ? 'Foram identificadas ' . number_format(count($alteracoesEstado), 0, ',', '.') . ' alterações entre estados consecutivos. Exemplos: ' . implode('; ', array_slice($alteracoesEstado, 0, 5)) . '.' : 'Não foram identificadas alterações de estado entre registos consecutivos no período.']],
                ['titulo' => '4. Manutenções registadas', 'linhas' => ['Foram documentadas ' . number_format($manutencoesMaquinas, 0, ',', '.') . ' ocorrências com manutenção indicada.', $descricoesManutencaoMaquinas !== '' ? 'Manutenções mais frequentes: ' . $descricoesManutencaoMaquinas . '.' : 'Não há descrições de manutenção nos registos.']],
                ['titulo' => '5. Registos e informações complementares', 'linhas' => [$usuariosMaquinas !== '' ? 'Utilizadores responsáveis pelos lançamentos: ' . $usuariosMaquinas . '.' : 'Não há utilizadores identificados nos registos.', 'Foram incluídas observações em ' . number_format($comObservacoesMaquinas, 0, ',', '.') . ' registos e anexos em ' . number_format($comAnexosMaquinas, 0, ',', '.') . ' registos.', $observacoesMaquinas !== '' ? 'Observações mais recorrentes: ' . $observacoesMaquinas . '.' : 'Não foram incluídas observações no período.']],
                ['titulo' => '6. Síntese do período', 'linhas' => ['Entre ' . date('d/m/Y', strtotime($inicio)) . ' e ' . date('d/m/Y', strtotime($fim)) . ', foram registadas ' . number_format($totalMaquinas, 0, ',', '.') . ' monitorizações e ' . number_format($manutencoesMaquinas, 0, ',', '.') . ' ocorrências com manutenção indicada para ' . $nomeEquipamento . '. O histórico reúne temperaturas, estados e intervenções documentadas.']],
            ];
        } elseif ($modulo === 'legionella') {
            $camposSistema = [
                'GAT 1' => ['gat1_caldeira1' => 'Caldeira 1', 'gat1_caldeira2' => 'Caldeira 2', 'gat1_saida' => 'Saída', 'gat1_retorno1' => 'Retorno 1', 'gat1_retorno2' => 'Retorno 2', 'media_retorno_gat1' => 'Média de retorno', 'gat1_agua' => 'Água'],
                'GAT 2' => ['gat2_caldeira1' => 'Caldeira 1', 'gat2_caldeira2' => 'Caldeira 2', 'gat2_saida' => 'Saída', 'gat2_retorno1' => 'Retorno 1', 'gat2_retorno2' => 'Retorno 2', 'media_retorno_gat2' => 'Média de retorno', 'gat2_agua' => 'Água'],
            ];
            $temValorLegionella = static fn($valor): bool => $valor !== null && trim((string) $valor) !== '';
            $estatisticaParametro = static function (string $campo) use ($originais, $temValorLegionella): array {
                $valores = [];
                foreach ($originais as $registoLegionella) if ($temValorLegionella($registoLegionella[$campo] ?? null) && is_numeric($registoLegionella[$campo])) $valores[] = (float) $registoLegionella[$campo];
                return ['quantidade' => count($valores), 'min' => $valores ? min($valores) : null, 'max' => $valores ? max($valores) : null];
            };
            $resumoParametro = static function (string $rotulo, string $campo) use ($estatisticaParametro): string {
                $estatistica = $estatisticaParametro($campo);
                if ($estatistica['quantidade'] === 0) return $rotulo . ': sem valores registados.';
                return $rotulo . ': ' . number_format($estatistica['quantidade'], 0, ',', '.') . ' medições, entre ' . number_format($estatistica['min'], 2, ',', '.') . ' e ' . number_format($estatistica['max'], 2, ',', '.') . '.';
            };
            $contarSistema = static function (array $campos) use ($originais, $temValorLegionella): int {
                return count(array_filter($originais, static function (array $registo) use ($campos, $temValorLegionella): bool {
                    foreach (array_keys($campos) as $campo) if ($temValorLegionella($registo[$campo] ?? null)) return true;
                    return false;
                }));
            };
            $resumoSistema = static function (array $campos) use ($estatisticaParametro): string {
                $pontos = [];
                foreach ($campos as $campo => $rotulo) {
                    $estatistica = $estatisticaParametro($campo);
                    if ($estatistica['quantidade'] > 0) $pontos[] = $rotulo . ' (' . number_format($estatistica['quantidade'], 0, ',', '.') . ')';
                }
                return $pontos ? implode('; ', $pontos) : 'sem valores registados';
            };
            $quartosLegionella = $frequenciasInspecao($paraNarrativa, 'local');
            $quartosDistintosLegionella = count($quartosLegionella);
            $mesesLegionella = [];
            foreach ($originais as $r) {
                $mes = substr((string) ($r['data'] ?? ''), 0, 7);
                if ($mes !== '') $mesesLegionella[$mes] = ($mesesLegionella[$mes] ?? 0) + 1;
            }
            $comObsLegionella = count(array_filter($paraNarrativa, static fn(array $r): bool => $r['observacoes'] !== ''));
            $obsLegionella = $textoFrequenciasInspecao($frequenciasInspecao($paraNarrativa, 'observacoes'));
            $utilizadoresLegionella = $textoFrequenciasInspecao($frequenciasInspecao($paraNarrativa, 'usuario'));
            $gat1Legionella = $contarSistema($camposSistema['GAT 1']);
            $gat2Legionella = $contarSistema($camposSistema['GAT 2']);
            $narrativa = [
                ['titulo' => '1. Objetivo e âmbito', 'linhas' => ['Este relatório reúne as medições relacionadas com as medidas de prevenção da Legionella registadas no GatMan entre ' . date('d/m/Y', strtotime($inicio)) . ' e ' . date('d/m/Y', strtotime($fim)) . ', incluindo parâmetros da água e pontos dos sistemas dos edifícios GAT 1 e GAT 2.']],
                ['titulo' => '2. Resumo das medições', 'linhas' => ['No período foram registados ' . number_format(count($registos), 0, ',', '.') . ' medições, em ' . number_format($quartosDistintosLegionella, 0, ',', '.') . ' quartos ou locais identificados.', 'Há valores de pontos do sistema GAT 1 em ' . number_format($gat1Legionella, 0, ',', '.') . ' registos e do GAT 2 em ' . number_format($gat2Legionella, 0, ',', '.') . ' registos; um registo pode incluir pontos dos dois edifícios.', $mesesLegionella ? 'Distribuição mensal: ' . $textoDistribuicaoMensal($mesesLegionella) . '.' : 'Não foi possível apurar a distribuição mensal.']],
                ['titulo' => '3. Parâmetros de monitoramento', 'linhas' => [$resumoParametro('Temperatura da água quente', 'temp_quente'), $resumoParametro('Temperatura da água fria', 'temp_fria'), $resumoParametro('Cloro', 'cloro'), $resumoParametro('pH', 'ph'), 'Pontos do sistema GAT 1: ' . $resumoSistema($camposSistema['GAT 1']) . '.', 'Pontos do sistema GAT 2: ' . $resumoSistema($camposSistema['GAT 2']) . '.']],
                ['titulo' => '4. Registos e informações complementares', 'linhas' => ['Foram registadas observações em ' . number_format($comObsLegionella, 0, ',', '.') . ' medições.', $obsLegionella !== '' ? 'Observações mais recorrentes: ' . $obsLegionella . '.' : 'Não foram introduzidas observações no período.', $utilizadoresLegionella !== '' ? 'Utilizadores com mais lançamentos: ' . $utilizadoresLegionella . '.' : 'Não há utilizadores identificados nos registos.']],
                ['titulo' => '5. Síntese do período', 'linhas' => ['No período de ' . date('d/m/Y', strtotime($inicio)) . ' a ' . date('d/m/Y', strtotime($fim)) . ', foram contabilizadas ' . number_format(count($registos), 0, ',', '.') . ' medições de prevenção da Legionella, com valores para parâmetros da água e pontos de controlo dos sistemas GAT 1 e GAT 2 conforme o preenchimento de cada registo.']],
            ];
        } elseif ($modulo === 'filtros_manutencao') {
            $totalHvac = count($registos);
            $locaisHvac = $frequenciasInspecao($paraNarrativa, 'local');
            $tecnicosHvac = $frequenciasInspecao($paraNarrativa, 'tecnico');
            $servicosHvac = $frequenciasInspecao(array_map(static fn(array $r): array => ['servico' => $r['manutencao'] ?? ''], $originais), 'servico');
            $usuariosHvac = $textoFrequenciasInspecao($frequenciasInspecao($paraNarrativa, 'usuario'));
            $obsHvac = $textoFrequenciasInspecao($frequenciasInspecao($paraNarrativa, 'observacoes'));
            $comObservacoesHvac = count(array_filter($paraNarrativa, static fn(array $r): bool => $r['observacoes'] !== ''));
            $comAnexosHvac = count(array_filter($paraNarrativa, static fn(array $r): bool => $r['anexo'] !== ''));
            $mesesHvac = [];
            foreach ($originais as $r) {
                $mes = substr((string) ($r['data'] ?? ''), 0, 7);
                if ($mes !== '') $mesesHvac[$mes] = ($mesesHvac[$mes] ?? 0) + 1;
            }
            $destaqueTecnico = $tecnicosHvac[0] ?? null;
            $percentualTecnico = $destaqueTecnico && $totalHvac > 0 ? number_format(($destaqueTecnico['quantidade'] / $totalHvac) * 100, 1, ',', '.') . '%' : '0%';
            $narrativa = [
                ['titulo' => '1. Objetivo e âmbito', 'linhas' => ['Este relatório apresenta as manutenções de filtros HVAC registadas no GatMan entre ' . date('d/m/Y', strtotime($inicio)) . ' e ' . date('d/m/Y', strtotime($fim)) . ', incluindo locais atendidos, serviços descritos, técnicos e informações complementares.']],
                ['titulo' => '2. Resumo das manutenções', 'linhas' => ['Foram registados ' . number_format($totalHvac, 0, ',', '.') . ' serviços de manutenção em ' . number_format(count($locaisHvac), 0, ',', '.') . ' locais distintos.', $mesesHvac ? 'Distribuição mensal: ' . $textoDistribuicaoMensal($mesesHvac) . '.' : 'Não foi possível apurar a distribuição mensal.']],
                ['titulo' => '3. Técnicos responsáveis', 'linhas' => ['As atividades foram atribuídas a ' . number_format(count($tecnicosHvac), 0, ',', '.') . ' técnicos identificados.', $tecnicosHvac ? 'Distribuição dos serviços: ' . $textoFrequenciasInspecao($tecnicosHvac) . '.' : 'Não há técnicos identificados nos registos.', $destaqueTecnico ? 'O técnico com mais intervenções foi ' . $destaqueTecnico['valor'] . ', com ' . number_format($destaqueTecnico['quantidade'], 0, ',', '.') . ' serviços (' . $percentualTecnico . ' do total).' : 'Não foi possível identificar um técnico em destaque.']],
                ['titulo' => '4. Serviços e locais atendidos', 'linhas' => [$servicosHvac ? 'Serviços descritos com maior frequência: ' . $textoFrequenciasInspecao($servicosHvac) . '.' : 'Não há descrições de serviços nos registos.', $locaisHvac ? 'Locais com mais intervenções: ' . $textoFrequenciasInspecao($locaisHvac) . '.' : 'Não há locais identificados nos registos.']],
                ['titulo' => '5. Registos e informações complementares', 'linhas' => ['Foram incluídas observações em ' . number_format($comObservacoesHvac, 0, ',', '.') . ' registos e anexos em ' . number_format($comAnexosHvac, 0, ',', '.') . ' registos.', $usuariosHvac !== '' ? 'Utilizadores com mais lançamentos: ' . $usuariosHvac . '.' : 'Não há utilizadores identificados nos registos.', $obsHvac !== '' ? 'Observações mais recorrentes: ' . $obsHvac . '.' : 'Não foram registadas observações.']],
                ['titulo' => '6. Síntese do período', 'linhas' => ['No período foram registados ' . number_format($totalHvac, 0, ',', '.') . ' serviços de manutenção de filtros HVAC, distribuídos por ' . number_format(count($locaisHvac), 0, ',', '.') . ' locais e ' . number_format(count($tecnicosHvac), 0, ',', '.') . ' técnicos identificados.']],
            ];
        } elseif ($modulo === 'pragas') {
            $totalPragas = count($registos);
            $preventivasPragas = count(array_filter($originais, static fn(array $r): bool => strtolower(trim((string) ($r['tipo'] ?? ''))) === 'preventiva'));
            $corretivasPragas = count(array_filter($originais, static fn(array $r): bool => strtolower(trim((string) ($r['tipo'] ?? ''))) === 'corretiva'));
            $locaisPragas = $frequenciasInspecao($paraNarrativa, 'local');
            $empresasPragas = $frequenciasInspecao($paraNarrativa, 'empresa');
            $tecnicosPragas = $frequenciasInspecao($paraNarrativa, 'tecnico');
            $motivosPragas = $frequenciasInspecao($paraNarrativa, 'problema');
            $usuariosPragas = $frequenciasInspecao($paraNarrativa, 'usuario');
            $observacoesPragas = $frequenciasInspecao($paraNarrativa, 'observacoes');
            $comObservacoesPragas = count(array_filter($paraNarrativa, static fn(array $r): bool => $r['observacoes'] !== ''));
            $comAnexosPragas = count(array_filter($paraNarrativa, static fn(array $r): bool => $r['anexo'] !== ''));
            $empresaDestaque = $empresasPragas[0] ?? null;
            $percentualEmpresa = $empresaDestaque && $totalPragas > 0 ? number_format(($empresaDestaque['quantidade'] / $totalPragas) * 100, 1, ',', '.') . '%' : '0%';
            $textoTiposPragas = [];
            if ($preventivasPragas > 0) $textoTiposPragas[] = number_format($preventivasPragas, 0, ',', '.') . ' preventivos';
            if ($corretivasPragas > 0) $textoTiposPragas[] = number_format($corretivasPragas, 0, ',', '.') . ' corretivos';
            $outrosTiposPragas = $totalPragas - $preventivasPragas - $corretivasPragas;
            if ($outrosTiposPragas > 0) $textoTiposPragas[] = number_format($outrosTiposPragas, 0, ',', '.') . ' com outro tipo ou sem tipo indicado';
            $narrativa = [
                ['titulo' => '1. Objetivo e âmbito', 'linhas' => ['Este relatório apresenta os serviços de controlo de pragas registados no GatMan entre ' . date('d/m/Y', strtotime($inicio)) . ' e ' . date('d/m/Y', strtotime($fim)) . ', incluindo tipos de atendimento, locais, empresas, técnicos e informações complementares.']],
                ['titulo' => '2. Resumo dos serviços', 'linhas' => ['No período foram registados ' . number_format($totalPragas, 0, ',', '.') . ' atendimentos de controlo de pragas, distribuídos por ' . number_format(count($locaisPragas), 0, ',', '.') . ' locais.', 'Distribuição por tipo: ' . ($textoTiposPragas ? implode('; ', $textoTiposPragas) . '.' : 'não há tipos identificados.')]],
                ['titulo' => '3. Empresas prestadoras', 'linhas' => ['Os serviços foram realizados por ' . number_format(count($empresasPragas), 0, ',', '.') . ' empresas identificadas.', $empresasPragas ? 'Distribuição dos registos por empresa: ' . $textoFrequenciasInspecao($empresasPragas) . '.' : 'Não há empresas identificadas nos registos.', $empresaDestaque ? 'A empresa com mais atendimentos foi ' . $empresaDestaque['valor'] . ', com ' . number_format($empresaDestaque['quantidade'], 0, ',', '.') . ' registos (' . $percentualEmpresa . ' do total).' : 'Não foi possível identificar uma empresa em destaque.']],
                ['titulo' => '4. Locais e motivos dos atendimentos', 'linhas' => [$locaisPragas ? 'Locais com mais atendimentos: ' . $textoFrequenciasInspecao($locaisPragas) . '.' : 'Não há locais identificados nos registos.', $motivosPragas ? 'Motivos registados com maior frequência: ' . $textoFrequenciasInspecao($motivosPragas) . '.' : 'Não foram indicados motivos para os atendimentos.']],
                ['titulo' => '5. Técnicos responsáveis', 'linhas' => ['Os registos identificam ' . number_format(count($tecnicosPragas), 0, ',', '.') . ' técnicos.', $tecnicosPragas ? 'Distribuição dos atendimentos por técnico: ' . $textoFrequenciasInspecao($tecnicosPragas) . '.' : 'Não há técnicos identificados nos registos.', $tecnicosPragas ? 'O técnico com mais atendimentos foi ' . $tecnicosPragas[0]['valor'] . ', com ' . number_format($tecnicosPragas[0]['quantidade'], 0, ',', '.') . ' serviços.' : 'Não foi possível identificar um técnico em destaque.']],
                ['titulo' => '6. Registos e informações complementares', 'linhas' => ['Foram incluídas observações em ' . number_format($comObservacoesPragas, 0, ',', '.') . ' registos e anexos em ' . number_format($comAnexosPragas, 0, ',', '.') . ' registos.', $usuariosPragas ? 'Utilizadores responsáveis pelos lançamentos: ' . $textoFrequenciasInspecao($usuariosPragas) . '.' : 'Não há utilizadores identificados nos registos.', $observacoesPragas ? 'Observações mais recorrentes: ' . $textoFrequenciasInspecao($observacoesPragas) . '.' : 'Não foram incluídas observações no período.']],
                ['titulo' => '7. Síntese do período', 'linhas' => ['Entre ' . date('d/m/Y', strtotime($inicio)) . ' e ' . date('d/m/Y', strtotime($fim)) . ', foram registados ' . number_format($totalPragas, 0, ',', '.') . ' atendimentos de controlo de pragas, realizados por ' . number_format(count($empresasPragas), 0, ',', '.') . ' empresas e distribuídos por ' . number_format(count($locaisPragas), 0, ',', '.') . ' locais. O histórico consolida os tipos de atendimento, os prestadores, os técnicos identificados e as informações complementares.']],
            ];
        } elseif ($modulo === 'filtros_inspecao') {
            $totalTrocas = count($registos);
            $feitosFiltros = count(array_filter($originais, static fn(array $r): bool => strtolower(trim((string) ($r['status'] ?? ''))) === 'feito'));
            $dndFiltros = count(array_filter($originais, static fn(array $r): bool => strtolower(trim((string) ($r['status'] ?? ''))) === 'dnd'));
            $locaisFiltros = $frequenciasInspecao($paraNarrativa, 'local');
            $usuariosFiltros = $frequenciasInspecao($paraNarrativa, 'usuario');
            $mesesTrocas = [];
            foreach ($originais as $r) {
                if (strtolower(trim((string) ($r['status'] ?? ''))) !== 'feito') continue;
                $mes = substr((string) ($r['data'] ?? ''), 0, 7);
                if ($mes !== '') $mesesTrocas[$mes] = ($mesesTrocas[$mes] ?? 0) + 1;
            }
            $registosDnd = array_map(static fn(array $r): array => ['local' => $r['local'] ?? ''], array_filter($originais, static fn(array $r): bool => strtolower(trim((string) ($r['status'] ?? ''))) === 'dnd'));
            $locaisDnd = $frequenciasInspecao($registosDnd, 'local');
            $destaqueUsuario = $usuariosFiltros[0] ?? null;
            $narrativa = [
                ['titulo' => '1. Objetivo e âmbito', 'linhas' => ['Este relatório apresenta o histórico das trocas de filtros HVAC registadas no GatMan entre ' . date('d/m/Y', strtotime($inicio)) . ' e ' . date('d/m/Y', strtotime($fim)), 'O registo contém uma ocorrência por local e ciclo; não existe um campo de quantidade de filtros substituídos.']],
                ['titulo' => '2. Resumo das trocas', 'linhas' => ['Foram registadas ' . number_format($totalTrocas, 0, ',', '.') . ' ocorrências: ' . number_format($feitosFiltros, 0, ',', '.') . ' com estado Feito e ' . number_format($dndFiltros, 0, ',', '.') . ' com indicação DND, em ' . number_format(count($locaisFiltros), 0, ',', '.') . ' locais distintos.', $locaisFiltros ? 'Locais com mais ocorrências: ' . $textoFrequenciasInspecao($locaisFiltros) . '.' : 'Não há locais identificados nos registos.']],
                ['titulo' => '3. Acompanhamento das atividades', 'linhas' => ['Os registos identificam ' . number_format(count($usuariosFiltros), 0, ',', '.') . ' utilizadores.', $usuariosFiltros ? 'Distribuição dos acompanhamentos: ' . $textoFrequenciasInspecao($usuariosFiltros) . '.' : 'Não há utilizadores identificados nos registos.', $destaqueUsuario ? 'O utilizador com mais acompanhamentos foi ' . $destaqueUsuario['valor'] . ', presente em ' . number_format($destaqueUsuario['quantidade'], 0, ',', '.') . ' registos.' : 'Não foi possível identificar um utilizador em destaque.']],
                ['titulo' => '4. Quartos DND', 'linhas' => ['Foram identificadas ' . number_format($dndFiltros, 0, ',', '.') . ' ocorrências com indicação DND. Esta condição assinala que a verificação ou troca não pôde ser realizada naquele registo.', $locaisDnd ? 'Locais com indicação DND: ' . $textoFrequenciasInspecao($locaisDnd) . '.' : 'Não há locais com indicação DND no período.']],
                ['titulo' => '5. Histórico de substituições', 'linhas' => [$mesesTrocas ? 'A distribuição mensal das ocorrências com estado Feito foi: ' . $textoDistribuicaoMensal($mesesTrocas) . '.' : 'Não há substituições assinaladas como Feito para acompanhar ao longo dos meses.']],
                ['titulo' => '6. Síntese do período', 'linhas' => ['Entre ' . date('d/m/Y', strtotime($inicio)) . ' e ' . date('d/m/Y', strtotime($fim)) . ', foram registadas ' . number_format($totalTrocas, 0, ',', '.') . ' ocorrências de troca de filtros, incluindo ' . number_format($feitosFiltros, 0, ',', '.') . ' com estado Feito e ' . number_format($dndFiltros, 0, ',', '.') . ' com indicação DND, em ' . number_format(count($locaisFiltros), 0, ',', '.') . ' locais distintos. O sistema não recolhe uma quantidade individual de filtros por ocorrência.']],
            ];
        } elseif ($modulo === 'gas') {
            $leiturasCalculo = $originais;
            $anterior = $pdo->prepare('SELECT id, data, gas_gat1, gas_gat2 FROM medicao_gas WHERE data < :inicio AND (gas_gat1 IS NOT NULL OR gas_gat2 IS NOT NULL) ORDER BY data ASC, id ASC');
            $anterior->execute([':inicio' => $inicio]);
            $leiturasAnteriores = $anterior->fetchAll(PDO::FETCH_ASSOC);
            if ($leiturasAnteriores) $leiturasCalculo = array_merge($leiturasAnteriores, $leiturasCalculo);
            usort($leiturasCalculo, static fn(array $a, array $b): int => strcmp((string) $a['data'], (string) $b['data']) ?: ((int) $a['id'] <=> (int) $b['id']));
            $consumos = [];
            foreach (['gas_gat1', 'gas_gat2'] as $campoGas) {
                $consumos[$campoGas] = ['total' => 0.0, 'meses' => [], 'resets' => 0, 'sem_base' => 0];
                $leituraAnteriorValor = null;
                foreach ($leiturasCalculo as $leituraGas) {
                    $valorAtual = $leituraGas[$campoGas] ?? null;
                    if ($valorAtual === null || trim((string) $valorAtual) === '') continue;
                    $valorAtual = (float) $valorAtual;
                    $dataGas = (string) ($leituraGas['data'] ?? '');
                    if ($dataGas >= $inicio && $dataGas <= $fim) {
                        if ($leituraAnteriorValor === null) {
                            $consumos[$campoGas]['sem_base']++;
                        } elseif ($valorAtual < $leituraAnteriorValor) {
                            $consumos[$campoGas]['resets']++;
                        } else {
                            $variacao = $valorAtual - $leituraAnteriorValor;
                            $consumos[$campoGas]['total'] += $variacao;
                            $mesGas = substr($dataGas, 0, 7);
                            $consumos[$campoGas]['meses'][$mesGas] = ($consumos[$campoGas]['meses'][$mesGas] ?? 0) + $variacao;
                        }
                    }
                    $leituraAnteriorValor = $valorAtual;
                }
            }
            $formatarGas = static fn(float $valor): string => number_format($valor, 2, ',', '.') . ' unidades do contador';
            $resumoMesGas = static function (array $meses, bool $maior) use ($formatarGas): string {
                if (!$meses) return 'Não foi possível apurar variações mensais com as leituras disponíveis.';
                $mesesPt = ['01' => 'janeiro', '02' => 'fevereiro', '03' => 'março', '04' => 'abril', '05' => 'maio', '06' => 'junho', '07' => 'julho', '08' => 'agosto', '09' => 'setembro', '10' => 'outubro', '11' => 'novembro', '12' => 'dezembro'];
                $valorExtremo = $maior ? max($meses) : min($meses);
                $mesesExtremos = array_keys(array_filter($meses, static fn(float $valor): bool => abs($valor - $valorExtremo) < 0.00001));
                $rotulos = array_map(static fn(string $mes): string => ($mesesPt[substr($mes, 5, 2)] ?? $mes) . ' de ' . substr($mes, 0, 4), $mesesExtremos);
                return implode(' e ', $rotulos) . ', com ' . $formatarGas((float) $valorExtremo);
            };
            $totalLeiturasGas = count($originais);
            $qtdLeiturasGat1 = count(array_filter($originais, static fn(array $r): bool => isset($r['gas_gat1']) && trim((string) $r['gas_gat1']) !== ''));
            $qtdLeiturasGat2 = count(array_filter($originais, static fn(array $r): bool => isset($r['gas_gat2']) && trim((string) $r['gas_gat2']) !== ''));
            $obsGas = count(array_filter($originais, static fn(array $r): bool => trim((string) ($r['obs'] ?? '')) !== ''));
            $usuariosGas = $textoFrequenciasInspecao($frequenciasInspecao($paraNarrativa, 'usuario'));
            $intervalosSemBaseGas = $consumos['gas_gat1']['sem_base'] + $consumos['gas_gat2']['sem_base'];
            $comparacaoGas = $qtdLeiturasGat1 === 0 || $qtdLeiturasGat2 === 0
                ? 'Não há leituras suficientes nos dois contadores para comparar as variações.'
                : (abs($consumos['gas_gat1']['total'] - $consumos['gas_gat2']['total']) < 0.00001
                    ? 'As variações acumuladas calculáveis foram iguais nos dois edifícios.'
                    : 'A variação acumulada calculável foi superior no ' . ($consumos['gas_gat1']['total'] > $consumos['gas_gat2']['total'] ? 'GAT 1' : 'GAT 2') . '.');
            $consumoGat1 = $qtdLeiturasGat1 > 0 ? $formatarGas($consumos['gas_gat1']['total']) : 'não há leituras de GAT 1 no período';
            $consumoGat2 = $qtdLeiturasGat2 > 0 ? $formatarGas($consumos['gas_gat2']['total']) : 'não há leituras de GAT 2 no período';
            $avisosResetGas = $consumos['gas_gat1']['resets'] + $consumos['gas_gat2']['resets'];
            $narrativa = [
                ['titulo' => '1. Objetivo e âmbito', 'linhas' => ['Este relatório sintetiza as leituras dos contadores de gás dos edifícios GAT 1 e GAT 2 registadas no GatMan entre ' . date('d/m/Y', strtotime($inicio)) . ' e ' . date('d/m/Y', strtotime($fim)) . '.']],
                ['titulo' => '2. Resumo das leituras', 'linhas' => ['No período foram registados ' . number_format($totalLeiturasGas, 0, ',', '.') . ' lançamentos de leitura.', 'A variação acumulada calculável foi de ' . $consumoGat1 . ' no GAT 1 e ' . $consumoGat2 . ' no GAT 2. Estes valores correspondem à diferença entre leituras consecutivas; quando a primeira leitura do período não tem uma leitura anterior disponível, esse intervalo não é contabilizado.', $intervalosSemBaseGas > 0 ? number_format($intervalosSemBaseGas, 0, ',', '.') . ' intervalos ficaram sem leitura anterior para cálculo.' : 'Não foi necessário excluir intervalos por falta de leitura anterior.']],
                ['titulo' => '3. Evolução do consumo', 'linhas' => ['No GAT 1, a maior variação mensal foi em ' . $resumoMesGas($consumos['gas_gat1']['meses'], true) . ', e a menor em ' . $resumoMesGas($consumos['gas_gat1']['meses'], false) . '.', 'No GAT 2, a maior variação mensal foi em ' . $resumoMesGas($consumos['gas_gat2']['meses'], true) . ', e a menor em ' . $resumoMesGas($consumos['gas_gat2']['meses'], false) . '.']],
                ['titulo' => '4. Comparação entre os edifícios', 'linhas' => [$comparacaoGas, $avisosResetGas > 0 ? 'Foram identificadas ' . $avisosResetGas . ' descidas de leitura, que podem corresponder a reinícios do contador; essas variações não foram somadas como consumo.' : 'Não foram identificadas descidas entre leituras consecutivas no período.']],
                ['titulo' => '5. Observações e registos complementares', 'linhas' => ['Foram registadas observações em ' . number_format($obsGas, 0, ',', '.') . ' lançamentos.', $usuariosGas !== '' ? 'Utilizadores com mais lançamentos: ' . $usuariosGas . '.' : 'Não há utilizadores identificados nos lançamentos.']],
                ['titulo' => '6. Síntese do período', 'linhas' => ['As leituras permitem acompanhar os valores registados em cada contador e as respetivas variações entre lançamentos consecutivos. As descidas de leitura e os intervalos sem valor anterior disponível devem ser considerados na interpretação dos totais.']],
                ['titulo' => 'Registos detalhados', 'linhas' => ['A tabela seguinte apresenta as datas, os valores dos contadores GAT 1 e GAT 2, as observações e os utilizadores responsáveis pelos lançamentos.']],
            ];
        } elseif ($modulo === 'inspecoes_quartos') {
            $totalInspecoes = count($registos);
            $quartos = array_values(array_filter(array_map(static fn(array $item): string => trim((string) ($item['local'] ?? '')), $paraNarrativa)));
            $quartosUnicos = array_values(array_unique($quartos));
            $dias = array_values(array_unique(array_map(static fn(array $item): string => substr((string) ($item['data'] ?? ''), 0, 10), $originais)));
            $porMesInspecao = [];
            foreach ($originais as $registoInspecao) {
                $mesInspecao = substr((string) ($registoInspecao['data'] ?? ''), 0, 7);
                if ($mesInspecao !== '') $porMesInspecao[$mesInspecao] = ($porMesInspecao[$mesInspecao] ?? 0) + 1;
            }
            ksort($porMesInspecao);
            $mesesInspecaoPt = ['01' => 'janeiro', '02' => 'fevereiro', '03' => 'março', '04' => 'abril', '05' => 'maio', '06' => 'junho', '07' => 'julho', '08' => 'agosto', '09' => 'setembro', '10' => 'outubro', '11' => 'novembro', '12' => 'dezembro'];
            $distribuicaoTemporal = implode('; ', array_map(static fn(string $mes, int $quantidade): string => ($mesesInspecaoPt[substr($mes, 5, 2)] ?? $mes) . ' de ' . substr($mes, 0, 4) . ': ' . $quantidade, array_keys($porMesInspecao), array_values($porMesInspecao)));
            $comObservacoes = count(array_filter($paraNarrativa, static fn(array $item): bool => $item['observacoes'] !== ''));
            $observacoesFrequentes = $textoFrequenciasInspecao($frequenciasInspecao($paraNarrativa, 'observacoes'));
            $quartosFrequentes = $textoFrequenciasInspecao($frequenciasInspecao($paraNarrativa, 'local'));
            $repetidos = array_values(array_filter($frequenciasInspecao($paraNarrativa, 'local'), static fn(array $item): bool => $item['quantidade'] > 1));
            $usuariosInspecao = $textoFrequenciasInspecao($frequenciasInspecao($paraNarrativa, 'usuario'));
            $narrativa = [
                ['titulo' => '1. Objetivo e âmbito', 'linhas' => ['Este relatório sintetiza as inspeções de quartos registadas no GatMan entre ' . date('d/m/Y', strtotime($inicio)) . ' e ' . date('d/m/Y', strtotime($fim)) . ', incluindo a distribuição por quarto, as observações e os utilizadores responsáveis pelos lançamentos.']],
                ['titulo' => '2. Resumo das inspeções', 'linhas' => ['No período foram registados ' . number_format($totalInspecoes, 0, ',', '.') . ' registos de inspeção, abrangendo ' . number_format(count($quartosUnicos), 0, ',', '.') . ' quartos distintos.', 'As inspeções foram distribuídas por ' . number_format(count($dias), 0, ',', '.') . ' dias diferentes.', $distribuicaoTemporal !== '' ? 'Distribuição mensal dos registos: ' . $distribuicaoTemporal . '.' : 'Não foi possível determinar a distribuição temporal dos registos.']],
                ['titulo' => '3. Abrangência das inspeções', 'linhas' => [$quartosFrequentes !== '' ? 'Quartos com mais registos: ' . $quartosFrequentes . '.' : 'Não há quartos identificados nos registos.', $repetidos ? 'Quartos com inspeções repetidas no período: ' . $textoFrequenciasInspecao($repetidos) . '.' : 'Não há quartos com mais de uma inspeção no período.']],
                ['titulo' => '4. Observações registadas', 'linhas' => ['Foram introduzidas observações em ' . number_format($comObservacoes, 0, ',', '.') . ' registos.', $observacoesFrequentes !== '' ? 'Observações mais recorrentes: ' . $observacoesFrequentes . '.' : 'Não foram registadas observações no período.']],
                ['titulo' => '5. Registos e acompanhamento', 'linhas' => [$usuariosInspecao !== '' ? 'Utilizadores com mais lançamentos: ' . $usuariosInspecao . '.' : 'Não há utilizadores identificados nos lançamentos.']],
                ['titulo' => '6. Síntese do período', 'linhas' => ['Foram documentados ' . number_format($totalInspecoes, 0, ',', '.') . ' registos de inspeção em ' . number_format(count($quartosUnicos), 0, ',', '.') . ' quartos distintos. Os dados permitem acompanhar a distribuição das inspeções e consultar as observações associadas a cada quarto.']],
                ['titulo' => 'Registos detalhados', 'linhas' => ['A tabela seguinte apresenta as datas das inspeções, os respetivos quartos, as observações e os utilizadores responsáveis pelos lançamentos.']],
            ];
        } elseif ($modulo === 'seguranca_sensores') {
            $totalInspecoesSensores = count($registos);
            $feitosSensores = count(array_filter($originais, static fn(array $r): bool => strtolower(trim((string) ($r['status'] ?? ''))) === 'feito'));
            $dndSensores = count(array_filter($originais, static fn(array $r): bool => strtolower(trim((string) ($r['status'] ?? ''))) === 'dnd'));
            $locaisSensores = $frequenciasInspecao($paraNarrativa, 'local');
            $utilizadoresSensores = $frequenciasInspecao($paraNarrativa, 'usuario');
            $observacoesSensores = $textoFrequenciasInspecao($frequenciasInspecao($paraNarrativa, 'observacoes'));
            $comObservacoesSensores = count(array_filter($paraNarrativa, static fn(array $r): bool => $r['observacoes'] !== ''));
            $diasSensores = [];
            $mesesSensores = [];
            $mesesFeitosSensores = [];
            $registosDndSensores = [];
            foreach ($originais as $r) {
                $data = (string) ($r['data'] ?? '');
                if ($data !== '') {
                    $diasSensores[substr($data, 0, 10)] = true;
                    $mes = substr($data, 0, 7);
                    $mesesSensores[$mes] = ($mesesSensores[$mes] ?? 0) + 1;
                    if (strtolower(trim((string) ($r['status'] ?? ''))) === 'feito') $mesesFeitosSensores[$mes] = ($mesesFeitosSensores[$mes] ?? 0) + 1;
                }
                if (strtolower(trim((string) ($r['status'] ?? ''))) === 'dnd') $registosDndSensores[] = ['local' => $r['local'] ?? ''];
            }
            $locaisDndSensores = $frequenciasInspecao($registosDndSensores, 'local');
            $repeticoesSensores = array_values(array_filter($locaisSensores, static fn(array $item): bool => $item['quantidade'] > 1));
            $narrativa = [
                ['titulo' => '1. Objetivo e âmbito', 'linhas' => ['Este relatório apresenta as inspeções de sensores de incêndio registadas no GatMan entre ' . date('d/m/Y', strtotime($inicio)) . ' e ' . date('d/m/Y', strtotime($fim)) . ', incluindo os locais, os estados, as observações e os utilizadores responsáveis pelos lançamentos.']],
                ['titulo' => '2. Resumo das inspeções', 'linhas' => ['Foram registadas ' . number_format($totalInspecoesSensores, 0, ',', '.') . ' ocorrências em ' . number_format(count($locaisSensores), 0, ',', '.') . ' locais distintos: ' . number_format($feitosSensores, 0, ',', '.') . ' com estado Feito e ' . number_format($dndSensores, 0, ',', '.') . ' com indicação DND.', 'As ocorrências foram registadas em ' . number_format(count($diasSensores), 0, ',', '.') . ' dias diferentes.', $mesesSensores ? 'Distribuição mensal: ' . $textoDistribuicaoMensal($mesesSensores) . '.' : 'Não foi possível apurar a distribuição mensal.']],
                ['titulo' => '3. Locais abrangidos', 'linhas' => [$locaisSensores ? 'Locais com mais registos: ' . $textoFrequenciasInspecao($locaisSensores) . '.' : 'Não há locais identificados nos registos.', $repeticoesSensores ? 'Locais com mais de um registo no período: ' . $textoFrequenciasInspecao($repeticoesSensores) . '.' : 'Não há locais com inspeções repetidas no período.']],
                ['titulo' => '4. Registos DND', 'linhas' => ['Foram identificadas ' . number_format($dndSensores, 0, ',', '.') . ' ocorrências com indicação DND. Esta condição assinala que a inspeção do sensor não pôde ser realizada naquele registo.', $locaisDndSensores ? 'Locais com indicação DND: ' . $textoFrequenciasInspecao($locaisDndSensores) . '.' : 'Não há locais com indicação DND no período.']],
                ['titulo' => '5. Observações e responsáveis', 'linhas' => ['Foram registadas observações em ' . number_format($comObservacoesSensores, 0, ',', '.') . ' ocorrências.', $observacoesSensores !== '' ? 'Observações mais recorrentes: ' . $observacoesSensores . '.' : 'Não foram registadas observações no período.', $utilizadoresSensores ? 'Distribuição dos lançamentos por utilizador: ' . $textoFrequenciasInspecao($utilizadoresSensores) . '.' : 'Não há utilizadores identificados nos registos.']],
                ['titulo' => '6. Síntese do período', 'linhas' => ['Entre ' . date('d/m/Y', strtotime($inicio)) . ' e ' . date('d/m/Y', strtotime($fim)) . ', foram registadas ' . number_format($totalInspecoesSensores, 0, ',', '.') . ' ocorrências de inspeção de sensores em ' . number_format(count($locaisSensores), 0, ',', '.') . ' locais distintos. A distribuição mensal dos registos com estado Feito foi ' . ($mesesFeitosSensores ? $textoDistribuicaoMensal($mesesFeitosSensores) : 'inexistente neste período') . '.']],
            ];
        } elseif ($modulo === 'seguranca_botoeiras') {
            $totalBotoeiras = count($registos);
            $feitasBotoeiras = count(array_filter($originais, static fn(array $r): bool => strtolower(trim((string) ($r['status'] ?? ''))) === 'feito'));
            $dndBotoeiras = count(array_filter($originais, static fn(array $r): bool => strtolower(trim((string) ($r['status'] ?? ''))) === 'dnd'));
            $locaisBotoeiras = $frequenciasInspecao($paraNarrativa, 'local');
            $edificiosBotoeiras = $frequenciasInspecao(array_map(static fn(array $r): array => ['edificio' => $r['edificio'] ?? ''], $originais), 'edificio');
            $usuariosBotoeiras = $frequenciasInspecao($paraNarrativa, 'usuario');
            $observacoesBotoeiras = $textoFrequenciasInspecao($frequenciasInspecao($paraNarrativa, 'observacoes'));
            $totalObservacoesBotoeiras = count(array_filter($paraNarrativa, static fn(array $r): bool => $r['observacoes'] !== ''));
            $diasBotoeiras = [];
            $mesesBotoeiras = [];
            foreach ($originais as $r) {
                $dataBotoeira = (string) ($r['data'] ?? '');
                if ($dataBotoeira === '') continue;
                $diasBotoeiras[substr($dataBotoeira, 0, 10)] = true;
                $mesBotoeira = substr($dataBotoeira, 0, 7);
                $mesesBotoeiras[$mesBotoeira] = ($mesesBotoeiras[$mesBotoeira] ?? 0) + 1;
            }
            $narrativa = [
                ['titulo' => '1. Objetivo e âmbito', 'linhas' => ['Este relatório reúne as inspeções de botoeiras dos edifícios GAT 1 e GAT 2 registadas no GatMan entre ' . date('d/m/Y', strtotime($inicio)) . ' e ' . date('d/m/Y', strtotime($fim)) . ', incluindo a distribuição por edifício e local, os estados e as observações.']],
                ['titulo' => '2. Resumo das inspeções', 'linhas' => ['Foram registados ' . number_format($totalBotoeiras, 0, ',', '.') . ' registos de inspeção em ' . number_format(count($locaisBotoeiras), 0, ',', '.') . ' locais distintos: ' . number_format($feitasBotoeiras, 0, ',', '.') . ' com estado Feito e ' . number_format($dndBotoeiras, 0, ',', '.') . ' com indicação DND.', 'As verificações abrangeram ' . number_format(count($edificiosBotoeiras), 0, ',', '.') . ' edifícios e foram registadas em ' . number_format(count($diasBotoeiras), 0, ',', '.') . ' dias diferentes.', $mesesBotoeiras ? 'Distribuição mensal: ' . $textoDistribuicaoMensal($mesesBotoeiras) . '.' : 'Não foi possível apurar a distribuição mensal.']],
                ['titulo' => '3. Edifícios e locais abrangidos', 'linhas' => [$edificiosBotoeiras ? 'Distribuição por edifício: ' . $textoFrequenciasInspecao($edificiosBotoeiras) . '.' : 'Não há edifícios identificados nos registos.', $locaisBotoeiras ? 'Locais com mais registos: ' . $textoFrequenciasInspecao($locaisBotoeiras) . '.' : 'Não há locais identificados nos registos.']],
                ['titulo' => '4. Estados das botoeiras', 'linhas' => ['Foram assinalados ' . number_format($feitasBotoeiras, 0, ',', '.') . ' registos como Feito e ' . number_format($dndBotoeiras, 0, ',', '.') . ' como DND.', $dndBotoeiras ? 'A indicação DND identifica os locais em que a inspeção não pôde ser realizada naquele momento.' : 'Não foram registadas indicações DND no período.']],
                ['titulo' => '5. Observações e responsáveis', 'linhas' => ['Foram incluídas observações em ' . number_format($totalObservacoesBotoeiras, 0, ',', '.') . ' registos.', $observacoesBotoeiras !== '' ? 'Observações mais recorrentes: ' . $observacoesBotoeiras . '.' : 'Não foram registadas observações no período.', $usuariosBotoeiras ? 'Utilizadores responsáveis pelos lançamentos: ' . $textoFrequenciasInspecao($usuariosBotoeiras) . '.' : 'Não há utilizadores identificados nos registos.']],
                ['titulo' => '6. Síntese do período', 'linhas' => ['Entre ' . date('d/m/Y', strtotime($inicio)) . ' e ' . date('d/m/Y', strtotime($fim)) . ', foram documentadas ' . number_format($totalBotoeiras, 0, ',', '.') . ' inspeções de botoeiras nos edifícios GAT 1 e GAT 2. O histórico permite acompanhar os locais verificados e distinguir os registos Feito das situações DND.']],
                ['titulo' => 'Registos detalhados', 'linhas' => ['A tabela seguinte apresenta as datas, os edifícios, os andares, os locais, os estados, as observações e os utilizadores responsáveis pelos lançamentos.']],
            ];
        } elseif ($modulo === 'protecao_inspecao') {
            $totalInspecoesProtecao = count($registos);
            $equipamentosProtecao = $frequenciasInspecao(array_map(static fn(array $r): array => ['equipamento' => $r['item'] ?? ''], $originais), 'equipamento');
            $edificiosProtecao = $frequenciasInspecao(array_map(static fn(array $r): array => ['edificio' => textoLegivelNarrativa((string) ($r['edificio'] ?? ''))], $originais), 'edificio');
            $locaisProtecao = $frequenciasInspecao(array_map(static fn(array $r): array => ['local' => implode(' · ', array_filter(array_map(static fn(string $campo): string => trim((string) ($r[$campo] ?? '')), ['edificio', 'andar', 'setor'])))], $originais), 'local');
            $estadosProtecao = $frequenciasInspecao($paraNarrativa, 'tipo');
            $modelosProtecao = $frequenciasInspecao(array_map(static fn(array $r): array => ['modelo' => $r['modelo'] ?? ''], $originais), 'modelo');
            $usuariosProtecao = $frequenciasInspecao($paraNarrativa, 'usuario');
            $observacoesProtecao = $frequenciasInspecao($paraNarrativa, 'observacoes');
            $comObservacoesProtecao = count(array_filter($paraNarrativa, static fn(array $r): bool => $r['observacoes'] !== ''));
            $narrativa = [
                ['titulo' => '1. Objetivo e âmbito', 'linhas' => ['Este relatório reúne as inspeções dos equipamentos de segurança registadas no GatMan entre ' . date('d/m/Y', strtotime($inicio)) . ' e ' . date('d/m/Y', strtotime($fim)) . ', incluindo edifícios, andares, setores, equipamentos e estados.']],
                ['titulo' => '2. Resumo das inspeções', 'linhas' => ['Foram registados ' . number_format($totalInspecoesProtecao, 0, ',', '.') . ' registos de inspeção, abrangendo ' . number_format(count($equipamentosProtecao), 0, ',', '.') . ' equipamentos distintos.', $edificiosProtecao ? 'Distribuição por edifício: ' . $textoFrequenciasInspecao($edificiosProtecao) . '.' : 'Não há edifícios identificados nos registos.']],
                ['titulo' => '3. Equipamentos e locais inspecionados', 'linhas' => [$equipamentosProtecao ? 'Equipamentos com mais registos: ' . $textoFrequenciasInspecao($equipamentosProtecao) . '.' : 'Não há equipamentos identificados nos registos.', $locaisProtecao ? 'Locais com mais inspeções: ' . $textoFrequenciasInspecao($locaisProtecao) . '.' : 'Não há locais identificados nos registos.']],
                ['titulo' => '4. Estado dos equipamentos', 'linhas' => [$estadosProtecao ? 'Distribuição dos estados: ' . $textoFrequenciasInspecao($estadosProtecao) . '.' : 'Não foram indicados estados nos registos.', $estadosProtecao ? 'O estado mais frequente foi ' . $estadosProtecao[0]['valor'] . ', registado ' . number_format($estadosProtecao[0]['quantidade'], 0, ',', '.') . ' vezes.' : 'Não foi possível identificar um estado em destaque.']],
                ['titulo' => '5. Modelos e observações', 'linhas' => [$modelosProtecao ? 'Modelos identificados com maior frequência: ' . $textoFrequenciasInspecao($modelosProtecao) . '.' : 'Não há modelos identificados nos registos.', 'Foram incluídas observações em ' . number_format($comObservacoesProtecao, 0, ',', '.') . ' registos.', $observacoesProtecao ? 'Observações mais recorrentes: ' . $textoFrequenciasInspecao($observacoesProtecao) . '.' : 'Não foram incluídas observações no período.']],
                ['titulo' => '6. Registos e acompanhamento', 'linhas' => [$usuariosProtecao ? 'Utilizadores responsáveis pelos lançamentos: ' . $textoFrequenciasInspecao($usuariosProtecao) . '.' : 'Não há utilizadores identificados nos registos.']],
                ['titulo' => '7. Síntese do período', 'linhas' => ['Entre ' . date('d/m/Y', strtotime($inicio)) . ' e ' . date('d/m/Y', strtotime($fim)) . ', foram registados ' . number_format($totalInspecoesProtecao, 0, ',', '.') . ' registos de inspeção, abrangendo ' . number_format(count($equipamentosProtecao), 0, ',', '.') . ' equipamentos distintos. O histórico consolida os equipamentos verificados, os respetivos estados e os locais identificados.']],
            ];
        } elseif ($modulo === 'protecao_manutencao') {
            $totalManutencoesProtecao = count($registos);
            $equipamentosProtecao = $frequenciasInspecao(array_map(static fn(array $r): array => ['equipamento' => $r['item'] ?? ''], $originais), 'equipamento');
            $edificiosProtecao = $frequenciasInspecao(array_map(static fn(array $r): array => ['edificio' => textoLegivelNarrativa((string) ($r['edificio'] ?? ''))], $originais), 'edificio');
            $locaisProtecao = $frequenciasInspecao(array_map(static fn(array $r): array => ['local' => implode(' · ', array_filter(array_map(static fn(string $campo): string => trim((string) ($r[$campo] ?? '')), ['edificio', 'andar', 'setor'])))], $originais), 'local');
            $servicosProtecao = $frequenciasInspecao(array_map(static fn(array $r): array => ['servico' => $r['manutencao'] ?? ''], $originais), 'servico');
            $tecnicosProtecao = $frequenciasInspecao($paraNarrativa, 'tecnico');
            $usuariosProtecao = $frequenciasInspecao($paraNarrativa, 'usuario');
            $observacoesProtecao = $frequenciasInspecao($paraNarrativa, 'observacoes');
            $comObservacoesProtecao = count(array_filter($paraNarrativa, static fn(array $r): bool => $r['observacoes'] !== ''));
            $comAnexosProtecao = count(array_filter($paraNarrativa, static fn(array $r): bool => $r['anexo'] !== ''));
            $tecnicoProtecaoDestaque = $tecnicosProtecao[0] ?? null;
            $narrativa = [
                ['titulo' => '1. Objetivo e âmbito', 'linhas' => ['Este relatório apresenta as manutenções de equipamentos de segurança registadas no GatMan entre ' . date('d/m/Y', strtotime($inicio)) . ' e ' . date('d/m/Y', strtotime($fim)), 'São identificados os equipamentos atendidos, a localização, os serviços descritos e os técnicos envolvidos.']],
                ['titulo' => '2. Resumo das manutenções', 'linhas' => ['Foram registados ' . number_format($totalManutencoesProtecao, 0, ',', '.') . ' serviços em ' . number_format(count($equipamentosProtecao), 0, ',', '.') . ' equipamentos distintos e ' . number_format(count($locaisProtecao), 0, ',', '.') . ' locais.', $edificiosProtecao ? 'Distribuição por edifício: ' . $textoFrequenciasInspecao($edificiosProtecao) . '.' : 'Não há edifícios identificados nos registos.']],
                ['titulo' => '3. Equipamentos e locais atendidos', 'linhas' => [$equipamentosProtecao ? 'Equipamentos com mais intervenções: ' . $textoFrequenciasInspecao($equipamentosProtecao) . '.' : 'Não há equipamentos identificados nos registos.', $locaisProtecao ? 'Locais com mais intervenções: ' . $textoFrequenciasInspecao($locaisProtecao) . '.' : 'Não há locais identificados nos registos.']],
                ['titulo' => '4. Serviços realizados', 'linhas' => [$servicosProtecao ? 'Serviços registados com maior frequência: ' . $textoFrequenciasInspecao($servicosProtecao) . '.' : 'Não há descrições de serviços nos registos.']],
                ['titulo' => '5. Técnicos responsáveis', 'linhas' => ['As intervenções foram atribuídas a ' . number_format(count($tecnicosProtecao), 0, ',', '.') . ' técnicos identificados.', $tecnicosProtecao ? 'Distribuição dos serviços por técnico: ' . $textoFrequenciasInspecao($tecnicosProtecao) . '.' : 'Não há técnicos identificados nos registos.', $tecnicoProtecaoDestaque ? 'O técnico com mais intervenções foi ' . $tecnicoProtecaoDestaque['valor'] . ', com ' . number_format($tecnicoProtecaoDestaque['quantidade'], 0, ',', '.') . ' serviços.' : 'Não foi possível identificar um técnico em destaque.']],
                ['titulo' => '6. Registos e informações complementares', 'linhas' => ['Foram incluídas observações em ' . number_format($comObservacoesProtecao, 0, ',', '.') . ' registos e anexos em ' . number_format($comAnexosProtecao, 0, ',', '.') . ' registos.', $usuariosProtecao ? 'Utilizadores responsáveis pelos lançamentos: ' . $textoFrequenciasInspecao($usuariosProtecao) . '.' : 'Não há utilizadores identificados nos registos.', $observacoesProtecao ? 'Observações mais recorrentes: ' . $textoFrequenciasInspecao($observacoesProtecao) . '.' : 'Não foram incluídas observações no período.']],
                ['titulo' => '7. Síntese do período', 'linhas' => ['Entre ' . date('d/m/Y', strtotime($inicio)) . ' e ' . date('d/m/Y', strtotime($fim)) . ', foram registados ' . number_format($totalManutencoesProtecao, 0, ',', '.') . ' serviços de manutenção em ' . number_format(count($equipamentosProtecao), 0, ',', '.') . ' equipamentos distintos, distribuídos por ' . number_format(count($edificiosProtecao), 0, ',', '.') . ' edifícios e ' . number_format(count($locaisProtecao), 0, ',', '.') . ' locais.']],
            ];
        } elseif ($modulo === 'seguranca_alarmes') {
            $totalRegistosCentrais = count($registos);
            $centrais = $frequenciasInspecao(array_map(static fn(array $r): array => ['central' => textoLegivelNarrativa((string) ($r['central'] ?? ''))], $originais), 'central');
            $tiposCentrais = $frequenciasInspecao($paraNarrativa, 'tipo');
            $locaisCentrais = $frequenciasInspecao($paraNarrativa, 'local');
            $medidasCentrais = $frequenciasInspecao($paraNarrativa, 'problema');
            $responsaveisCentrais = $frequenciasInspecao($paraNarrativa, 'usuario');
            $observacoesCentrais = $frequenciasInspecao($paraNarrativa, 'observacoes');
            $comObservacoesCentrais = count(array_filter($paraNarrativa, static fn(array $r): bool => $r['observacoes'] !== ''));
            $responsavelCentralDestaque = $responsaveisCentrais[0] ?? null;
            $narrativa = [
                ['titulo' => '1. Objetivo e âmbito', 'linhas' => ['Este relatório reúne os registos de ocorrências e atividades das centrais dos edifícios GAT 1 e GAT 2 inseridos no GatMan entre ' . date('d/m/Y', strtotime($inicio)) . ' e ' . date('d/m/Y', strtotime($fim)), 'São apresentados os tipos de ocorrência, locais, medidas tomadas e responsáveis identificados nos registos.']],
                ['titulo' => '2. Resumo dos registos', 'linhas' => ['Foram registados ' . number_format($totalRegistosCentrais, 0, ',', '.') . ' ocorrências.', $centrais ? 'Distribuição por central: ' . $textoFrequenciasInspecao($centrais) . '.' : 'Não há centrais identificadas nos registos.']],
                ['titulo' => '3. Tipos de ocorrência', 'linhas' => [$tiposCentrais ? 'Distribuição por tipo: ' . $textoFrequenciasInspecao($tiposCentrais) . '.' : 'Não foram indicados tipos de ocorrência nos registos.']],
                ['titulo' => '4. Locais e medidas tomadas', 'linhas' => [$locaisCentrais ? 'Locais com mais registos: ' . $textoFrequenciasInspecao($locaisCentrais) . '.' : 'Não há locais identificados nos registos.', $medidasCentrais ? 'Medidas tomadas mais frequentes: ' . $textoFrequenciasInspecao($medidasCentrais) . '.' : 'Não foram descritas medidas tomadas nos registos.']],
                ['titulo' => '5. Responsáveis pelos registos físicos', 'linhas' => ['Foram identificados ' . number_format(count($responsaveisCentrais), 0, ',', '.') . ' responsáveis pelo preenchimento.', $responsaveisCentrais ? 'Responsáveis com registos: ' . $textoFrequenciasInspecao($responsaveisCentrais) . '.' : 'Não há responsáveis identificados nos registos.', $responsavelCentralDestaque ? 'O responsável com mais registos foi ' . $responsavelCentralDestaque['valor'] . ', com ' . number_format($responsavelCentralDestaque['quantidade'], 0, ',', '.') . ' lançamentos.' : 'Não foi possível identificar um responsável em destaque.']],
                ['titulo' => '6. Observações complementares', 'linhas' => ['Foram incluídas observações em ' . number_format($comObservacoesCentrais, 0, ',', '.') . ' registos.', $observacoesCentrais ? 'Observações mais recorrentes: ' . $textoFrequenciasInspecao($observacoesCentrais) . '.' : 'Não foram incluídas observações no período.']],
                ['titulo' => '7. Síntese do período', 'linhas' => ['Entre ' . date('d/m/Y', strtotime($inicio)) . ' e ' . date('d/m/Y', strtotime($fim)) . ', foram registadas ' . number_format($totalRegistosCentrais, 0, ',', '.') . ' ocorrências relacionadas com ' . number_format(count($centrais), 0, ',', '.') . ' centrais. O histórico reúne tipos de registo, locais, medidas tomadas e responsáveis identificados.']],
            ];
        } elseif ($modulo === 'extintores_inspecao') {
            $totalInspecoesExtintores = count($registos);
            $responsaveisExtintores = $frequenciasInspecao($paraNarrativa, 'usuario');
            $observacoesExtintores = $frequenciasInspecao($paraNarrativa, 'observacoes');
            $comObservacoesExtintores = count(array_filter($paraNarrativa, static fn(array $r): bool => $r['observacoes'] !== ''));
            $diasExtintores = [];
            $mesesExtintores = [];
            $mudancasExtintores = ['sim' => 0, 'nao' => 0];
            foreach ($originais as $r) {
                $data = (string) ($r['data'] ?? '');
                if ($data !== '') {
                    $diasExtintores[substr($data, 0, 10)] = true;
                    $mes = substr($data, 0, 7);
                    $mesesExtintores[$mes] = ($mesesExtintores[$mes] ?? 0) + 1;
                }
                $mudanca = strtolower(trim((string) ($r['mudancas'] ?? '')));
                if (isset($mudancasExtintores[$mudanca])) $mudancasExtintores[$mudanca]++;
            }
            $responsavelDestaque = $responsaveisExtintores[0] ?? null;
            $narrativa = [
                ['titulo' => '1. Objetivo e âmbito', 'linhas' => ['Este relatório reúne as inspeções de extintores registadas no GatMan entre ' . date('d/m/Y', strtotime($inicio)) . ' e ' . date('d/m/Y', strtotime($fim)), 'São apresentados os responsáveis indicados para cada verificação e as observações associadas aos registos.']],
                ['titulo' => '2. Resumo das inspeções', 'linhas' => ['Foram registadas ' . number_format($totalInspecoesExtintores, 0, ',', '.') . ' inspeções, distribuídas por ' . number_format(count($diasExtintores), 0, ',', '.') . ' dias diferentes.', $mesesExtintores ? 'Distribuição mensal: ' . $textoDistribuicaoMensal($mesesExtintores) . '.' : 'Não foi possível apurar a distribuição temporal.', 'Em ' . number_format($mudancasExtintores['sim'], 0, ',', '.') . ' registos foi indicada uma mudança; em ' . number_format($mudancasExtintores['nao'], 0, ',', '.') . ' não foram indicadas mudanças.']],
                ['titulo' => '3. Responsáveis pelas inspeções', 'linhas' => ['Os registos identificam ' . number_format(count($responsaveisExtintores), 0, ',', '.') . ' responsáveis.', $responsaveisExtintores ? 'Distribuição dos registos: ' . $textoFrequenciasInspecao($responsaveisExtintores) . '.' : 'Não há responsáveis identificados nos registos.', $responsavelDestaque ? 'O responsável com mais registos foi ' . $responsavelDestaque['valor'] . ', com ' . number_format($responsavelDestaque['quantidade'], 0, ',', '.') . ' inspeções.' : 'Não foi possível identificar um responsável em destaque.']],
                ['titulo' => '4. Observações registadas', 'linhas' => ['Foram incluídas observações em ' . number_format($comObservacoesExtintores, 0, ',', '.') . ' inspeções.', $observacoesExtintores ? 'Observações registadas com maior frequência: ' . $textoFrequenciasInspecao($observacoesExtintores) . '.' : 'Não foram incluídas observações no período.']],
                ['titulo' => '5. Síntese do período', 'linhas' => ['Entre ' . date('d/m/Y', strtotime($inicio)) . ' e ' . date('d/m/Y', strtotime($fim)) . ', foram registadas ' . number_format($totalInspecoesExtintores, 0, ',', '.') . ' inspeções de extintores. O histórico identifica os responsáveis, assinala mudanças e reúne as observações associadas às verificações.']],
            ];
        } elseif ($modulo === 'extintores_manutencao') {
            $totalManutencoesExtintores = count($registos);
            $locaisExtintores = $frequenciasInspecao($paraNarrativa, 'local');
            $servicosExtintores = $frequenciasInspecao($paraNarrativa, 'problema');
            $tecnicosExtintores = $frequenciasInspecao($paraNarrativa, 'tecnico');
            $usuariosExtintores = $frequenciasInspecao($paraNarrativa, 'usuario');
            $observacoesExtintores = $frequenciasInspecao($paraNarrativa, 'observacoes');
            $comObservacoesExtintores = count(array_filter($paraNarrativa, static fn(array $r): bool => $r['observacoes'] !== ''));
            $comAnexosExtintores = count(array_filter($paraNarrativa, static fn(array $r): bool => $r['anexo'] !== ''));
            $tecnicoDestaque = $tecnicosExtintores[0] ?? null;
            $mesesManutencaoExtintores = [];
            foreach ($originais as $r) {
                $mes = substr((string) ($r['data'] ?? ''), 0, 7);
                if ($mes !== '') $mesesManutencaoExtintores[$mes] = ($mesesManutencaoExtintores[$mes] ?? 0) + 1;
            }
            $narrativa = [
                ['titulo' => '1. Objetivo e âmbito', 'linhas' => ['Este relatório apresenta as manutenções de extintores registadas no GatMan entre ' . date('d/m/Y', strtotime($inicio)) . ' e ' . date('d/m/Y', strtotime($fim)) . ', incluindo locais atendidos, serviços descritos, técnicos e informações complementares.']],
                ['titulo' => '2. Resumo das manutenções', 'linhas' => ['Foram registados ' . number_format($totalManutencoesExtintores, 0, ',', '.') . ' serviços em ' . number_format(count($locaisExtintores), 0, ',', '.') . ' locais identificados.', $mesesManutencaoExtintores ? 'Distribuição mensal: ' . $textoDistribuicaoMensal($mesesManutencaoExtintores) . '.' : 'Não foi possível apurar a distribuição mensal.', $locaisExtintores ? 'Locais com mais registos: ' . $textoFrequenciasInspecao($locaisExtintores) . '.' : 'Não há locais identificados nos registos.']],
                ['titulo' => '3. Serviços e locais atendidos', 'linhas' => [$servicosExtintores ? 'Serviços registados com maior frequência: ' . $textoFrequenciasInspecao($servicosExtintores) . '.' : 'Não há descrições de serviços nos registos.', $locaisExtintores ? 'Locais com mais intervenções: ' . $textoFrequenciasInspecao($locaisExtintores) . '.' : 'Não há locais identificados nos registos.']],
                ['titulo' => '4. Técnicos responsáveis', 'linhas' => ['As manutenções foram atribuídas a ' . number_format(count($tecnicosExtintores), 0, ',', '.') . ' técnicos identificados.', $tecnicosExtintores ? 'Distribuição dos serviços por técnico: ' . $textoFrequenciasInspecao($tecnicosExtintores) . '.' : 'Não há técnicos identificados nos registos.', $tecnicoDestaque ? 'O técnico com mais intervenções foi ' . $tecnicoDestaque['valor'] . ', com ' . number_format($tecnicoDestaque['quantidade'], 0, ',', '.') . ' serviços.' : 'Não foi possível identificar um técnico em destaque.']],
                ['titulo' => '5. Registos e informações complementares', 'linhas' => ['Foram incluídas observações em ' . number_format($comObservacoesExtintores, 0, ',', '.') . ' registos e anexos em ' . number_format($comAnexosExtintores, 0, ',', '.') . ' registos.', $usuariosExtintores ? 'Utilizadores responsáveis pelos lançamentos: ' . $textoFrequenciasInspecao($usuariosExtintores) . '.' : 'Não há utilizadores identificados nos registos.', $observacoesExtintores ? 'Observações mais recorrentes: ' . $textoFrequenciasInspecao($observacoesExtintores) . '.' : 'Não foram incluídas observações no período.']],
                ['titulo' => '6. Síntese do período', 'linhas' => ['Entre ' . date('d/m/Y', strtotime($inicio)) . ' e ' . date('d/m/Y', strtotime($fim)) . ', foram registados ' . number_format($totalManutencoesExtintores, 0, ',', '.') . ' serviços de manutenção de extintores, distribuídos por ' . number_format(count($locaisExtintores), 0, ',', '.') . ' locais e executados por ' . number_format(count($tecnicosExtintores), 0, ',', '.') . ' técnicos identificados.']],
            ];
        } elseif (in_array($modulo, $modulosInspecao, true)) {
            $totalInspecoes = count($registos);
            $comObservacoesInspecao = count(array_filter($paraNarrativa, static fn(array $item): bool => $item['observacoes'] !== ''));
            $comAnexosInspecao = count(array_filter($paraNarrativa, static fn(array $item): bool => $item['anexo'] !== ''));
            $datasInspecao = array_values(array_filter(array_map(static fn(array $item): string => trim((string) ($item['data'] ?? '')), $originais)));
            sort($datasInspecao);
            $intervaloInspecao = $datasInspecao
                ? 'Os lançamentos abrangem o período de ' . date('d/m/Y', strtotime($datasInspecao[0])) . ' a ' . date('d/m/Y', strtotime($datasInspecao[count($datasInspecao) - 1])) . '.'
                : 'Não há datas identificadas nos lançamentos.';
            $estadosInspecao = $textoFrequenciasInspecao($frequenciasInspecao($paraNarrativa, 'tipo'));
            $locaisInspecao = $textoFrequenciasInspecao($frequenciasInspecao($paraNarrativa, 'local'));
            $utilizadoresInspecao = $textoFrequenciasInspecao($frequenciasInspecao($paraNarrativa, 'usuario'));
            $narrativa = [
                ['titulo' => '1. Objetivo e âmbito', 'linhas' => ['Este relatório sintetiza as inspeções registadas no GatMan entre ' . date('d/m/Y', strtotime($inicio)) . ' e ' . date('d/m/Y', strtotime($fim)) . ', com base nos dados inseridos para os itens abrangidos pelo módulo selecionado.']],
                ['titulo' => '2. Resumo das inspeções', 'linhas' => ['No período de referência foram registados ' . number_format($totalInspecoes, 0, ',', '.') . ' lançamentos de inspeção.', $estadosInspecao !== '' ? 'Os estados ou classificações mais frequentes foram ' . $estadosInspecao . '.' : 'Não foram indicados estados ou classificações nos lançamentos.']],
                ['titulo' => '3. Registos ao longo do período', 'linhas' => [$intervaloInspecao, $locaisInspecao !== '' ? 'Os locais ou itens com mais registos foram ' . $locaisInspecao . '.' : 'Os registos não incluem um local identificado.']],
                ['titulo' => '4. Resultados das inspeções', 'linhas' => ['A informação disponível permite acompanhar os estados, as classificações e os itens registados em cada inspeção. A tabela detalhada apresenta os campos específicos do módulo selecionado.']],
                ['titulo' => '5. Observações e registos complementares', 'linhas' => [number_format($comObservacoesInspecao, 0, ',', '.') . ' lançamentos incluem observações e ' . number_format($comAnexosInspecao, 0, ',', '.') . ' incluem anexo.', $utilizadoresInspecao !== '' ? 'Utilizadores com mais lançamentos: ' . $utilizadoresInspecao . '.' : 'Não há utilizadores identificados nos lançamentos.']],
                ['titulo' => '6. Síntese do período', 'linhas' => ['Os registos permitem consultar as inspeções efetuadas, acompanhar os resultados informados e identificar os locais ou itens com maior número de ocorrências no intervalo selecionado.']],
                ['titulo' => 'Registos detalhados', 'linhas' => ['A tabela seguinte apresenta as datas e os dados disponíveis para cada inspeção, incluindo local ou item, estado, observações e utilizador responsável, conforme os campos do módulo.']],
            ];
        } else {
        $narrativa = gerarNarrativaRelatorio([
            'modulo' => $fonte['titulo'],
            'inicio' => $inicio,
            'fim' => $fim,
            'registros' => $paraNarrativa,
            'rotulo_total' => count($registos) === 1 ? 'registro em ' . $fonte['titulo'] : 'registros em ' . $fonte['titulo'],
            'informacoes_adicionais' => $informacoesAdicionais,
            'encerramento' => 'A tabela abaixo apresenta os dados registrados para cada item do período.',
            'campos' => $camposNarrativa,
        ]);
        }
    }

    $comLocal = count(array_filter($paraNarrativa, static fn(array $item): bool => $item['local'] !== ''));
    $comObservacoes = count(array_filter($paraNarrativa, static fn(array $item): bool => $item['observacoes'] !== ''));
    $leiturasGat1 = $modulo === 'gas' ? count(array_filter($originais, static fn(array $item): bool => isset($item['gas_gat1']) && trim((string) $item['gas_gat1']) !== '')) : 0;
    $leiturasGat2 = $modulo === 'gas' ? count(array_filter($originais, static fn(array $item): bool => isset($item['gas_gat2']) && trim((string) $item['gas_gat2']) !== '')) : 0;
    responderJsonRelatorio(200, [
        'success' => true, 'generico' => true, 'modulo' => $modulo, 'titulo' => $tituloRelatorio, 'formato' => $formato,
        'periodo' => ['inicio' => $inicio, 'fim' => $fim], 'colunas' => $fonte['campos'],
        'indicadores' => ['total' => count($registos), 'com_local' => $comLocal, 'com_observacoes' => $comObservacoes, 'gat1' => $leiturasGat1, 'gat2' => $leiturasGat2],
        'narrativa' => $narrativa, 'dados' => $registos
    ]);
} catch (Throwable $erro) {
    error_log('GatMan: erro ao gerar relatório de apontamentos: ' . $erro->getMessage());
    responderJsonRelatorio(500, ['success' => false, 'erro' => 'Não foi possível gerar o relatório. Tente novamente.']);
}
