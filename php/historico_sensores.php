<?php
require 'conexao.php';
$ano = $_GET['ano'] ?? '';

try {
    //$stmt = $pdo->query("SELECT * FROM inspecao_sensores ORDER BY local ASC, data ASC");
    if ($ano) {
        $stmt = $pdo->prepare("
            SELECT * FROM inspecao_sensores
            WHERE YEAR(data) = :ano
            ORDER BY local ASC, data ASC
        ");
        $stmt->execute([':ano' => $ano]);
    } else {
        $stmt = $pdo->query("
            SELECT * FROM inspecao_sensores
            ORDER BY local ASC, data ASC
        ");
    }
    
    
    
    $inspecoes = $stmt->fetchAll(PDO::FETCH_ASSOC);

    $historico = [];

    foreach ($inspecoes as $row) {
        $local = $row['local'];
        $data = $row['data'];
        $usuario = $row['usuario_nome'] ?? '';
        $obs = $row['obs'] ?? '';
        $mes = date('n', strtotime($data));

        // Divide o ano em 2 semestres (1º = Jan-Jun, 2º = Jul-Dez)
        $semestre = ($mes <= 6) ? 'S1' : 'S2';
        $tooltip = htmlspecialchars("$usuario - $obs");

        if (!isset($historico[$local])) {
            $historico[$local] = ['S1' => '', 'S2' => ''];
        }

        // Exibe apenas o último registro por semestre
        $status = $row['status'] ?? 'Feito';
        if ($status === 'dnd') {
            $historico[$local][$semestre] = '<span title="' . $tooltip . '" style="color: red; font-weight: bold;">DND</span>';
        } else {
            $historico[$local][$semestre] = '<span title="' . $tooltip . '">' . date('d/m/y', strtotime($data)) . '</span>';
        }
    }

    //echo '<div class="tabela-scroll">';
    echo '<table class="historico-tabela"data-titulo="Inspeções de sensores de incêndio">';
    echo '<thead>
            <tr>
                <th>Local</th>
                <th>S1 (Jan-Jun)</th>
                <th>S2 (Jul-Dez)</th>
            </tr>
        </thead>';
    echo '<tbody>';

    foreach ($historico as $local => $semestres) {
        echo "<tr>";
        echo "<td>$local</td>";
        echo "<td>{$semestres['S1']}</td>";
        echo "<td>{$semestres['S2']}</td>";
        echo "</tr>";
    }

    echo '</tbody>';
    echo '</table>';
    echo '</div>';

} catch (Exception $e) {
    echo '<p style="color:white">Erro: ' . $e->getMessage() . '</p>';
}
?>
