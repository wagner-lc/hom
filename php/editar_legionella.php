
<?php

header('Content-Type: application/json; charset=utf-8');

require_once __DIR__ . '/conexao.php';

session_start();

require_once __DIR__ . '/log.php';

$usuarioId = $_SESSION['usuario_id'] ?? 0;
$nome = $_SESSION['usuario_nome'] ?? 'Desconhecido';

/* =========================================================
   EDIÇÃO PELO DATAGRID
   Recebe alterações em JSON
   ========================================================= */

$entradaJson = json_decode(file_get_contents('php://input'), true);

if (isset($entradaJson['alteracoes']) && is_array($entradaJson['alteracoes'])) {

    try {

        $pdo->beginTransaction();

        // Colunas que podem ser editadas
        $colunasPermitidas = [

            'data' => 'data',
            'quarto' => 'quarto',
            'obs' => 'obs',

            'temp_quente' => 'temp_quente',
            'temp_fria' => 'temp_fria',
            'cloro' => 'cloro',
            'ph' => 'ph',

            'gat1_caldeira1' => 'gat1_caldeira1',
            'gat1_caldeira2' => 'gat1_caldeira2',
            'gat1_saida' => 'gat1_saida',
            'gat1_retorno1' => 'gat1_retorno1',
            'gat1_retorno2' => 'gat1_retorno2',
            'gat1_agua' => 'gat1_agua',

            'gat2_caldeira1' => 'gat2_caldeira1',
            'gat2_caldeira2' => 'gat2_caldeira2',
            'gat2_saida' => 'gat2_saida',
            'gat2_retorno1' => 'gat2_retorno1',
            'gat2_retorno2' => 'gat2_retorno2',
            'gat2_agua' => 'gat2_agua'

        ];

        // Campos numéricos
        $camposNumericos = [

            'temp_quente',
            'temp_fria',
            'cloro',
            'ph',

            'gat1_caldeira1',
            'gat1_caldeira2',
            'gat1_saida',
            'gat1_retorno1',
            'gat1_retorno2',
            'gat1_agua',

            'gat2_caldeira1',
            'gat2_caldeira2',
            'gat2_saida',
            'gat2_retorno1',
            'gat2_retorno2',
            'gat2_agua'

        ];

        $totalAlteracoes = 0;

        foreach ($entradaJson['alteracoes'] as $alteracao) {

            $id = filter_var(
                $alteracao['id'] ?? null,
                FILTER_VALIDATE_INT
            );

            $coluna = $alteracao['coluna'] ?? '';
            $valor = $alteracao['valor'] ?? '';

            // Validação do registro e da coluna
            if (!$id || !isset($colunasPermitidas[$coluna])) {
                throw new Exception('Registro ou coluna inválidos.');
            }

            // Verifica se o registro existe
            $stmtExiste = $pdo->prepare("
                SELECT id
                FROM medicao_legionella
                WHERE id = ?
            ");

            $stmtExiste->execute([$id]);

            if (!$stmtExiste->fetchColumn()) {
                throw new Exception("Registro $id não encontrado.");
            }

            /* -------------------------------------------------
               TRATAMENTO DOS VALORES
               ------------------------------------------------- */

            // Data
            if ($coluna === 'data') {

                $dataObjeto = DateTime::createFromFormat(
                    '!d/m/Y',
                    trim((string) $valor)
                );

                // Também aceita YYYY-MM-DD
                if (!$dataObjeto) {
                    $dataObjeto = DateTime::createFromFormat(
                        '!Y-m-d',
                        trim((string) $valor)
                    );
                }

                if (!$dataObjeto) {
                    throw new Exception('Data inválida.');
                }

                $valor = $dataObjeto->format('Y-m-d');

            }

            // Campos numéricos
            elseif (in_array($coluna, $camposNumericos, true)) {

                if ($valor === '' || $valor === null || $valor === '-') {

                    $valor = null;

                } elseif (!is_numeric($valor)) {

                    throw new Exception(
                        "Valor numérico inválido para $coluna."
                    );

                } else {

                    $valor = (string) $valor;

                }

            }

            // Campos de texto
            else {

                $valor = trim((string) $valor);

                if (strlen($valor) > 5000) {
                    throw new Exception(
                        "Texto muito longo no campo $coluna."
                    );
                }

            }

            /* -------------------------------------------------
               ATUALIZAR BANCO
               ------------------------------------------------- */

            $nomeColuna = $colunasPermitidas[$coluna];

            $stmt = $pdo->prepare("
                UPDATE medicao_legionella
                SET `$nomeColuna` = ?
                WHERE id = ?
            ");

            $stmt->execute([$valor, $id]);

            $totalAlteracoes++;

        }

        $pdo->commit();

        /* -------------------------------------------------
           LOG
           ------------------------------------------------- */

        if ($totalAlteracoes > 0) {

            registrarLog(
                $pdo,
                $usuarioId,
                $nome,
                'UPDATE',
                'Apontamentos - Medidas de prevenção a legionella',
                'editou registros da tabela de prevenção a legionella.'
            );

        }

        echo json_encode([

            'success' => true,
            'message' => 'Alterações salvas com sucesso.',
            'total' => $totalAlteracoes

        ]);

    } catch (Throwable $e) {

        if ($pdo->inTransaction()) {
            $pdo->rollBack();
        }

        error_log(
            'Erro ao editar Legionella: ' . $e->getMessage()
        );

        http_response_code(400);

        echo json_encode([

            'success' => false,
            'message' => 'Erro ao salvar alterações: ' . $e->getMessage()

        ]);

    }

    exit;
}

/* =========================================================
   REQUISIÇÃO INVÁLIDA
   ========================================================= */

http_response_code(400);

echo json_encode([
    'success' => false,
    'message' => 'Nenhuma alteração válida foi recebida.'
]);

?>
