<?php
declare(strict_types=1);
session_start();
require_once "log.php";
$usuarioId = $_SESSION['usuario_id'] ?? 0;
$nome = $_SESSION['usuario_nome'] ?? 'Desconhecido';

// garante que o output será JSON (importante para o frontend)
header('Content-Type: application/json; charset=utf-8');

// evita que warnings "vazem" no JSON
ini_set('display_errors', '0');
error_reporting(E_ALL);

// Tenta encontrar o arquivo de conexão em alguns caminhos comuns
$possible = [
    __DIR__ . '/conexao.php',
    __DIR__ . '/../php/conexao.php',
    __DIR__ . '/../conexao.php',
    __DIR__ . '/../../php/conexao.php'
];

$found = false;
foreach ($possible as $p) {
    if (file_exists($p)) {
        require_once $p;
        $found = true;
        break;
    }
}

if (!$found) {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'conexao.php não encontrado. Verifique o caminho.']);
    exit;
}

// verifica se a conexão PDO ($pdo) está disponível (a maioria dos seus outros arquivos usava $pdo)
if (!isset($pdo)) {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Variável $pdo não definida pela conexão. Abra conexao.php.']);
    exit;
}

if (session_status() === PHP_SESSION_NONE) {
    session_start();
}

/**
 * Tenta normalizar diferentes formatos de data que possam vir do formulário.
 * Aceita:
 *  - 'YYYY-MM-DD'
 *  - 'dd/mm/yyyy'
 *  - 'dd/mm'    (usa o ano corrente)
 *  - Qualquer string válida para strtotime
 *
 * Retorna string 'YYYY-MM-DD' ou false se inválida.
 */
function normalize_date(string $input) {
    $s = trim($input);
    if ($s === '') return false;

    // YYYY-MM-DD
    if (preg_match('/^\d{4}-\d{1,2}-\d{1,2}$/', $s)) {
        $ts = strtotime($s);
        if ($ts === false) return false;
        return date('Y-m-d', $ts);
    }

    // dd/mm/yyyy
    if (preg_match('/^\d{2}\/\d{2}\/\d{4}$/', $s)) {
        list($d, $m, $y) = explode('/', $s);
        if (checkdate((int)$m, (int)$d, (int)$y)) {
            return sprintf('%04d-%02d-%02d', (int)$y, (int)$m, (int)$d);
        }
        return false;
    }

    // dd/mm  -> assume ano atual
    if (preg_match('/^\d{2}\/\d{2}$/', $s)) {
        list($d, $m) = explode('/', $s);
        $y = date('Y');
        if (checkdate((int)$m, (int)$d, (int)$y)) {
            return sprintf('%04d-%02d-%02d', (int)$y, (int)$m, (int)$d);
        }
        return false;
    }

    // fallback: tenta strtotime
    $ts = strtotime($s);
    if ($ts === false) return false;
    return date('Y-m-d', $ts);
}

// Ler inputs (FormData)
$raw_gat1 = array_key_exists('gas_gat1', $_POST) ? trim((string)$_POST['gas_gat1']) : null;
$raw_gat2 = array_key_exists('gas_gat2', $_POST) ? trim((string)$_POST['gas_gat2']) : null;
$obs      = array_key_exists('obs', $_POST) ? trim((string)$_POST['obs']) : '';
$usuario  = $_SESSION['usuario_nome'] ?? 'Desconhecido';
$raw_data = array_key_exists('data', $_POST) ? trim((string)$_POST['data']) : '';

// normaliza data (data informada tem prioridade). Se inválida ou vazia, usa hoje.
$normalized = false;
if ($raw_data !== '') {
    $normalized = normalize_date($raw_data);
}
$data = $normalized !== false ? $normalized : date('Y-m-d');

// ano_mes para agrupar por mês
$ano_mes = date('Y-m', strtotime($data));

// converte leituras (aceita números com vírgula/ponto). Se não foram enviadas, mantém null => não será sobrescrita.
function parse_number_or_null($v) {
    if ($v === null) return null;
    if ($v === '') return null; // campo presente mas vazio -> tratar como "não enviado"
    // aceita "1.234,56" ou "1234.56" ou "1234"
    $v = str_replace('.', '', $v); // remove separador de milhar tipo 1.234
    $v = str_replace(',', '.', $v); // transforma vírgula decimal em ponto
    if (is_numeric($v)) {
        // aqui assumimos inteiro (se você usa decimais, ajuste para floatval)
        return (int) round((float)$v);
    }
    return null;
}

$gas_gat1 = parse_number_or_null($raw_gat1);
$gas_gat2 = parse_number_or_null($raw_gat2);

try {
    // START TRANSACTION — evita race conditions pequenas
    $pdo->beginTransaction();

    // Verifica se já existe registro do mês
    $stmt = $pdo->prepare("SELECT id FROM medicao_gas WHERE ano_mes = :ano_mes LIMIT 1");
    $stmt->execute([':ano_mes' => $ano_mes]);
    $registro = $stmt->fetch(PDO::FETCH_ASSOC);

    if ($registro) {
        // monta UPDATE dinamicamente: sempre atualiza data/obs/usuario, mas atualiza gas apenas se valor enviado
        $sql = "UPDATE medicao_gas SET data = :data, obs = :obs, usuario_nome = :usuario_nome";
        $params = [
            ':data' => $data,
            ':obs' => $obs,
            ':usuario_nome' => $usuario,
            ':ano_mes' => $ano_mes
        ];

        if ($gas_gat1 !== null) {
            $sql .= ", gas_gat1 = :gas_gat1";
            $params[':gas_gat1'] = $gas_gat1;
        }
        if ($gas_gat2 !== null) {
            $sql .= ", gas_gat2 = :gas_gat2";
            $params[':gas_gat2'] = $gas_gat2;
        }

        $sql .= " WHERE ano_mes = :ano_mes";
        $upd = $pdo->prepare($sql);
        $upd->execute($params);
        
        registrarLog(
	        $pdo,
            $usuarioId,
            $nome,
            "UPDATE",
            "Apontamentos - Leitura de gás",
            "editou apontamento de gás."
        );

    } else {
        // Nenhum registro do mês: insere um novo. os campos gas podem ser null
        $ins = $pdo->prepare("INSERT INTO medicao_gas (ano_mes, data, gas_gat1, gas_gat2, obs, usuario_nome)
                              VALUES (:ano_mes, :data, :gas_gat1, :gas_gat2, :obs, :usuario_nome)");
        $ins->execute([
            ':ano_mes' => $ano_mes,
            ':data' => $data,
            ':gas_gat1' => $gas_gat1,
            ':gas_gat2' => $gas_gat2,
            ':obs' => $obs,
            ':usuario_nome' => $usuario
        ]);
        registrarLog(
	        $pdo,
            $usuarioId,
            $nome,
            "CREATE",
            "Apontamentos - Leitura de gás",
            "criou nova leitura de gás."
        );

    }

    $pdo->commit();

    echo json_encode(['success' => true, 'message' => 'Medição salva com sucesso.']);
    exit;
} catch (PDOException $e) {
    if ($pdo->inTransaction()) {
        $pdo->rollBack();
    }
    http_response_code(500);
    // Retornamos a mensagem para debug — remova em produção se preferir não vazar detalhes
    echo json_encode(['success' => false, 'message' => 'Erro ao salvar: ' . $e->getMessage()]);
    exit;
}
