<?php
function garantirPreferenciaSons(PDO $pdo): void
{
    $consulta = $pdo->query("SHOW COLUMNS FROM `user_preferences` LIKE 'sounds_enabled'");
    if ($consulta->fetch(PDO::FETCH_ASSOC)) return;

    try {
        $pdo->exec('ALTER TABLE `user_preferences` ADD COLUMN `sounds_enabled` TINYINT(1) NOT NULL DEFAULT 1 AFTER `color_palette`');
    } catch (PDOException $erro) {
        // Outra requisição pode ter criado a coluna ao mesmo tempo.
        $consulta = $pdo->query("SHOW COLUMNS FROM `user_preferences` LIKE 'sounds_enabled'");
        if (!$consulta->fetch(PDO::FETCH_ASSOC)) throw $erro;
    }
}
