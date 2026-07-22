<?php
require_once "conexao.php";
header("Content-Type: application/json");
session_start();
require_once "log.php";
$usuarioId = $_SESSION['usuario_id'] ?? 0;
$nome = $_SESSION['usuario_nome'] ?? 'Desconhecido';

try {
    $titulo = $_POST["titulo"] ?? null;
    $data = $_POST["data"] ?? null;
    $descricao = $_POST["descricao"] ?? "";
    $id = $_POST["id"] ?? null;

    // validação mínima
    if (empty($titulo) || empty($data)) {
        echo json_encode(["status" => "erro", "msg" => "Título e data são obrigatórios."]);
        exit;
    }

    $dir = __DIR__ . "/../imagens/galeria/";
    if (!is_dir($dir)) {
        mkdir($dir, 0777, true);
    }

    // Função para salvar imagem em JPG
    function salvarComoJpg($tmp, $destino) {
        $info = getimagesize($tmp);
        if ($info === false) {
            return false;
        }

        switch ($info["mime"]) {
            case "image/jpeg":
                $imagem = imagecreatefromjpeg($tmp);
                break;
            case "image/png":
                $imagem = imagecreatefrompng($tmp);
                break;
            case "image/gif":
                $imagem = imagecreatefromgif($tmp);
                break;
            default:
                return false;
        }

        imagejpeg($imagem, $destino, 85);
        imagedestroy($imagem);

        return true;
    }

    // Processa fotos apenas se foram enviadas
    $fotoAntesNome = null;
    $fotoDepoisNome = null;

    if (!empty($_FILES["fotoAntes"]["name"])) {
        $fotoAntesNome = "antes_" . time() . "_" . uniqid() . ".jpg";
        $caminhoAntes = $dir . $fotoAntesNome;
        if (!salvarComoJpg($_FILES["fotoAntes"]["tmp_name"], $caminhoAntes)) {
            echo json_encode(["status" => "erro", "msg" => "Erro ao processar foto 'antes'."]);
            exit;
        }
    }

    if (!empty($_FILES["fotoDepois"]["name"])) {
        $fotoDepoisNome = "depois_" . time() . "_" . uniqid() . ".jpg";
        $caminhoDepois = $dir . $fotoDepoisNome;
        if (!salvarComoJpg($_FILES["fotoDepois"]["tmp_name"], $caminhoDepois)) {
            echo json_encode(["status" => "erro", "msg" => "Erro ao processar foto 'depois'."]);
            exit;
        }
    }

    // --- INSERIR ---
    if (empty($id)) {
        if (empty($fotoAntesNome) || empty($fotoDepoisNome)) {
            echo json_encode(["status" => "erro", "msg" => "As duas fotos são obrigatórias para um novo registro."]);
            exit;
        }

        $sql = "INSERT INTO galeria (titulo, data, descricao, foto_antes, foto_depois) 
                VALUES (:titulo, :data, :descricao, :fotoAntes, :fotoDepois)";
        registrarLog(
            $pdo,
            $usuarioId,
            $nome,
            "CREATE",
            "Galeria",
            "criou o item $titulo em galeria."
        );
        $stmt = $pdo->prepare($sql);
        $stmt->execute([
            ":titulo" => $titulo,
            ":data" => $data,
            ":descricao" => $descricao,
            ":fotoAntes" => $fotoAntesNome,
            ":fotoDepois" => $fotoDepoisNome
        ]);

        echo json_encode(["status" => "sucesso", "msg" => "Registro inserido com sucesso!"]);
        exit;
    }

    // --- ATUALIZAR ---
    // Busca fotos atuais para manter se não houver upload novo
    $stmt = $pdo->prepare("SELECT foto_antes, foto_depois FROM galeria WHERE id = :id");
    $stmt->execute([":id" => $id]);
    $registro = $stmt->fetch(PDO::FETCH_ASSOC);

    if (!$registro) {
        echo json_encode(["status" => "erro", "msg" => "Registro não encontrado."]);
        exit;
    }

    $dir = __DIR__ . "/../imagens/galeria/";

    // Se foi enviada uma nova foto "antes", apaga a antiga
    if (!empty($_FILES["fotoAntes"]["name"])) {
        $fotoAntesAntiga = $registro["foto_antes"];
        if ($fotoAntesAntiga && file_exists($dir . $fotoAntesAntiga)) {
            unlink($dir . $fotoAntesAntiga);
        }
    }

    // Se foi enviada uma nova foto "depois", apaga a antiga
    if (!empty($_FILES["fotoDepois"]["name"])) {
        $fotoDepoisAntiga = $registro["foto_depois"];
        if ($fotoDepoisAntiga && file_exists($dir . $fotoDepoisAntiga)) {
            unlink($dir . $fotoDepoisAntiga);
        }
    }

    // Se não enviou novas fotos, mantém as antigas
    if (empty($fotoAntesNome)) {
        $fotoAntesNome = $registro["foto_antes"];
    }
    if (empty($fotoDepoisNome)) {
        $fotoDepoisNome = $registro["foto_depois"];
    }

    $sql = "UPDATE galeria 
            SET titulo = :titulo, data = :data, descricao = :descricao, 
                foto_antes = :fotoAntes, foto_depois = :fotoDepois
            WHERE id = :id";
        registrarLog(
            $pdo,
            $usuarioId,
            $nome,
            "UPDATE",
            "Galeria",
            "editou o item $titulo em galeria."
        );

    $stmt = $pdo->prepare($sql);
    $stmt->execute([
        ":titulo" => $titulo,
        ":data" => $data,
        ":descricao" => $descricao,
        ":fotoAntes" => $fotoAntesNome,
        ":fotoDepois" => $fotoDepoisNome,
        ":id" => $id
    ]);

    echo json_encode(["status" => "sucesso", "msg" => "Registro atualizado com sucesso!"]);


} catch (Exception $e) {
    echo json_encode(["status" => "erro", "msg" => "Erro: " . $e->getMessage()]);
}
