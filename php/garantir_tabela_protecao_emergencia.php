<?php
function garantirTabelaProtecaoEmergencia(PDO $pdo): void
{
    $pdo->exec("CREATE TABLE IF NOT EXISTS seguranca_protecao_registros (
        id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
        tipo_registro ENUM('inspecao', 'manutencao') NOT NULL,
        data DATE NOT NULL,
        equipamento_codigo VARCHAR(190) NOT NULL,
        edificio VARCHAR(80) NOT NULL,
        andar VARCHAR(80) NOT NULL,
        setor VARCHAR(100) NOT NULL,
        item VARCHAR(255) NOT NULL,
        status VARCHAR(40) DEFAULT NULL,
        modelo VARCHAR(100) DEFAULT NULL,
        observacoes TEXT DEFAULT NULL,
        manutencao TEXT DEFAULT NULL,
        tecnico VARCHAR(150) DEFAULT NULL,
        usuario VARCHAR(150) NOT NULL,
        criado_em TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
        INDEX idx_protecao_tipo_data (tipo_registro, data),
        INDEX idx_protecao_equipamento (equipamento_codigo)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci");

    $colunaImagem = $pdo->query("SHOW COLUMNS FROM seguranca_protecao_registros LIKE 'imagem'")->fetch(PDO::FETCH_ASSOC);
    if (!$colunaImagem) {
        $pdo->exec('ALTER TABLE seguranca_protecao_registros ADD COLUMN imagem VARCHAR(255) DEFAULT NULL AFTER tecnico');
    }
}
