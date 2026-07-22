<?php
require 'conexao.php';
$ano = $_GET['ano'] ?? '';

try {
    if ($ano) {
        $stmt = $pdo->prepare("
            SELECT * FROM inspecao_filtros
            WHERE YEAR(data) = :ano
            ORDER BY local ASC, data ASC
        ");
        $stmt->execute([':ano' => $ano]);
    } else {
        $stmt = $pdo->query("
            SELECT * FROM inspecao_filtros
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
        $bimestre = ceil($mes / 2);
        $trKey = 'B' . $bimestre;
        $tooltip = htmlspecialchars("$usuario - $obs");

        if (!isset($historico[$local])) {
            $historico[$local] = ['B1' => '', 'B2' => '', 'B3' => '', 'B4' => '', 'B5' => '', 'B6' => ''];
        }

        // Exibe apenas o último registro por trimestre
        //$historico[$local][$trKey] = '<span title="' . $tooltip . '">' . date('d/m', strtotime($data)) . '</span>';
        $status = $row['status'] ?? 'Feito';
        if ($status === 'dnd') {
            $historico[$local][$trKey] = '<span title="' . $tooltip . '" style="color: red; font-weight: bold;">DND</span>';
        } else {
            $historico[$local][$trKey] = '<span title="' . $tooltip . '">' . date('d/m/y', strtotime($data)) . '</span>';
        }

    }

    //echo '<div class="tabela-scroll">'; // container que faz o scroll
    echo '<table class="historico-tabela" data-titulo="Troca de filtros HVAC">';
    echo '<thead>
            <tr>
                <th>Local</th>
                <th>B1(Jan-Fev)</th>
                <th>B2(Mar-Abr)</th>
                <th>B3(Mai-Jun)</th>
                <th>B4(Jul--Ago)</th>
                <th>B5(Set-Out)</th>
                <th>B6(Nov-Dez)</th>
            </tr>
        </thead>';
    echo '<tbody>';

    foreach ($historico as $local => $bimestres) {
        echo "<tr>";
        echo "<td>$local</td>";
        echo "<td>{$bimestres['B1']}</td>";
        echo "<td>{$bimestres['B2']}</td>";
        echo "<td>{$bimestres['B3']}</td>";
        echo "<td>{$bimestres['B4']}</td>";
        echo "<td>{$bimestres['B5']}</td>";
        echo "<td>{$bimestres['B6']}</td>";
        echo "</tr>";
    }

    echo '</tbody>';
    echo '</table>';
    echo '</div>'; // fecha .tabela-scroll

} catch (Exception $e) {
    echo '<p style="color:white">Erro: ' . $e->getMessage() . '</p>';
}
?>
