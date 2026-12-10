<?php

header('Content-Type: application/json; charset=utf-8');

require_once 'conexao.php';

session_start();

require_once 'log.php';


try {

    $andar = $_POST['andar'] ?? '';
    $setor = $_POST['setor'] ?? '';
    $item = $_POST['item'] ?? '';
    $status = $_POST['status'] ?? '';
    $modelo = $_POST['modelo'] ?? null;
    $observacoes = $_POST['observacoes'] ?? null;
    $data_manutencao = $_POST['data_manutencao'] ?? null;

    $usuarioId = $_SESSION['usuario_id'] ?? 0;
    $usuario = $_SESSION['usuario_nome'] ?? 'Desconhecido';


    if (empty($andar) || empty($setor) || empty($item) || empty($status)) {

        echo json_encode([
            'sucesso' => false,
            'mensagem' => 'Preencha todos os campos obrigatórios.'
        ]);

        exit;
    }


    $sql = "INSERT INTO seguranca
            (andar, setor, item, status, modelo, observacoes, data_manutencao, usuario)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)";


    $stmt = $pdo->prepare($sql);

    $stmt->execute([
        $andar,
        $setor,
        $item,
        $status,
        $modelo,
        $observacoes,
        $data_manutencao,
        $usuario
    ]);


    echo json_encode([
        'sucesso' => true,
        'mensagem' => 'Inspeção de segurança salva com sucesso!'
    ]);


} catch (PDOException $e) {

    echo json_encode([
        'sucesso' => false,
        'mensagem' => 'Erro ao salvar a inspeção.',
        'erro' => $e->getMessage()
    ]);
}