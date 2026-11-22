<?php
declare(strict_types=1);

function locaisBotoeirasGatman(): array
{
    return [
        ['edificio' => 'GAT 1', 'andar' => 'Térreo', 'local' => 'Saída Back Office'],
        ['edificio' => 'GAT 1', 'andar' => 'Térreo', 'local' => 'Entrada Hotel'],
        ['edificio' => 'GAT 1', 'andar' => 'Térreo', 'local' => 'Waiting Room'],
        ['edificio' => 'GAT 1', 'andar' => 'Térreo', 'local' => 'WCs'],
        ['edificio' => 'GAT 1', 'andar' => 'Térreo', 'local' => 'Malagata'],
        ['edificio' => 'GAT 1', 'andar' => '1º Andar', 'local' => '103'],
        ['edificio' => 'GAT 1', 'andar' => '1º Andar', 'local' => 'Elevador'],
        ['edificio' => 'GAT 1', 'andar' => '1º Andar', 'local' => 'Escada Emergência'],
    ];
}

function todosLocaisBotoeirasGatman(): array
{
    $locais = locaisBotoeirasGatman();
    foreach (range(2, 6) as $andar) {
        foreach (['Lado esquerdo', 'Elevador', 'Escada Emergência'] as $local) {
            $locais[] = ['edificio' => 'GAT 1', 'andar' => $andar . 'º Andar', 'local' => $local];
        }
    }
    foreach ([
        ['edificio' => 'GAT 2', 'andar' => 'Térreo', 'local' => 'Saída Emergência'],
        ['edificio' => 'GAT 2', 'andar' => '1º Andar', 'local' => 'Corredor Terraço'],
        ['edificio' => 'GAT 2', 'andar' => '1º Andar', 'local' => 'Elevador'],
        ['edificio' => 'GAT 2', 'andar' => '2º Andar', 'local' => 'Elevador'],
    ] as $local) $locais[] = $local;
    return $locais;
}

function garantirTabelaBotoeirasGatman(PDO $pdo): void
{
    $pdo->exec("CREATE TABLE IF NOT EXISTS inspecoes_botoeiras (
        id INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
        data DATE NOT NULL,
        edificio VARCHAR(20) NOT NULL,
        andar VARCHAR(30) NOT NULL,
        local VARCHAR(100) NOT NULL,
        status ENUM('feito', 'dnd') NOT NULL,
        obs TEXT DEFAULT NULL,
        usuario_nome VARCHAR(150) NOT NULL,
        criado_em TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
        UNIQUE KEY uq_botoeira_data (edificio, andar, local, data),
        INDEX idx_botoeiras_data (data)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci");
}
