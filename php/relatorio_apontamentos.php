<?php
require_once __DIR__ . '/verifica_login.php';
require_once __DIR__ . '/conexao.php';
require_once __DIR__ . '/relatorios_helpers.php';
require_once __DIR__ . '/includes/gerador_narrativa.php';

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
    'legionella' => ['titulo' => 'Prevenção da Legionella', 'tabela' => 'medicao_legionella', 'campos' => $colunas([
        ['data', 'Data', 'data'], ['usuario_nome', 'Usuário'], ['quarto', 'Quarto / Local'], ['temp_quente', 'Temp. Quente'], ['temp_fria', 'Temp. Fria'], ['cloro', 'Cloro'], ['ph', 'pH'],
        ['gat1_caldeira1', 'GAT1 Caldeira 1'], ['gat1_caldeira2', 'GAT1 Caldeira 2'], ['gat1_saida', 'GAT1 Saída'], ['gat1_retorno1', 'GAT1 Retorno 1'], ['gat1_retorno2', 'GAT1 Retorno 2'], ['media_retorno_gat1', 'GAT1 Média'], ['gat1_agua', 'GAT1 Água'],
        ['gat2_caldeira1', 'GAT2 Caldeira 1'], ['gat2_caldeira2', 'GAT2 Caldeira 2'], ['gat2_saida', 'GAT2 Saída'], ['gat2_retorno1', 'GAT2 Tanque 1'], ['gat2_retorno2', 'GAT2 Tanque 2'], ['media_retorno_gat2', 'GAT2 Média'], ['gat2_agua', 'GAT2 Água'], ['obs', 'Observações']
    ])],
    'gas' => ['titulo' => 'Leitura de gás', 'tabela' => 'medicao_gas', 'campos' => $colunas([
        ['data', 'Data', 'data'], ['gas_gat1', 'GAT 1'], ['gas_gat2', 'GAT 2'], ['obs', 'Observações'], ['usuario_nome', 'Usuário']
    ])],
    'filtros_inspecao' => ['titulo' => 'Inspeção de filtros HVAC', 'tabela' => 'inspecao_filtros', 'campos' => $colunas([
        ['data', 'Data', 'data'], ['local', 'Local'], ['status', 'Status'], ['obs', 'Observações'], ['usuario_nome', 'Usuário']
    ])],
    'filtros_manutencao' => ['titulo' => 'Manutenções HVAC', 'tabela' => 'manutencoes_hvac', 'campos' => $colunas([
        ['data', 'Data', 'data'], ['local', 'Local'], ['manutencao', 'Manutenção'], ['tecnico', 'Técnico'], ['usuario', 'Usuário'], ['obs', 'Observações'], ['imagem', 'Anexos', 'imagem']
    ])],
    'pragas' => ['titulo' => 'Controle de pragas', 'tabela' => 'pragas', 'campos' => $colunas([
        ['data', 'Data', 'data'], ['tipo', 'Tipo'], ['local', 'Local'], ['motivo', 'Motivo'], ['empresa', 'Empresa'], ['tecnico', 'Técnico'], ['usuario', 'Usuário'], ['obs', 'Observações'], ['imagem', 'Anexos', 'imagem']
    ])],
    'maquinas' => ['titulo' => 'Inspeção de máquinas', 'tabela' => 'maquinas', 'campos' => $colunas([
        ['data', 'Data', 'data'], ['maquina', 'Máquina'], ['temperatura', 'Temperatura'], ['status', 'Status'], ['manutencao', 'Manutenção'], ['usuario', 'Usuário'], ['observacoes', 'Observações'], ['imagem', 'Anexos', 'imagem']
    ])],
    'seguranca_sensores' => ['titulo' => 'Inspeção de sensores', 'tabela' => 'inspecao_sensores', 'campos' => $colunas([
        ['data', 'Data', 'data'], ['local', 'Local'], ['status', 'Status'], ['obs', 'Observações'], ['usuario_nome', 'Usuário']
    ])],
    'seguranca_legacy' => ['titulo' => 'Inventário de segurança', 'tabela' => 'seguranca', 'datas' => true, 'campos' => $colunas([
        ['andar', 'Andar'], ['setor', 'Setor'], ['item', 'Item'], ['status', 'Status'], ['modelo', 'Modelo'], ['observacoes', 'Observações'],
        ['data_manutencao', 'Data manutenção', 'data'], ['data_inspecao', 'Data inspeção', 'data'], ['usuario', 'Usuário']
    ])],
    'seguranca_alarmes' => ['titulo' => 'Central de incêndio', 'tabela' => 'alarmes', 'campos' => $colunas([
        ['central', 'Central'], ['tipo', 'Tipo'], ['data', 'Data', 'data'], ['local', 'Local'], ['medida', 'Medida tomada'], ['observacoes', 'Observações'], ['usuario', 'Feito por']
    ])],
    'seguranca_manutencoes' => ['titulo' => 'Manutenções da Central', 'tabela' => 'manutencoes_central', 'campos' => $colunas([
        ['data', 'Data', 'data'], ['local', 'Local'], ['manutencao', 'Manutenção'], ['tecnico', 'Técnico'], ['usuario', 'Usuário'], ['obs', 'Observações'], ['imagem', 'Anexos', 'imagem']
    ])],
    'extintores_inspecao' => ['titulo' => 'Inspeção de extintores', 'tabela' => 'inspecao_extintores', 'campos' => $colunas([
        ['data', 'Data', 'data'], ['feito_por', 'Feito por'], ['observacao', 'Observações']
    ])],
    'extintores_manutencao' => ['titulo' => 'Manutenções de extintores', 'tabela' => 'manutencoes_extintores', 'campos' => $colunas([
        ['data', 'Data', 'data'], ['local', 'Local'], ['manutencao', 'Manutenção'], ['tecnico', 'Técnico'], ['usuario', 'Usuário'], ['obs', 'Observações'], ['imagem', 'Anexos', 'imagem']
    ])],
    'protecao_inspecao' => ['titulo' => 'Inspeções de proteção e emergência', 'tabela' => 'seguranca_protecao_registros', 'filtro' => 'inspecao', 'campos' => $colunas([
        ['data', 'Data', 'data'], ['edificio', 'Edifício'], ['andar', 'Andar'], ['setor', 'Setor'], ['item', 'Equipamento'], ['status', 'Status'], ['modelo', 'Modelo'], ['observacoes', 'Observações'], ['usuario', 'Usuário']
    ])],
    'protecao_manutencao' => ['titulo' => 'Manutenções de proteção e emergência', 'tabela' => 'seguranca_protecao_registros', 'filtro' => 'manutencao', 'campos' => $colunas([
        ['data', 'Data', 'data'], ['edificio', 'Edifício'], ['andar', 'Andar'], ['setor', 'Setor'], ['item', 'Equipamento'], ['manutencao', 'Serviço realizado'], ['tecnico', 'Técnico'], ['observacoes', 'Observações'], ['usuario', 'Usuário'], ['imagem', 'Anexo', 'imagem']
    ])]
];
if (!isset($fontes[$modulo])) responderJsonRelatorio(422, ['success' => false, 'erro' => 'Selecione um módulo válido.']);

