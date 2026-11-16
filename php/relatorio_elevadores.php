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
        $narrativa = gerarNarrativaRelatorio([
            'modulo' => 'elevadores',
            'inicio' => $inicio,
            'fim' => $fim,
            'registros' => $registros,
            'rotulo_total' => 'registros de manutenção nos elevadores',
            'prefixo_categorias' => 'Quanto ao tipo, constam ',
            'encerramento' => 'O conjunto apresenta os tipos, locais e informações associados aos registros do período.',
            'categorias' => [
                ['quantidade' => $preventivas, 'texto' => 'intervenções preventivas'],
                ['quantidade' => $corretivas, 'texto' => 'intervenções corretivas'],
            ],
            'campos' => [
                'local' => 'local',
                'rotulo_local' => 'local',
                'assunto' => 'motivo',
                'rotulo_assunto' => 'motivo',
                'observacao' => 'obs',
                'anexo' => 'imagem',
                'responsaveis' => [
                    ['campo' => 'tecnico', 'rotulo' => 'Técnico com mais registros'],
                    ['campo' => 'usuario', 'rotulo' => 'Usuário com mais registros'],
                ],
            ],
        ]);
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
