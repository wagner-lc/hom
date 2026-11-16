<?php
function garantirColunaUsuarioQuartos(PDO $pdo): void {
    $coluna = $pdo->query("SHOW COLUMNS FROM quartos_itens LIKE 'usuario_nome'")->fetch(PDO::FETCH_ASSOC);
    if (!$coluna) {
        $pdo->exec("ALTER TABLE quartos_itens ADD COLUMN usuario_nome VARCHAR(150) NULL AFTER data_registro");
    }
}
