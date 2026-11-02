<?php

session_start();

header("Content-Type: application/json; charset=utf-8");

require_once "conexao.php";
require_once "log.php";

$usuarioId = $_SESSION['usuario_id'] ?? 0;
$nome = $_SESSION['usuario_nome'] ?? 'Desconhecido';

try {

    // =========================================
    // RECEBER IDS DO JSON
    // =========================================

    $dados = json_decode(file_get_contents("php://input"), true);

    $ids = $dados['ids'] ?? [];

    if (!is_array($ids) || empty($ids)) {
        throw new Exception("Nenhum registro foi informado.");
    }

    $ids = array_values(array_unique(
        array_filter(
            array_map('intval', $ids),
            fn($id) => $id > 0
        )
    ));

    if (empty($ids)) {
        throw new Exception("ID inválido ou não fornecido.");
    }

    // =========================================
    // BUSCAR REGISTROS
    // =========================================

    $placeholders = implode(',', array_fill(0, count($ids), '?'));

    $stmtBusca = $pdo->prepare("
        SELECT id, maquina, temperatura, status, imagem
        FROM maquinas
        WHERE id IN ($placeholders)
    ");

    $stmtBusca->execute($ids);

    $registros = $stmtBusca->fetchAll(PDO::FETCH_ASSOC);

    if (empty($registros)) {
        throw new Exception("Nenhum registro encontrado.");
    }

    // =========================================
    // EXCLUIR REGISTROS
    // =========================================

    $pdo->beginTransaction();

    $stmtExcluir = $pdo->prepare("
        DELETE FROM maquinas
        WHERE id = ?
    ");

    foreach ($registros as $registro) {

        $stmtExcluir->execute([$registro['id']]);

        if ($stmtExcluir->rowCount() !== 1) {
            throw new Exception(
                "Não foi possível excluir o registro ID " . $registro['id']
            );
        }

        registrarLog(
            $pdo,
            $usuarioId,
            $nome,
            "DELETE",
            "Apontamentos - Inspeção de máquinas",
            "deletou uma inspeção da máquina " .
            ($registro['maquina'] ?? '') .
            ", temperatura: " .
            ($registro['temperatura'] ?? '') .
            ", status: " .
            ($registro['status'] ?? '') . "."
        );
    }

    $pdo->commit();

    // =========================================
    // REMOVER IMAGENS
    // =========================================

    $pastaRaiz = realpath(__DIR__ . '/..');

    foreach ($registros as $registro) {

        $imagem = $registro['imagem'] ?? '';

        if (!$pastaRaiz || empty($imagem)) {
            continue;
        }

        // Impede caminhos absolutos e tentativas de sair da pasta do projeto
        if (
            str_contains($imagem, '..') ||
            str_contains($imagem, '\\') ||
            str_starts_with($imagem, '/')
        ) {
            continue;
        }

        $arquivo = realpath($pastaRaiz . DIRECTORY_SEPARATOR . $imagem);

        if (
            $arquivo &&
            is_file($arquivo) &&
            str_starts_with(
                $arquivo,
                $pastaRaiz . DIRECTORY_SEPARATOR
            )
        ) {
            @unlink($arquivo);
        }
    }

    // =========================================
    // RESPOSTA
    // =========================================

    $quantidade = count($registros);

    echo json_encode([
        "success" => true,
        "message" => $quantidade . " registro(s) excluído(s) com sucesso!"
    ], JSON_UNESCAPED_UNICODE);

} catch (Throwable $e) {

    if ($pdo->inTransaction()) {
        $pdo->rollBack();
    }

    error_log("Erro ao excluir máquinas: " . $e->getMessage());

    echo json_encode([
        "success" => false,
        "message" => $e->getMessage()
    ], JSON_UNESCAPED_UNICODE);
}

?>