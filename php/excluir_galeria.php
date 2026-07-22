<?php
require_once "conexao.php";
header("Content-Type: application/json");
session_start();
require_once "log.php";
$usuarioId = $_SESSION['usuario_id'] ?? 0;
$nome = $_SESSION['usuario_nome'] ?? 'Desconhecido';

try {
    if (empty($_POST["id"])) {
        echo json_encode(["status" => "erro", "msg" => "ID não informado."]);
        exit;
    }

    $id = (int) $_POST["id"];

    // Busca nomes dos arquivos antes de excluir
    $stmt = $pdo->prepare("SELECT titulo, foto_antes, foto_depois FROM galeria WHERE id = :id");
    $stmt->execute([":id" => $id]);
    $registro = $stmt->fetch(PDO::FETCH_ASSOC);
    $titulo = $registro['titulo'] ?? 'Sem título';

    if (!$registro) {
        echo json_encode(["status" => "erro", "msg" => "Registro não encontrado."]);
        exit;
    }

    // Caminho da pasta
    $dir = __DIR__ . "/../imagens/galeria/";

    // Excluir arquivos se existirem
    if (!empty($registro["foto_antes"])) {
        $caminhoAntes = $dir . $registro["foto_antes"];
        if (file_exists($caminhoAntes)) {
            unlink($caminhoAntes);
        }
    }
    if (!empty($registro["foto_depois"])) {
        $caminhoDepois = $dir . $registro["foto_depois"];
        if (file_exists($caminhoDepois)) {
            unlink($caminhoDepois);
        }
    }

    // Agora remove do banco
    $stmt = $pdo->prepare("DELETE FROM galeria WHERE id = :id");
    $stmt->execute([
        ":id" => $id
    ]);
    registrarLog(
        $pdo,
        $usuarioId,
        $nome,
        "DELETE",
        "Galeria",
        "Deletou o item $titulo de galeria."
    );
    echo json_encode(["status" => "sucesso", "msg" => "Item e fotos excluídos com sucesso!"]);

} catch (Exception $e) {
    echo json_encode(["status" => "erro", "msg" => "Erro ao excluir: " . $e->getMessage()]);
}
