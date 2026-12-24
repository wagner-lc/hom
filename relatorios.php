<?php
require_once 'php/verifica_login.php';
require_once 'php/conexao.php';
$nivel = $_SESSION['nivel_acesso'] ?? '';
$nome = $_SESSION['usuario_nome'] ?? '';
$hoje = date('Y-m-d');
$inicioMes = date('Y-m-01');
$maquinasDisponiveis = [];
try {
    $consultaMaquinas = $pdo->query("SELECT DISTINCT maquina FROM maquinas WHERE TRIM(COALESCE(maquina, '')) <> '' ORDER BY maquina");
    $maquinasDisponiveis = $consultaMaquinas->fetchAll(PDO::FETCH_COLUMN);
} catch (Throwable $erro) {
    error_log('HOM: não foi possível carregar as máquinas para os relatórios: ' . $erro->getMessage());
}

function rotuloMaquinaRelatorio(string $valor): string
{
    $mapa = [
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
    $chave = strtolower(trim($valor));
    if (isset($mapa[$chave])) return $mapa[$chave];
    $valor = str_replace('_', ' ', trim($valor));
    $valor = preg_replace('/\s+/u', ' ', $valor) ?? $valor;
    $rotulo = function_exists('mb_convert_case') ? mb_convert_case($valor, MB_CASE_TITLE, 'UTF-8') : ucwords(strtolower($valor));
    return str_replace(['Frigorifico', 'Maquina', 'Vestiario'], ['Frigorífico', 'Máquina', 'Vestiário'], $rotulo);
}
?>
<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <script src="js/manifesto-pwa.js"></script>
    <noscript><link rel="manifest" href="manifest.webmanifest"></noscript>
    <link rel="apple-touch-icon" sizes="180x180" href="imagens/pwa/hom-apple-180.png">
    <meta name="apple-mobile-web-app-capable" content="yes">
    <meta name="apple-mobile-web-app-title" content="HOM">
    <meta name="theme-color" content="#007c4c">
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="Relatórios informativos dos apontamentos do HOM.">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css">
    <link rel="stylesheet" href="css/main.css">
    <link rel="stylesheet" href="css/relatorios.css">
    <link rel="icon" type="image/png" href="favicon.png">
    <title>HOM - Relatórios</title>
</head>
<body class="pagina-relatorios">
    <header>
        <div id="infoLinha"><span id="dataAtual">Carregando data...</span><span id="clima" style="display:none">Carregando clima...</span></div>
        <div id="headerHOM"></div>
    </header>
    <nav id="menuNav" class="menuNav"></nav>
    <main>
        <section id="relatoriosHOM" aria-labelledby="tituloRelatorios">
            <div class="breadcrumb-hom"></div>
            <div class="cabecalho-pagina">
                <div class="titulo-pagina">
                    <i class="fa-solid fa-file-lines icone-slide" aria-hidden="true"></i>
                    <div class="titulo-pagina-texto"><h2 id="tituloRelatorios">Relatórios de apontamentos</h2><p>Documentos informativos baseados nos registros do HOM.</p></div>
                </div>
            </div>

            <div class="relatorios-layout">
                <form id="formRelatorio" class="relatorio-filtros">
                    <div class="relatorio-filtros-titulo"><span class="relatorio-icone"><i class="fa-solid fa-file-lines" aria-hidden="true"></i></span><div><strong>Relatório de apontamentos</strong><small>Escolha o módulo, o período e o formato.</small></div></div>
                    <div class="relatorio-campos">
                        <label>Relatório<select id="categoriaRelatorio" required>
                            <option value="">Selecione uma opção</option>
                            <option value="manutencoes">Manutenções</option>
                            <option value="inspec_quartos">Inspeções (de quartos)</option>
                            <option value="legio">Medidas de prevenção a Legionella</option>
                            <option value="gas">Leitura de gás</option>
                            <option value="filtros">Manutenção de filtros HVAC</option>
                            <option value="elevadores">Manutenção de elevadores</option>
                            <option value="pragas">Controle de pragas</option>
                            <option value="maquinas">Inspeção de máquinas</option>
                            <option value="seguranca">Segurança</option>
                        </select></label>
                        <input type="hidden" name="modulo" id="moduloRelatorio">
                        <label id="opcoesFiltrosRelatorio" hidden>Tipo de registo<select id="opcaoFiltrosRelatorio" disabled>
                            <option value="filtros_inspecao">Trocas de filtros</option>
                            <option value="filtros_manutencao">Manutenção de filtros HVAC</option>
                        </select></label>
                        <label id="opcoesSegurancaRelatorio" hidden>Segurança<select id="opcaoSegurancaRelatorio" disabled>
                            <option value="seguranca_sensores">Sensores de incêndio</option>
                            <option value="seguranca_botoeiras">Botoeiras</option>
                            <option value="seguranca_manutencoes">Manutenção de central e sensores de incêndio</option>
                            <option value="seguranca_alarmes">Registros da central</option>
                            <option value="extintores_inspecao">Inspeção de extintores</option>
                            <option value="extintores_manutencao">Manutenções de extintores</option>
                            <option value="protecao_inspecao">Inspeções de itens de segurança</option>
                            <option value="protecao_manutencao">Manutenções de itens de segurança</option>
                        </select></label>
                        <label>Data inicial<input type="date" name="data_inicio" value="<?= htmlspecialchars($inicioMes, ENT_QUOTES, 'UTF-8') ?>" required></label>
                        <label>Data final<input type="date" name="data_fim" value="<?= htmlspecialchars($hoje, ENT_QUOTES, 'UTF-8') ?>" required></label>
                        <label>Formato<select name="formato" required><option value="simples">Simples</option><option value="detalhado">Detalhado</option></select></label>
                        <label id="filtroMaquinaRelatorio" hidden>Máquina<select name="maquina" disabled><option value="">Todas as máquinas</option><?php foreach ($maquinasDisponiveis as $maquina): ?><option value="<?= htmlspecialchars((string) $maquina, ENT_QUOTES, 'UTF-8') ?>"><?= htmlspecialchars(rotuloMaquinaRelatorio((string) $maquina), ENT_QUOTES, 'UTF-8') ?></option><?php endforeach; ?></select></label>
                    </div>
                    <label id="opcaoIgnorarTarefas" class="relatorio-opcao" hidden><input type="checkbox" name="ignorar_tarefas" value="1" checked> Ignorar Tarefas de manutenção</label>
                    <div class="relatorio-form-acoes"><button type="submit" id="gerarRelatorio" class="btn-novo"><i class="fa-solid fa-file-circle-check" aria-hidden="true"></i> Gerar relatório</button><span id="estadoGeracaoRelatorio" role="status"></span></div>
                </form>

                <div id="resultadoRelatorio" class="relatorio-resultado" hidden>
                    <div class="relatorio-acoes">
                        <button type="button" id="imprimirRelatorio" class="dt-button relatorio-acao-icone" title="Imprimir relatório" aria-label="Imprimir relatório"><i class="fa-solid fa-print" aria-hidden="true"></i></button>
                        <button type="button" id="exportarRelatorio" class="dt-button relatorio-acao-icone" title="Exportar para Excel" aria-label="Exportar para Excel"><i class="fa-solid fa-file-excel" aria-hidden="true"></i></button>
                    </div>
                    <article id="documentoRelatorio" class="relatorio-documento">
                        <header class="relatorio-documento-cabecalho">
                            <img src="favicon.png" alt="HOM">
                            <div class="relatorio-identificacao"><h1>HOM</h1><h2><span id="tituloDocumentoRelatorio">RELATÓRIO DE MANUTENÇÃO</span><span id="separadorSubtituloRelatorio"> · </span><span id="subtituloRelatorio">Elevadores</span></h2><p>HOM · Manutenção</p></div>
                        </header>
                        <div class="relatorio-cabecalho-info"><span id="dataGeracaoRelatorio"></span><span id="periodoRelatorio"></span><span>Documento interno</span></div>
                        <div class="relatorio-indicadores">
                            <div><span id="rotuloTotalRelatorio">Total de manutenções</span><strong id="totalRelatorio">0</strong></div>
                            <div><span id="rotuloSecundario1Relatorio">Preventivas</span><strong id="secundario1Relatorio">0</strong></div>
                            <div><span id="rotuloSecundario2Relatorio">Corretivas</span><strong id="secundario2Relatorio">0</strong></div>
                        </div>
                        <div id="narrativaRelatorio" class="relatorio-narrativa"></div>
                        <p id="semRegistosRelatorio" class="relatorio-sem-registos" hidden>Não foram encontrados registros de manutenção de elevadores no período selecionado.</p>
                        <div id="relatorioTabelaWrap" class="relatorio-tabela-wrap">
                            <table class="relatorio-tabela">
                                <thead id="cabecalhoTabelaRelatorio"></thead>
                                <tbody id="linhasRelatorio"></tbody>
                            </table>
                        </div>
                        <footer class="relatorio-documento-rodape">Documento informativo gerado pelo HOM.</footer>
                    </article>
                </div>
            </div>
        </section>
    </main>
    <?php require __DIR__ . '/includes/rodape.php'; ?>
    <div id="mensagemStatus" class="toast"></div><div id="hom-toast-container"></div>
    <script>const nivelAcesso = <?= json_encode($nivel, JSON_HEX_TAG | JSON_HEX_APOS | JSON_HEX_AMP | JSON_HEX_QUOT) ?>; const nomeUsuario = <?= json_encode($nome, JSON_HEX_TAG | JSON_HEX_APOS | JSON_HEX_AMP | JSON_HEX_QUOT) ?>;</script>
    <script src="js/common.js"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/exceljs/4.4.0/exceljs.min.js"></script>
    <script src="js/relatorios.js"></script>
    <script src="js/config.js" defer></script>
</body>
</html>
