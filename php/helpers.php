<?php

function nomeBonitoMaquina($maquina) {

    $maquina = strtolower(trim($maquina));

    $mapa = [
        'louca' => 'máquina de lavar louça',
        'frigorifico1' => 'frigorífico da copa suja',
        'frigorifico2' => 'frigorífico da copa limpa',
        'fiambre' => 'máquina de cortar fiambre',
        'sumo' => 'máquina de sumo',
        'gelo' => 'máquina de gelo',
        'cafe' => 'máquina de café',
        'pista' => 'pista de gelo',
        'rechaud' => 'rechaud',
        'lavar' => 'máquina de lavar roupa',
        'secar' => 'máquina de secar roupa'

    ];

    return $mapa[$maquina] ?? $maquina;
}

function nomeBonitoStatus($status) {

    $status = strtolower(trim($status));

    $mapa = [
        'manutencao' => 'atenção necessária',
        'pendente' => 'Pendente',
        'finalizado' => 'Finalizado'
    ];

    return $mapa[$status] ?? $status;
}