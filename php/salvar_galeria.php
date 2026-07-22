<?php
/*require_once "conexao.php";

header("Content-Type: application/json");

try {
    // Campos obrigatórios
    if (
        empty($_POST["titulo"]) ||
        empty($_POST["data"]) ||
        empty($_FILES["fotoAntes"]["name"]) ||
        empty($_FILES["fotoDepois"]["name"])
    ) {
        echo json_encode(["status" => "erro", "msg" => "Campos obrigatórios faltando."]);
        exit;
    }

    $titulo = $_POST["titulo"];
    $data = $_POST["data"];
    $descricao = $_POST["descricao"] ?? "";

    $dir = __DIR__ . "/../imagens/galeria/";

    if (!is_dir($dir)) {
        mkdir($dir, 0777, true);
    }

    // 🔥 força extensão .jpg independente do que o usuário mandou
    $fotoAntesNome = "antes_" . time() . "_" . uniqid() . ".jpg";
    $fotoDepoisNome = "depois_" . time() . "_" . uniqid() . ".jpg";

    $caminhoAntes = $dir . $fotoAntesNome;
    $caminhoDepois = $dir . $fotoDepoisNome;

    // Converte e salva as imagens como JPEG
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

        // Qualidade 85 (bom equilíbrio tamanho/qualidade)
        imagejpeg($imagem, $destino, 95);
        imagedestroy($imagem);

        return true;
    }

    if (!salvarComoJpg($_FILES["fotoAntes"]["tmp_name"], $caminhoAntes) ||
        !salvarComoJpg($_FILES["fotoDepois"]["tmp_name"], $caminhoDepois)) {
        echo json_encode(["status" => "erro", "msg" => "Erro ao processar imagens."]);
        exit;
    }

    // Salva no banco
    $sql = "INSERT INTO galeria (titulo, data, descricao, foto_antes, foto_depois) 
            VALUES (:titulo, :data, :descricao, :fotoAntes, :fotoDepois)";
    $stmt = $pdo->prepare($sql);
    $stmt->execute([
        ":titulo" => $titulo,
        ":data" => $data,
        ":descricao" => $descricao,
        ":fotoAntes" => $fotoAntesNome,
        ":fotoDepois" => $fotoDepoisNome
    ]);

    echo json_encode(["status" => "sucesso", "msg" => "Registro salvo com sucesso!"]);

} catch (Exception $e) {
    echo json_encode(["status" => "erro", "msg" => "Erro ao inserir no banco: " . $e->getMessage()]);
}/*
