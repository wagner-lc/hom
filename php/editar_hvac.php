
<?php

header('Content-Type: application/json; charset=utf-8');

require 'conexao.php';
session_start();
require_once 'log.php';

$usuarioId = $_SESSION['usuario_id'] ?? 0;
$nome = $_SESSION['usuario_nome'] ?? 'Desconhecido';

/* =========================================================
   EDIÇÃO PELO DATAGRID
   Recebe alterações em JSON
   ========================================================= */

$entradaJson = json_decode(file_get_contents('php://input'), true);

if (isset($entradaJson['alteracoes']) && is_array($entradaJson['alteracoes'])) {

    try {

        $pdo->beginTransaction();

        $colunasPermitidas = [
            'data'       => 'data',
            'local'      => 'local',
            'tecnico'    => 'tecnico',
            'manutencao' => 'manutencao',
            'obs'=> 'obs'
        ];

        foreach ($entradaJson['alteracoes'] as $alteracao) {

            $id = filter_var(
                $alteracao['id'] ?? null,
                FILTER_VALIDATE_INT
            );

            $coluna = $alteracao['coluna'] ?? '';
            $valor = $alteracao['valor'] ?? '';

            if (!$id || !isset($colunasPermitidas[$coluna])) {
                throw new Exception('Registro ou coluna inválidos.');
            }

            if (is_array($valor) || is_object($valor)) {
                throw new Exception('Valor de alteração inválido.');
            }

            $nomeColuna = $colunasPermitidas[$coluna];

            $stmt = $pdo->prepare("
                UPDATE manutencoes_hvac
                SET `$nomeColuna` = ?
                WHERE id = ?
            ");

            $stmt->execute([$valor, $id]);

        }

        $pdo->commit();

        registrarLog(
            $pdo,
            $usuarioId,
            $nome,
            "UPDATE",
            "Apontamentos - Manutenção HVAC",
            "editou registros da tabela de manutenção HVAC."
        );

        echo json_encode([
            'success' => true,
            'message' => 'Alterações salvas com sucesso.'
        ]);

    } catch (Throwable $e) {

        if ($pdo->inTransaction()) {
            $pdo->rollBack();
        }

        http_response_code(400);

        echo json_encode([
            'success' => false,
            'message' => 'Erro ao salvar alterações: ' . $e->getMessage()
        ]);
    }

    exit;
}


/* =========================================================
   DADOS RECEBIDOS DO JS
   ========================================================= */

$acao = $_POST['acao'] ?? '';

$id = $_POST['id'] ?? '';
$data = $_POST['data'] ?? '';
$local = trim($_POST['local'] ?? '');
$tecnico = trim($_POST['tecnico'] ?? '');
$manutencao = trim($_POST['manutencao'] ?? '');
$obs = trim($_POST['obs'] ?? '');


/* =========================================================
   BUSCAR
   ========================================================= */

if ($acao === "buscar") {

    try {

        $stmt = $pdo->prepare("
            SELECT
                data,
                local,
                tecnico,
                manutencao,
                usuario,
                obs
            FROM manutencoes_hvac
            WHERE id = ?
        ");

        $stmt->execute([$id]);

        $hvac = $stmt->fetch(PDO::FETCH_ASSOC);

        if (!$hvac) {
            throw new Exception('Manutenção não encontrada.');
        }

        echo json_encode([
            'success' => true,
            'dados' => $hvac
        ]);

    } catch (Throwable $e) {

        http_response_code(400);

        echo json_encode([
            'success' => false,
            'message' => 'Erro ao buscar manutenção: ' . $e->getMessage()
        ]);
    }

    exit;
}


/* =========================================================
   EDITAR
   ========================================================= */

if ($acao === "editar") {

    try {

        if (!filter_var($id, FILTER_VALIDATE_INT)) {
            throw new Exception('ID de registro inválido.');
        }

        if (empty($data)) {
            throw new Exception('Data é obrigatória.');
        }

        if (empty($local)) {
            throw new Exception('Local é obrigatório.');
        }

        if (empty($tecnico)) {
            throw new Exception('Técnico é obrigatório.');
        }

        if (empty($manutencao)) {
            throw new Exception('Descrição da manutenção é obrigatória.');
        }

        /* -------------------------------------------------
           VERIFICAR SE O REGISTRO EXISTE
           ------------------------------------------------- */

        $stmt = $pdo->prepare("
            SELECT id
            FROM manutencoes_hvac
            WHERE id = ?
        ");

        $stmt->execute([$id]);

        if (!$stmt->fetchColumn()) {
            throw new Exception('Manutenção não encontrada.');
        }


        /* -------------------------------------------------
           ATUALIZAR BANCO
           ------------------------------------------------- */

        $sql = "
            UPDATE manutencoes_hvac
            SET data = ?,
                local = ?,
                tecnico = ?,
                manutencao = ?,
                obs = ?
            WHERE id = ?
        ";

        $stmt = $pdo->prepare($sql);

        $stmt->execute([
            $data,
            $local,
            $tecnico,
            $manutencao,
            $id,
            $obs
        ]);


        /* -------------------------------------------------
           LOG
           ------------------------------------------------- */

        if ($stmt->rowCount() > 0) {

            registrarLog(
                $pdo,
                $usuarioId,
                $nome,
                "UPDATE",
                "Apontamentos - Manutenção HVAC",
                "editou uma manutenção HVAC no local $local."
            );

        }

        echo json_encode([
            'success' => true,
            'message' => 'Manutenção HVAC atualizada.'
        ]);

    } catch (Throwable $e) {

        http_response_code(400);

        echo json_encode([
            'success' => false,
            'message' => $e->getMessage()
        ]);
    }

    exit;
}


/* =========================================================
   AÇÃO INVÁLIDA
   ========================================================= */

echo json_encode([
    'success' => false,
    'message' => 'Ação inválida.'
]);

?>
