<?php
header('Content-Type: application/json');
require '../php/conexao.php';
session_start();
require_once "log.php";
$usuarioId = $_SESSION['usuario_id'] ?? 0;
$nome = $_SESSION['usuario_nome'] ?? 'Desconhecido';

error_reporting(E_ALL);
ini_set('display_errors', 1);

try {
    // Receber e validar dados
    $json = file_get_contents('php://input');
    $dados = json_decode($json, true);

    if (json_last_error() !== JSON_ERROR_NONE) {
        throw new Exception('Dados JSON inválidos');
    }

    $usuario = $_SESSION['usuario_nome'] ?? 'Sistema';

    // Tratamento da data/hora
    $dataHoraInput = $dados['data'] ?? null;
    if ($dataHoraInput) {
        $dataHoraSalvar = $dataHoraInput; // usa a escolhida pelo usuário
    } else {
            $dataHoraSalvar = date('Y-m-d H:i:s'); // fallback: atual
        }


        // Buscar registro existente usando apenas a data (sem quarto)
        $dataOnly = date('Y-m-d', strtotime($dataHoraSalvar));
        $sqlBusca = "SELECT * FROM medicao_legionella WHERE DATE(data) = :data LIMIT 1";
        $stmtBusca = $pdo->prepare($sqlBusca);
        $stmtBusca->execute([':data' => $dataOnly]);
        $registroExistente = $stmtBusca->fetch(PDO::FETCH_ASSOC);

        // Lista completa de campos
        $campos = [
            'quarto', // <-- ADICIONAR AQUI
            'obs', 'temp_quente', 'temp_fria', 'cloro', 'ph',
            'gat1_caldeira1', 'gat1_caldeira2', 'gat1_saida', 'gat1_retorno1', 'gat1_retorno2', 'gat1_agua',
            'gat2_caldeira1', 'gat2_caldeira2', 'gat2_saida', 'gat2_retorno1', 'gat2_retorno2', 'gat2_agua'
        ];


        // Preparar valores para inserção/atualização
        $valores = [];
        foreach ($campos as $campo) {
            $valores[$campo] = isset($dados[$campo]) && $dados[$campo] !== ''
                ? $dados[$campo]
                : ($registroExistente[$campo] ?? null);
        }

        if ($registroExistente) {
            // Atualização usando ID do registro existente
            $sql = "UPDATE medicao_legionella SET 
                    data = :data,
                    usuario_nome = :usuario_nome,
                    quarto = :quarto,
                    obs = :obs,
                    temp_quente = :temp_quente,
                    temp_fria = :temp_fria,
                    cloro = :cloro,
                    ph = :ph,
                    gat1_caldeira1 = :gat1_caldeira1,
                    gat1_caldeira2 = :gat1_caldeira2,
                    gat1_saida = :gat1_saida,
                    gat1_retorno1 = :gat1_retorno1,
                    gat1_retorno2 = :gat1_retorno2,
                    gat1_agua = :gat1_agua,
                    gat2_caldeira1 = :gat2_caldeira1,
                    gat2_caldeira2 = :gat2_caldeira2,
                    gat2_saida = :gat2_saida,
                    gat2_retorno1 = :gat2_retorno1,
                    gat2_retorno2 = :gat2_retorno2,
                    gat2_agua = :gat2_agua
                    WHERE id = :id";

            $params = [
                ':id' => $registroExistente['id'],
                ':data' => $dataHoraSalvar,
                ':usuario_nome' => $usuario,
                // ... (todos os outros parâmetros)
            ];

            // Adicionar todos os parâmetros ao array
            foreach ($campos as $campo) {
                $params[':' . $campo] = $valores[$campo];
            }

            $stmt = $pdo->prepare($sql);
            $executado = $stmt->execute($params);
            $action = 'updated';
        } else {
            // Inserção de novo registro
            $sql = "INSERT INTO medicao_legionella (
                    data, usuario_nome, quarto, obs,
                    temp_quente, temp_fria, cloro, ph,
                    gat1_caldeira1, gat1_caldeira2, gat1_saida,
                    gat1_retorno1, gat1_retorno2, gat1_agua,
                    gat2_caldeira1, gat2_caldeira2, gat2_saida,
                    gat2_retorno1, gat2_retorno2, gat2_agua
                ) VALUES (
                    :data, :usuario_nome, :quarto, :obs,
                    :temp_quente, :temp_fria, :cloro, :ph,
                    :gat1_caldeira1, :gat1_caldeira2, :gat1_saida,
                    :gat1_retorno1, :gat1_retorno2, :gat1_agua,
                    :gat2_caldeira1, :gat2_caldeira2, :gat2_saida,
                    :gat2_retorno1, :gat2_retorno2, :gat2_agua
                )";

            $params = [
                ':data' => $dataHoraSalvar,
                ':usuario_nome' => $usuario,
                // ... (todos os outros parâmetros)
            ];

            // Adicionar todos os parâmetros ao array
            foreach ($campos as $campo) {
                $params[':' . $campo] = $valores[$campo];
            }

            $stmt = $pdo->prepare($sql);
            $executado = $stmt->execute($params);
            $action = 'created';
        }
            registrarLog(
            $pdo,
            $usuarioId,
            $nome,
            "CREATE",
            "Apontamentos - Medidas de prevenção a legionella",
            "criou apontamento de prevenção a legionella"
        );


        // Retornar resposta
        echo json_encode([
            'success' => true,
            'action' => $action,
            'data_salva' => $dataHoraSalvar,
            'data_formatada' => date('d/m/Y H:i:s', strtotime($dataHoraSalvar))
        ]);

    } catch (PDOException $e) {
        http_response_code(500);
        echo json_encode([
            'success' => false,
            'message' => 'Erro de banco de dados: ' . $e->getMessage(),
            'error_info' => $e->errorInfo
        ]);
    } catch (Exception $e) {
        http_response_code(500);
        echo json_encode([
            'success' => false,
            'message' => 'Erro: ' . $e->getMessage()
        ]);
    }
    ?>