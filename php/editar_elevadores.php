<?php

header('Content-Type: application/json');

require 'conexao.php';
session_start();
require_once 'log.php';

$usuarioId = $_SESSION['usuario_id'] ?? '';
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
            'data'    => 'data',
            'tipo'    => 'tipo',
            'local'   => 'local',
            'motivo'  => 'motivo',
            'tecnico' => 'tecnico',
            'obs'     => 'obs'
        ];


        foreach ($entradaJson['alteracoes'] as $alteracao) {

            $id = filter_var($alteracao['id'] ?? null, FILTER_VALIDATE_INT);
            $coluna = $alteracao['coluna'] ?? '';
            $valor = $alteracao['valor'] ?? '';

            if (!$id || !isset($colunasPermitidas[$coluna])) {
                throw new Exception('Registro ou coluna inválidos.');
            }

            /* Converter os rótulos da tabela para os valores do banco */

            if ($coluna === 'tipo') {
                $tipos = [
                    'preventiva' => 'preventiva',
                    'corretiva'  => 'corretiva'
                ];

                $chave = strtolower(trim($valor));

                if (!isset($tipos[$chave])) {
                    throw new Exception('Tipo de manutenção inválido.');
                }

                $valor = $tipos[$chave];
            }

            if ($coluna === 'local') {
                $locais = [
                    'gat 1' => 'gat1Elevador',
                    'gat 2' => 'gat2Elevador',
                    'elevador 1' => 'gat1Elevador',
                    'elevador 2' => 'gat2Elevador',
                    'elevador 1' => 'gat1Elevador',
                    'elevador 2' => 'gat2Elevador',
                    'gat1elevador' => 'gat1Elevador',
                    'gat2elevador' => 'gat2Elevador'
                ];

                $chave = strtolower(trim($valor));

                if (!isset($locais[$chave])) {
                    throw new Exception('Local inválido.');
                }

                $valor = $locais[$chave];
            }

            $nomeColuna = $colunasPermitidas[$coluna];

            $stmt = $pdo->prepare("
                UPDATE elevadores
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
            "Apontamentos - Manutenção de elevadores",
            "editou registros da tabela de manutenção de elevadores."
        );

        echo json_encode([
            'success' => true,
            'message' => 'Alterações salvas com sucesso.'
        ]);

    } catch (Throwable $e) {

        if ($pdo->inTransaction()) {
            $pdo->rollBack();
        }

        echo json_encode([
            'success' => false,
            'message' => 'Erro ao salvar alterações: ' . $e->getMessage()
        ]);
    }

    exit;
}

/* Pegar dados do JS */
$acao = $_POST['acao'] ?? '';

$id = $_POST['id'] ?? '';
$data = $_POST['data'] ?? '';
$tipo = $_POST['tipo'] ?? '';
$local = $_POST['local'] ?? '';
$motivo = $_POST['motivo'] ?? '';
$tecnico = $_POST['tecnico'] ?? '';
$obs = $_POST['obs'] ?? '';
$imagem = $_POST['imagem'] ?? '';
$removerImagem = $_POST['removerImagem'] ?? '0';

/* =========================================================
   BUSCAR
   ========================================================= */

if ($acao == "buscar") {

    try {

        $stmt = $pdo->prepare("
            SELECT data, tipo, local, motivo, tecnico, usuario, obs, imagem
            FROM elevadores
            WHERE id = ?
        ");

        $stmt->execute([$id]);

        $elevadores = $stmt->fetch(PDO::FETCH_ASSOC);

        echo json_encode([
            'success' => true,
            'dados' => $elevadores
        ]);

    } catch (PDOException $e) {

        echo json_encode([
            'success' => false,
            'message' => 'Erro no banco de dados: ' . $e->getMessage()
        ]);
    }

    exit;
}


/* =========================================================
   EDITAR
   ========================================================= */

if ($acao == "editar") {

    try {

        /* -------------------------------------------------
           BUSCAR IMAGEM ATUAL NO BANCO
           ------------------------------------------------- */

        $stmt = $pdo->prepare("
            SELECT imagem
            FROM elevadores
            WHERE id = ?
        ");

        $stmt->execute([$id]);

        $elevadores = $stmt->fetch(PDO::FETCH_ASSOC);

        $imagemAntiga = $elevadores['imagem'] ?? '';


        if ($removerImagem === '1') {

            $caminhoAntigo = '';

            if (!empty($imagemAntiga)) {
                $caminhoAntigo = __DIR__ . '/../' . $imagemAntiga;
            }

            if ($removerImagem === '1') {

                if (!empty($imagemAntiga)) {

                    $caminhoAntigo = __DIR__ . '/../' . $imagemAntiga;

                    if (file_exists($caminhoAntigo)) {
                        unlink($caminhoAntigo);
                    }
                }

                $imagem = '';
            }
        }


        /* -------------------------------------------------
           NOVA IMAGEM
           ------------------------------------------------- */

        if (
            isset($_FILES['editFotoElevadores']) &&
            $_FILES['editFotoElevadores']['error'] === UPLOAD_ERR_OK
        ) {

            $nomeTmp = $_FILES['editFotoElevadores']['tmp_name'];

            $extensao = pathinfo(
                $_FILES['editFotoElevadores']['name'],
                PATHINFO_EXTENSION
            );

            $nomeSeguro = uniqid('img_', true) . '.' . $extensao;

            $caminhoFinal = __DIR__ . '/../imagens/elevadores/' . $nomeSeguro;


            /* Apagar imagem antiga */

            if (!empty($imagemAntiga)) {

                $caminhoAntigo = __DIR__ . '/../' . $imagemAntiga;

                if (file_exists($caminhoAntigo)) {
                    unlink($caminhoAntigo);
                }
            }


            /* Salvar nova imagem */

            if (move_uploaded_file($nomeTmp, $caminhoFinal)) {

                $imagem = 'imagens/elevadores/' . $nomeSeguro;
            }
        }


        /* -------------------------------------------------
           ATUALIZAR BANCO
           ------------------------------------------------- */


        $sql = "
            UPDATE elevadores
            SET data = ?,
                tipo = ?,
                local = ?,
                motivo = ?,
                tecnico = ?,
                obs = ?,
                imagem = ?
            WHERE id = ?
        ";

        $params = [
            $data,
            $tipo,
            $local,
            $motivo,
            $tecnico,
            $obs,
            $imagem,
            $id
        ];

        $stmt = $pdo->prepare($sql);


        if (!$stmt->execute($params)) {

            throw new Exception(
                'Erro ao atualizar o banco de dados'
            );
        }


        /* Verifica se algum registro foi alterado */

        if ($stmt->rowCount() > 0) {

            $response['success'] = true;
            $response['message'] = "Inspeção atualizada.";

        } else {

            $response['success'] = false;
            $response['message'] = "Nenhum registo foi alterado.";
        }


        /* Log */

        if ($stmt->rowCount() > 0) {

            registrarLog(
                $pdo,
                $usuarioId,
                $nome,
                "UPDATE",
                "Apontamentos - Manutenção de elevadores",
                "editou uma manutenção de elevadores."
            );
        }


    } catch (PDOException $e) {

        $response = [
            'success' => false,
            'message' => 'Erro no banco de dados: ' . $e->getMessage()
        ];

    } catch (Exception $e) {

        $response = [
            'success' => false,
            'message' => $e->getMessage()
        ];
    }


    echo json_encode($response);
    exit;
}
