
<?php

header('Content-Type: application/json; charset=utf-8');

require_once __DIR__ . '/conexao.php';

session_start();

require_once __DIR__ . '/log.php';

$usuarioId = $_SESSION['usuario_id'] ?? 0;
$nome = $_SESSION['usuario_nome'] ?? 'Desconhecido';

// Evita que avisos PHP contaminem a resposta JSON
error_reporting(E_ALL);
ini_set('display_errors', '0');

try {

    // Recebe os dados enviados pelo FormData
    $json = file_get_contents('php://input');

    $dados = json_decode($json, true);

    if (!is_array($dados)) {
        throw new Exception('Dados JSON inválidos ou não recebidos.');
    }

    // Data escolhida ou data atual
    $dataInput = $dados['data'] ?? '';

    if (!empty($dataInput)) {

        $dataObjeto = DateTime::createFromFormat('!Y-m-d', $dataInput);

        if (!$dataObjeto || $dataObjeto->format('Y-m-d') !== $dataInput) {
            throw new Exception('Data inválida.');
        }

        $dataHoraSalvar = $dataInput . ' 00:00:00';

    } else {

        $dataHoraSalvar = date('Y-m-d H:i:s');

    }

    $dataOnly = date('Y-m-d', strtotime($dataHoraSalvar));

    // Campos que podem ser complementados ao longo do dia
    $campos = [

        'quarto',
        'obs',
        'temp_quente',
        'temp_fria',
        'cloro',
        'ph',

        'gat1_caldeira1',
        'gat1_caldeira2',
        'gat1_saida',
        'gat1_retorno1',
        'gat1_retorno2',
        'gat1_agua',

        'gat2_caldeira1',
        'gat2_caldeira2',
        'gat2_saida',
        'gat2_retorno1',
        'gat2_retorno2',
        'gat2_agua'

    ];

    // Procura um registro existente para aquele dia
    $sqlBusca = "
        SELECT *
        FROM medicao_legionella
        WHERE DATE(data) = :data
        LIMIT 1
    ";

    $stmtBusca = $pdo->prepare($sqlBusca);
    $stmtBusca->execute([':data' => $dataOnly]);

    $registroExistente = $stmtBusca->fetch(PDO::FETCH_ASSOC);

    // Prepara os valores preservando os dados já existentes
    $valores = [];

    foreach ($campos as $campo) {

        $novoValor = $dados[$campo] ?? '';

        $valores[$campo] = $novoValor !== ''
            ? $novoValor
            : ($registroExistente[$campo] ?? null);

    }

    if ($registroExistente) {

        // Atualiza somente os campos preenchidos,
        // preservando os valores anteriores dos campos vazios.
        $sql = "
            UPDATE medicao_legionella SET

                data = :data,
                usuario_nome = :usuario_nome,

                quarto = :quarto,
                obs = :obs,

                temp_quente = :temp_quente,
                temp_fria = :temp_fria,
                cloro = :cloro,
                ph = :ph,

                gat1_caldeira1 = :gat1_caldeira1,
                gat1_caldeira2 = :gat1_caldeira2,
                gat1_saida = :gat1_saida,
                gat1_retorno1 = :gat1_retorno1,
                gat1_retorno2 = :gat1_retorno2,
                gat1_agua = :gat1_agua,

                gat2_caldeira1 = :gat2_caldeira1,
                gat2_caldeira2 = :gat2_caldeira2,
                gat2_saida = :gat2_saida,
                gat2_retorno1 = :gat2_retorno1,
                gat2_retorno2 = :gat2_retorno2,
                gat2_agua = :gat2_agua

            WHERE id = :id
        ";

        $params = [
            ':id' => $registroExistente['id'],
            ':data' => $dataHoraSalvar,
            ':usuario_nome' => $nome
        ];

        $action = 'updated';

    } else {

        // Cria um novo registro para o dia
        $sql = "
            INSERT INTO medicao_legionella (

                data,
                usuario_nome,

                quarto,
                obs,

                temp_quente,
                temp_fria,
                cloro,
                ph,

                gat1_caldeira1,
                gat1_caldeira2,
                gat1_saida,
                gat1_retorno1,
                gat1_retorno2,
                gat1_agua,

                gat2_caldeira1,
                gat2_caldeira2,
                gat2_saida,
                gat2_retorno1,
                gat2_retorno2,
                gat2_agua

            ) VALUES (

                :data,
                :usuario_nome,

                :quarto,
                :obs,

                :temp_quente,
                :temp_fria,
                :cloro,
                :ph,

                :gat1_caldeira1,
                :gat1_caldeira2,
                :gat1_saida,
                :gat1_retorno1,
                :gat1_retorno2,
                :gat1_agua,

                :gat2_caldeira1,
                :gat2_caldeira2,
                :gat2_saida,
                :gat2_retorno1,
                :gat2_retorno2,
                :gat2_agua

            )
        ";

        $params = [
            ':data' => $dataHoraSalvar,
            ':usuario_nome' => $nome
        ];

        $action = 'created';

    }

    // Adiciona os campos ao conjunto de parâmetros
    foreach ($campos as $campo) {
        $params[':' . $campo] = $valores[$campo];
    }

    $stmt = $pdo->prepare($sql);
    $stmt->execute($params);

    // Registra a operação no log
    registrarLog(
        $pdo,
        $usuarioId,
        $nome,
        $action === 'created' ? 'CREATE' : 'UPDATE',
        'Apontamentos - Medidas de prevenção a legionella',
        $action === 'created'
            ? 'criou apontamento de prevenção a legionella'
            : 'atualizou apontamento de prevenção a legionella'
    );

    echo json_encode([

        'success' => true,
        'message' => $action === 'created'
            ? 'Medição salva!'
            : 'Medição atualizada!',

        'action' => $action,
        'data_salva' => $dataHoraSalvar

    ]);

} catch (Throwable $e) {

    error_log('Erro ao salvar Legionella: ' . $e->getMessage());

    http_response_code(500);

    echo json_encode([
        'success' => false,
        'message' => 'Erro ao salvar medição: ' . $e->getMessage()
    ]);

}

?>
