<?php

function registrarLog($pdo, $usuario_id, $usuario_nome, $acao, $modulo, $descricao = null) {

    $sql = "INSERT INTO log_atividades 
            (usuario_id, usuario_nome, acao, modulo, descricao)
            VALUES (:usuario_id, :usuario_nome, :acao, :modulo, :descricao)";

    $stmt = $pdo->prepare($sql);

    $stmt->execute([
        ':usuario_id'   => $usuario_id,
        ':usuario_nome' => $usuario_nome,
        ':acao'         => $acao,
        ':modulo'       => $modulo,
        ':descricao'    => $descricao
    ]);
}