try {
    $fonte = $fontes[$modulo];
    $sql = !empty($fonte['datas'])
        ? 'SELECT *, COALESCE(data_inspecao, data_manutencao) AS data FROM `seguranca` WHERE ((data_inspecao >= :inicio_inspecao AND data_inspecao < DATE_ADD(:fim_inspecao, INTERVAL 1 DAY)) OR (data_manutencao >= :inicio_manutencao AND data_manutencao < DATE_ADD(:fim_manutencao, INTERVAL 1 DAY)))'
        : 'SELECT * FROM `' . $fonte['tabela'] . '` WHERE `data` >= :inicio AND `data` < DATE_ADD(:fim, INTERVAL 1 DAY)';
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
    $sql .= !empty($fonte['datas']) ? ' ORDER BY COALESCE(data_inspecao, data_manutencao) ASC, id ASC' : ' ORDER BY `data` ASC, `id` ASC';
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
        $local = trim((string) ($origem['local'] ?? $origem['quarto'] ?? $origem['maquina'] ?? $origem['equipamento_codigo'] ?? $origem['item'] ?? $origem['edificio'] ?? $origem['central'] ?? ''));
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
        $paraNarrativa[] = ['local' => $local, 'tipo' => $categoria, 'problema' => $problema, 'observacoes' => $obs, 'usuario' => $usuario, 'tecnico' => $tecnico, 'anexo' => !empty($registo['imagem']) ? '1' : ''];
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
