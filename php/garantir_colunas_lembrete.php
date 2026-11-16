<?php
function garantirColunasLembrete(PDO $pdo): void
{
    $colunas = [
        'lembrete_silenciado' => 'TINYINT(1) NOT NULL DEFAULT 0',
        'lembrete_proximo' => 'DATETIME NULL',
        'lembrete_ultima_interacao' => 'DATETIME NULL',
        'lembrete_ultima_acao' => 'VARCHAR(50) NULL',
    ];

    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

    foreach ($colunas as $nome => $definicao) {
        $consulta = $pdo->prepare('SHOW COLUMNS FROM `manutencoes` LIKE ?');
        $consulta->execute([$nome]);

        if (!$consulta->fetch(PDO::FETCH_ASSOC)) {
            $pdo->exec("ALTER TABLE `manutencoes` ADD COLUMN `$nome` $definicao");
        }
    }
}
