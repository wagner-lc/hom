<?php
// Função para traduzir o local
function traduzirLocal($valor) {
    $locais = [
        "recepcao" => "Recepção",
        "113" => "113 - 1º Andar - Gat 2",
        // Adicione mais locais conforme necessário
    ];
    return $locais[$valor] ?? $valor; // Se o valor não for encontrado, retorna o valor original
}

// Função para traduzir o tipo de manutenção
function traduzirTipo($valor) {
    $tipos = [
        "trocaPilhas" => "Troca de pilhas",
        "desbloqueioCofre" => "Desbloqueio de cofre",
        // Adicione mais tipos conforme necessário
    ];
    return $tipos[$valor] ?? $valor; // Se o valor não for encontrado, retorna o valor original
}
?>
