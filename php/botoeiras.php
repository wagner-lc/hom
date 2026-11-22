<?php
declare(strict_types=1);
require_once __DIR__ . '/verifica_login.php';
require_once __DIR__ . '/conexao.php';
require_once __DIR__ . '/includes/botoeiras_helpers.php';

header('Content-Type: application/json; charset=utf-8');

try {
    garantirTabelaBotoeirasGatman($pdo);

    if ($_SERVER['REQUEST_METHOD'] === 'GET') {
        $stmt = $pdo->query('SELECT id, data, edificio, andar, local, status, obs, usuario_nome FROM inspecoes_botoeiras ORDER BY data ASC, edificio ASC, andar ASC, local ASC');
        echo json_encode(['success' => true, 'dados' => $stmt->fetchAll(PDO::FETCH_ASSOC)], JSON_UNESCAPED_UNICODE);
        exit;
    }

    if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
        http_response_code(405);
        echo json_encode(['success' => false, 'message' => 'Método não permitido.']);
        exit;
    }

    if (($_SESSION['nivel_acesso'] ?? '') !== 'admin') {
        http_response_code(403);
        echo json_encode(['success' => false, 'message' => 'Apenas administradores podem registar inspeções.']);
        exit;
    }

    $input = json_decode((string) file_get_contents('php://input'), true);
    if (!is_array($input)) throw new InvalidArgumentException('Dados inválidos.');

    if (($input['acao'] ?? '') === 'excluir_mes') {
        $mes = (string) ($input['mes'] ?? '');
        if (!preg_match('/^\d{4}-(0[1-9]|1[0-2])$/', $mes)) throw new InvalidArgumentException('Mês inválido.');
        $inicio = $mes . '-01';
        $fim = (new DateTimeImmutable($inicio))->modify('first day of next month')->format('Y-m-d');
        $stmt = $pdo->prepare('DELETE FROM inspecoes_botoeiras WHERE data >= :inicio AND data < :fim');
        $stmt->execute([':inicio' => $inicio, ':fim' => $fim]);
        echo json_encode(['success' => true, 'message' => 'Registos do mês excluídos.']);
        exit;
    }

    $data = (string) ($input['data'] ?? date('Y-m-d'));
    $dataValida = DateTimeImmutable::createFromFormat('!Y-m-d', $data);
    if (!$dataValida || $dataValida->format('Y-m-d') !== $data) throw new InvalidArgumentException('Data inválida.');
    $observacoes = trim((string) ($input['observacoes'] ?? ''));
    $registos = $input['locais'] ?? null;
    if (!is_array($registos) || !$registos) throw new InvalidArgumentException('Selecione pelo menos uma botoeira.');

    $permitidos = [];
    foreach (todosLocaisBotoeirasGatman() as $local) {
        $permitidos[implode('|', [$local['edificio'], $local['andar'], $local['local']])] = true;
    }
    $selecionados = [];
    foreach ($registos as $registo) {
        if (!is_array($registo)) throw new InvalidArgumentException('Local de inspeção inválido.');
        $edificio = trim((string) ($registo['edificio'] ?? ''));
        $andar = trim((string) ($registo['andar'] ?? ''));
        $local = trim((string) ($registo['local'] ?? ''));
        $status = strtolower(trim((string) ($registo['status'] ?? '')));
        if (!isset($permitidos[implode('|', [$edificio, $andar, $local])]) || !in_array($status, ['feito', 'dnd'], true)) {
            throw new InvalidArgumentException('Local ou estado da inspeção inválido.');
        }
        $selecionados[implode('|', [$edificio, $andar, $local])] = compact('edificio', 'andar', 'local', 'status');
    }

    $usuario = (string) ($_SESSION['usuario_nome'] ?? 'Utilizador');
    $pdo->beginTransaction();
    $consulta = $pdo->prepare('SELECT id FROM inspecoes_botoeiras WHERE edificio = :edificio AND andar = :andar AND local = :local AND YEAR(data) = :ano AND MONTH(data) = :mes LIMIT 1');
    $atualizar = $pdo->prepare('UPDATE inspecoes_botoeiras SET data = :data, status = :status, obs = :obs, usuario_nome = :usuario WHERE id = :id');
    $inserir = $pdo->prepare('INSERT INTO inspecoes_botoeiras (data, edificio, andar, local, status, obs, usuario_nome) VALUES (:data, :edificio, :andar, :local, :status, :obs, :usuario)');
    foreach ($selecionados as $registo) {
        $consulta->execute([':edificio' => $registo['edificio'], ':andar' => $registo['andar'], ':local' => $registo['local'], ':ano' => $dataValida->format('Y'), ':mes' => $dataValida->format('m')]);
        $existente = $consulta->fetchColumn();
        $parametros = [':data' => $data, ':status' => $registo['status'], ':obs' => $observacoes, ':usuario' => $usuario];
        if ($existente) $atualizar->execute($parametros + [':id' => $existente]);
        else $inserir->execute($parametros + [':edificio' => $registo['edificio'], ':andar' => $registo['andar'], ':local' => $registo['local']]);
    }
    $pdo->commit();
    echo json_encode(['success' => true, 'message' => 'Inspeção de botoeiras salva.'], JSON_UNESCAPED_UNICODE);
} catch (Throwable $erro) {
    if (isset($pdo) && $pdo instanceof PDO && $pdo->inTransaction()) $pdo->rollBack();
    $codigo = $erro instanceof InvalidArgumentException ? 422 : 500;
    http_response_code($codigo);
    error_log('GatMan botoeiras: ' . $erro->getMessage());
    echo json_encode(['success' => false, 'message' => $erro instanceof InvalidArgumentException ? $erro->getMessage() : 'Não foi possível processar as inspeções de botoeiras.'], JSON_UNESCAPED_UNICODE);
}
