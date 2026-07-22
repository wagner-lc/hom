<?php
$dbPath = __DIR__ . '/../db/gatman.db';

try {
    $pdo = new PDO("sqlite:$dbPath");
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

    $sql = "
    CREATE TABLE IF NOT EXISTS manutencoes (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        data TEXT NOT NULL,
        local TEXT NOT NULL,
        tipo TEXT NOT NULL,
        observacoes TEXT,
        status TEXT NOT NULL
    );
    ";

    $pdo->exec($sql);
    echo "Tabela criada (ou já existente).";
} catch (PDOException $e) {
    echo "Erro: " . $e->getMessage();
}
?>
