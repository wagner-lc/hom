<?php
function garantirTabelaManutencoesExtintores(PDO $pdo): void
{
    $pdo->exec("CREATE TABLE IF NOT EXISTS manutencoes_extintores (
        id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
        data DATE DEFAULT NULL,
        local VARCHAR(150) DEFAULT NULL,
        tecnico TEXT DEFAULT NULL,
        manutencao TEXT DEFAULT NULL,
        usuario VARCHAR(150) DEFAULT NULL,
        criado_em TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
        tipo VARCHAR(100) NOT NULL DEFAULT '',
        motivo VARCHAR(255) DEFAULT NULL,
        obs TEXT DEFAULT NULL,
        imagem VARCHAR(255) DEFAULT NULL
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci");
}
