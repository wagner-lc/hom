<?php
function garantirColunaUsuarioQuartos(PDO $pdo): void {
    $coluna = $pdo->query("SHOW COLUMNS FROM quartos_itens LIKE 'usuario_nome'")->fetch(PDO::FETCH_ASSOC);
    if (!$coluna) {
        $pdo->exec("ALTER TABLE quartos_itens ADD COLUMN usuario_nome VARCHAR(150) NULL AFTER data_registro");
    }
    foreach (['marca', 'modelo', 'tamanho'] as $campo) {
        $existe = $pdo->query("SHOW COLUMNS FROM quartos_itens LIKE '{$campo}'")->fetch(PDO::FETCH_ASSOC);
        if (!$existe) {
            $pdo->exec("ALTER TABLE quartos_itens ADD COLUMN {$campo} VARCHAR(150) NULL");
        }
    }
}
