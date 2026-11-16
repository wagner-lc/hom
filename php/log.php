<?php

function registrarLog($pdo, $usuario_id, $usuario_nome, $acao, $modulo, $descricao = null) {

    $sql = "INSERT INTO log_atividades 
            (usuario_id, usuario_nome, acao, modulo, descricao)
            VALUES (:usuario_id, :usuario_nome, :acao, :modulo, :descricao)";

    try {
        $stmt = $pdo->prepare($sql);
        $stmt->execute([
            ':usuario_id'   => (int) $usuario_id,
            ':usuario_nome' => function_exists('mb_substr') ? mb_substr((string) $usuario_nome, 0, 100, 'UTF-8') : substr((string) $usuario_nome, 0, 100),
            ':acao'         => function_exists('mb_substr') ? mb_substr((string) $acao, 0, 20, 'UTF-8') : substr((string) $acao, 0, 20),
            ':modulo'       => function_exists('mb_substr') ? mb_substr((string) $modulo, 0, 100, 'UTF-8') : substr((string) $modulo, 0, 100),
            ':descricao'    => $descricao
        ]);
    } catch (Throwable $erro) {
        // Uma falha no histórico não deve cancelar a operação principal do usuário.
        error_log('GatMan: falha ao registrar atividade: ' . $erro->getMessage());
    }
}
