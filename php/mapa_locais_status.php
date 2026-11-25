<?php
/**
 * Locais não residenciais exibidos em Status > Locais.
 *
 * Os códigos seguem andar + posição: 0x = térreo, 1x = primeiro piso,
 * 2x = segundo piso, 3x = terceiro piso, e assim por diante.
 * Ex.: Recepção 01 (código inteiro 1), Back Office 02 e Copa Suja 11.
 * As três casas de banho de clientes (H, M e acessível) são acompanhadas
 * como um único local coletivo para manter o código 11 reservado à Copa Suja.
 * Os códigos de ofícios com sufixo (_0, _1, _3...) acompanham os respectivos
 * pisos já usados pela lista de manutenção.
 */
return [
    1  => ['slug' => 'recepcao', 'nome' => 'Recepção', 'andar' => 0, 'posicao' => 1],
    2  => ['slug' => 'back', 'nome' => 'Back Office', 'andar' => 0, 'posicao' => 2],
    3  => ['slug' => 'oficio_0', 'nome' => 'Ofício Housekeeping', 'andar' => 0, 'posicao' => 3],
    4  => ['slug' => 'servidores', 'nome' => 'Servidores', 'andar' => 0, 'posicao' => 4],
    5  => ['slug' => 'waiting_room', 'nome' => 'Waiting Room', 'andar' => 0, 'posicao' => 5],
    6  => ['slug' => 'escritorio', 'nome' => 'Escritório Gerência', 'andar' => 0, 'posicao' => 6],
    7  => ['slug' => 'escada_emergencia', 'nome' => 'Escada Emergência', 'andar' => 0, 'posicao' => 7],
    8  => ['slug' => 'casas_banho', 'nome' => 'C/B Clientes (H, M e Handicap)', 'andar' => 0, 'posicao' => 8],

    11 => ['slug' => 'copa_suja', 'nome' => 'Copa Suja', 'andar' => 1, 'posicao' => 1],
    12 => ['slug' => 'copa_limpa', 'nome' => 'Copa Limpa', 'andar' => 1, 'posicao' => 2],
    13 => ['slug' => 'bastidor_malagata', 'nome' => 'Bastidor da Malagata', 'andar' => 1, 'posicao' => 3],
    14 => ['slug' => 'malagata', 'nome' => 'Malagata', 'andar' => 1, 'posicao' => 4],
    15 => ['slug' => 'pequeno_almoco', 'nome' => 'Área de Pequeno Almoço', 'andar' => 1, 'posicao' => 5],
    16 => ['slug' => 'oficio_1', 'nome' => 'Ofício Housekeeping', 'andar' => 1, 'posicao' => 6],
    17 => ['slug' => 'room_room', 'nome' => 'Room Room', 'andar' => 1, 'posicao' => 7],

    21 => ['slug' => 'vestiario_feminino', 'nome' => 'Vestiário Feminino', 'andar' => 2, 'posicao' => 1],
    22 => ['slug' => 'vestiario_masculino', 'nome' => 'Vestiário Masculino', 'andar' => 2, 'posicao' => 2],
    23 => ['slug' => 'refeitorio', 'nome' => 'Refeitório - Gat 2', 'andar' => 2, 'posicao' => 3],
    31 => ['slug' => 'oficio_3', 'nome' => 'Ofício Housekeeping', 'andar' => 3, 'posicao' => 1],
    32 => ['slug' => 'armazem', 'nome' => 'Armazém', 'andar' => 3, 'posicao' => 2],
    33 => ['slug' => 'area_tecnica_gat2', 'nome' => 'Área Técnica - Gat 2', 'andar' => 3, 'posicao' => 3],

    41 => ['slug' => 'oficio_manutencao', 'nome' => 'Ofício Manutenção', 'andar' => 4, 'posicao' => 1],
    42 => ['slug' => 'oficio_4', 'nome' => 'Ofício Housekeeping', 'andar' => 4, 'posicao' => 2],
    51 => ['slug' => 'lavanderia', 'nome' => 'Lavanderia', 'andar' => 5, 'posicao' => 1],
    52 => ['slug' => 'oficio_chefia', 'nome' => 'Ofício Housekeeping Chefia', 'andar' => 5, 'posicao' => 2],
    61 => ['slug' => 'area_tecnica', 'nome' => 'Área Técnica', 'andar' => 6, 'posicao' => 1],
    62 => ['slug' => 'oficio_6', 'nome' => 'Ofício Housekeeping', 'andar' => 6, 'posicao' => 2],
];
