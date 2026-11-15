<?php
require_once __DIR__ . '/verifica_login.php';
require_once __DIR__ . '/conexao.php';
require_once __DIR__ . '/relatorios_helpers.php';

header('Content-Type: application/json; charset=utf-8');
if ($_SERVER['REQUEST_METHOD'] !== 'POST') responderJsonRelatorio(405, ['success' => false, 'erro' => 'Método não permitido.']);

$inicio = trim((string) ($_POST['data_inicio'] ?? ''));
$fim = trim((string) ($_POST['data_fim'] ?? ''));
$formato = trim((string) ($_POST['formato'] ?? ''));
$modulo = trim((string) ($_POST['modulo'] ?? ''));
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
        ['data', 'Data', 'data'], ['temperatura', 'Temperatura'], ['status', 'Status'], ['manutencao', 'Manutenção'], ['usuario', 'Usuário'], ['observacoes', 'Observações'], ['imagem', 'Anexos', 'imagem']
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
        $categoria = trim((string) ($origem['tipo'] ?? $origem['status'] ?? $origem['manutencao'] ?? $origem['tipo_registro'] ?? ''));
        $problema = trim((string) ($origem['problema'] ?? $origem['motivo'] ?? ''));
        $obs = trim((string) ($origem['obs'] ?? $origem['observacoes'] ?? $origem['observacao'] ?? ''));
        $usuario = trim((string) ($origem['usuario_nome'] ?? $origem['usuario'] ?? $origem['feito_por'] ?? ''));
        $tecnico = trim((string) ($origem['tecnico'] ?? ''));
        $paraNarrativa[] = ['local' => $local, 'tipo' => $categoria, 'problema' => $problema, 'observacoes' => $obs, 'usuario' => $usuario, 'tecnico' => $tecnico];
    }

    $narrativa = [];
    if ($formato === 'detalhado' && $registos) {
        $contagemLocal = [];
        $contagemTipo = [];
        $contagemProblema = [];
        $contagemUsuario = [];
        $contagemTecnico = [];
        $observacoes = [];
        foreach ($paraNarrativa as $linha) {
            if ($linha['local'] !== '') $contagemLocal[$linha['local']] = ($contagemLocal[$linha['local']] ?? 0) + 1;
            if ($linha['tipo'] !== '') $contagemTipo[$linha['tipo']] = ($contagemTipo[$linha['tipo']] ?? 0) + 1;
            if ($linha['problema'] !== '') $contagemProblema[$linha['problema']] = ($contagemProblema[$linha['problema']] ?? 0) + 1;
            if ($linha['usuario'] !== '') $contagemUsuario[$linha['usuario']] = ($contagemUsuario[$linha['usuario']] ?? 0) + 1;
            if ($linha['tecnico'] !== '') $contagemTecnico[$linha['tecnico']] = ($contagemTecnico[$linha['tecnico']] ?? 0) + 1;
            if ($linha['observacoes'] !== '') $observacoes[$linha['observacoes']] = ($observacoes[$linha['observacoes']] ?? 0) + 1;
        }
        arsort($contagemLocal);
        arsort($contagemTipo);
        arsort($contagemProblema);
        arsort($contagemUsuario);
        arsort($contagemTecnico);
        arsort($observacoes);
        $linhasAtividade = ['No período selecionado foram registrados ' . count($registos) . (count($registos) === 1 ? ' registro' : ' registros') . ' em ' . $fonte['titulo'] . '.'];
        if ($modulo === 'gas') {
            foreach (['gas_gat1' => 'GAT 1', 'gas_gat2' => 'GAT 2'] as $campo => $rotulo) {
                $quantidade = count(array_filter($originais, static fn(array $item): bool => isset($item[$campo]) && trim((string) $item[$campo]) !== ''));
                $linhasAtividade[] = $rotulo . ': ' . $quantidade . ($quantidade === 1 ? ' leitura registrada no período.' : ' leituras registradas no período.');
            }
        }
        $linhasPrincipais = [];
        foreach (array_slice($contagemLocal, 0, 4, true) as $local => $quantidade) {
            $linhasPrincipais[] = $local . ': ' . $quantidade . ($quantidade === 1 ? ' registro.' : ' registros.');
        }
        foreach (array_slice($contagemTipo, 0, 3, true) as $tipo => $quantidade) {
            $linhasPrincipais[] = $tipo . ': ' . $quantidade . ($quantidade === 1 ? ' ocorrência.' : ' ocorrências.');
        }
        if ($contagemUsuario) {
            $usuarioMaisAtivo = array_key_first($contagemUsuario);
            $linhasPrincipais[] = 'Usuário com mais registros: ' . $usuarioMaisAtivo . ' (' . $contagemUsuario[$usuarioMaisAtivo] . ').';
        }
        if ($contagemProblema) {
            $problemaMaisComum = array_key_first($contagemProblema);
            $linhasPrincipais[] = 'Motivo mais recorrente: ' . $problemaMaisComum . ' (' . $contagemProblema[$problemaMaisComum] . ' registros).';
        }
        if ($contagemTecnico) {
            $tecnicoMaisAtivo = array_key_first($contagemTecnico);
            $linhasPrincipais[] = 'Técnico com mais registros: ' . $tecnicoMaisAtivo . ' (' . $contagemTecnico[$tecnicoMaisAtivo] . ').';
        }
        $temAnexo = count(array_filter($fonte['campos'], static fn(array $coluna): bool => $coluna['formato'] === 'imagem')) > 0;
        if ($temAnexo) {
            $anexos = count(array_filter($registos, static fn(array $item): bool => !empty($item['imagem'])));
            $linhasPrincipais[] = $anexos . ($anexos === 1 ? ' registro com anexo.' : ' registros com anexo.');
        }
        if ($modulo === 'gas') {
            $ultimaLeitura = end($originais);
            if ($ultimaLeitura) {
                foreach (['gas_gat1' => 'GAT 1', 'gas_gat2' => 'GAT 2'] as $campo => $rotulo) {
                    if (isset($ultimaLeitura[$campo]) && trim((string) $ultimaLeitura[$campo]) !== '') $linhasPrincipais[] = $rotulo . ': última leitura registrada de ' . $ultimaLeitura[$campo] . '.';
                }
            }
        }
        $linhasPontos = [];
        foreach (array_slice($observacoes, 0, 3, true) as $texto => $quantidade) {
            $linhasPontos[] = '“' . $texto . '”' . ($quantidade > 1 ? ' (' . $quantidade . ' registros).' : '.');
        }
        $narrativa = [
            ['titulo' => 'Atividade no período', 'linhas' => $linhasAtividade],
            ['titulo' => 'Principais destaques', 'linhas' => $linhasPrincipais ?: ['Os registros não contêm locais ou categorias para agrupar.']],
            ['titulo' => 'Observações registradas', 'linhas' => $linhasPontos ?: ['Não foram registradas observações neste período.']]
        ];
    }

    $comLocal = count(array_filter($paraNarrativa, static fn(array $item): bool => $item['local'] !== ''));
    $comObservacoes = count(array_filter($paraNarrativa, static fn(array $item): bool => $item['observacoes'] !== ''));
    $leiturasGat1 = $modulo === 'gas' ? count(array_filter($originais, static fn(array $item): bool => isset($item['gas_gat1']) && trim((string) $item['gas_gat1']) !== '')) : 0;
    $leiturasGat2 = $modulo === 'gas' ? count(array_filter($originais, static fn(array $item): bool => isset($item['gas_gat2']) && trim((string) $item['gas_gat2']) !== '')) : 0;
    responderJsonRelatorio(200, [
        'success' => true, 'generico' => true, 'modulo' => $modulo, 'titulo' => $fonte['titulo'], 'formato' => $formato,
        'periodo' => ['inicio' => $inicio, 'fim' => $fim], 'colunas' => $fonte['campos'],
        'indicadores' => ['total' => count($registos), 'com_local' => $comLocal, 'com_observacoes' => $comObservacoes, 'gat1' => $leiturasGat1, 'gat2' => $leiturasGat2],
        'narrativa' => $narrativa, 'dados' => $registos
    ]);
} catch (Throwable $erro) {
    error_log('GatMan: erro ao gerar relatório de apontamentos: ' . $erro->getMessage());
    responderJsonRelatorio(500, ['success' => false, 'erro' => 'Não foi possível gerar o relatório. Tente novamente.']);
}
