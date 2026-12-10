<?php

header ('Content-type: application/json');
require 'conexao.php';
session_start();
require_once 'log.php';
$usuarioId = $_SESSION['usuario_id'];
$nome = $_SESSION ['usuario_nome'] ?? 'Desconhecido';

$acao = $_POST['acao'] ?? '';

$id = $_POST['id'] ?? '';
$tipo= $_POST['tipo'] ?? '';
$data = $_POST['data'] ?? '';
$local = $_POST['local'] ?? '';
$medida = $_POST['medida'] ?? '';
$observacoes = $_POST['observacoes'] ?? '';
$usuario = $_POST['usuario'] ?? '';
$central = $_POST['central'] ?? '';

/*teste
var_dump($usuarioId);
exit;*/

if ($acao == "buscar") {
    try {
        $stmt = $pdo->prepare("SELECT tipo, data, local, medida, observacoes, usuario, central FROM alarmes WHERE id=?");
        $stmt->execute([$id]);
        $alarmes = $stmt->fetch(PDO::FETCH_ASSOC);

    } catch (PDOException $e) {
        $response['error'] = 'Erro no banco de dados: ' . $e->getMessage();
    } catch (Exception $e) {
        $response['error'] = $e->getMessage();
    }

    echo json_encode([
        'success'=> true,
        'dados' => ($alarmes)
    ]);
    exit;
}
