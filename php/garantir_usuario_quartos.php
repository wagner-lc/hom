<?php
function garantirColunaUsuarioQuartos(PDO $pdo): void {
    // O campo local começou como ENUM('quarto','casa_banho'), mas Status > Locais
    // usa slugs próprios (recepcao, copa_suja, etc.). O MySQL aceitava o INSERT
    // com valor vazio no ENUM, e a tela voltava a mostrar N/A após recarregar.
    $colunaLocal = $pdo->query("SHOW COLUMNS FROM quartos_itens LIKE 'local'")->fetch(PDO::FETCH_ASSOC);
    if ($colunaLocal && stripos((string)$colunaLocal['Type'], 'enum(') === 0) {
        $pdo->exec("ALTER TABLE quartos_itens MODIFY local VARCHAR(80) NOT NULL");
    }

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
