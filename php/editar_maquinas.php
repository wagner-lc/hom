<?php

session_start();

header("Content-Type: application/json; charset=utf-8");

require_once "conexao.php";
require_once "log.php";

$usuarioId = $_SESSION['usuario_id'] ?? 0;
$nome = $_SESSION['usuario_nome'] ?? 'Desconhecido';

try {

    // =========================================
    // RECEBER ALTERAÇÕES DO JSON
    // =========================================

    $dados = json_decode(file_get_contents("php://input"), true);

    $alteracoes = $dados['alteracoes'] ?? [];

    if (!is_array($alteracoes) || empty($alteracoes)) {
        throw new Exception("Nenhuma alteração recebida.");
    }

    // =========================================
    // COLUNAS PERMITIDAS PARA EDIÇÃO
    // =========================================

    // Mapeamento entre DataGrid e banco de dados

    $colunasPermitidas = [
        'data'         => 'data',
        'temperatura'  => 'temperatura',
        'status'       => 'status',
        'manutencao'   => 'manutencao',
        'obs'          => 'observacoes'
    ];

    $registrosAlterados = [];

    // =========================================
    // ATUALIZAR REGISTROS
    // =========================================

    $pdo->beginTransaction();

    foreach ($alteracoes as $alteracao) {

        $id = filter_var(
            $alteracao['id'] ?? null,
            FILTER_VALIDATE_INT
        );

        $coluna = $alteracao['coluna'] ?? '';
        $valor = $alteracao['valor'] ?? '';

        if (!$id || $id < 1) {
            throw new Exception("ID da inspeção inválido.");
        }

        if (!isset($colunasPermitidas[$coluna])) {
            throw new Exception(
                "Coluna não permitida para edição: " . $coluna
            );
        }

        $colunaBanco = $colunasPermitidas[$coluna];

        // Confirma se o registro existe

        $stmtBusca = $pdo->prepare("
            SELECT id
            FROM maquinas
            WHERE id = ?
        ");

        $stmtBusca->execute([$id]);

        if (!$stmtBusca->fetchColumn()) {
            throw new Exception("Inspeção não encontrada. ID: " . $id);
        }

        // Atualiza somente a coluna modificada

        $sql = "
            UPDATE maquinas
            SET `$colunaBanco` = :valor
            WHERE id = :id
        ";

        $stmtUpdate = $pdo->prepare($sql);

        $stmtUpdate->execute([
            ':valor' => $valor,
            ':id' => $id
        ]);

        $registrosAlterados[$id] = true;
    }

    // =========================================
    // LOG
    // =========================================

    foreach (array_keys($registrosAlterados) as $id) {

        registrarLog(
            $pdo,
            $usuarioId,
            $nome,
            "UPDATE",
            "Apontamentos - Inspeção de máquinas",
            "editou informações da inspeção da máquina ID $id."
        );

    }

    $pdo->commit();

    // =========================================
    // RESPOSTA
    // =========================================

    echo json_encode([
        "success" => true,
        "message" => "Alterações salvas com sucesso!",
        "sucesso" => true,
        "mensagem" => "Alterações salvas com sucesso!"
    ], JSON_UNESCAPED_UNICODE);

} catch (Throwable $e) {

    if ($pdo->inTransaction()) {
        $pdo->rollBack();
    }

    error_log("Erro ao editar máquinas: " . $e->getMessage());

    echo json_encode([
        "success" => false,
        "message" => $e->getMessage(),
        "sucesso" => false,
        "mensagem" => $e->getMessage()
    ], JSON_UNESCAPED_UNICODE);

}

?>