<?php
function garantirColunasFast(PDO $pdo): void
{
    $colunas = [
        'data_recado' => 'DATE NULL',
        'checkout' => 'DATE NULL',
        'lembrete' => 'DATETIME NULL',
        'lembrete_proximo' => 'DATETIME NULL',
        'lembrete_silenciado' => 'TINYINT(1) NOT NULL DEFAULT 0',
        'lembrete_ultima_interacao' => 'DATETIME NULL',
        'lembrete_ultima_acao' => 'VARCHAR(50) NULL',
    ];

    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

    foreach ($colunas as $nome => $definicao) {
        $consulta = $pdo->prepare('SHOW COLUMNS FROM `fast_recados` LIKE ?');
        $consulta->execute([$nome]);
        if (!$consulta->fetch(PDO::FETCH_ASSOC)) {
            $pdo->exec("ALTER TABLE `fast_recados` ADD COLUMN `$nome` $definicao");
        }
    }
}
