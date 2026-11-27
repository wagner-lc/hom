<?php
/**
 * Locais não residenciais exibidos em Status > Locais.
 *
 * Os códigos seguem andar + posição: 0x = térreo, 1x = primeiro piso,
 * 2x = segundo piso, 3x = terceiro piso, e assim por diante.
 * Ex.: Recepção 01 (código inteiro 1), Back Office 02 e Copa Suja 11.
 * As casas de banho H, M e acessível ocupam 08, 09 e 10; 10 é a décima
 * posição do térreo e Copa Suja começa no código 11.
 * Os códigos de ofícios com sufixo (_0, _1, _3...) acompanham os respectivos
 * pisos já usados pela lista de manutenção.
 */
return [
    1  => ['slug' => 'recepcao', 'nome' => 'Recepção', 'andar' => 0, 'posicao' => 1, 'extras' => ['ac']],
    2  => ['slug' => 'back', 'nome' => 'Back Office', 'andar' => 0, 'posicao' => 2],
    3  => ['slug' => 'oficio_0', 'nome' => 'Ofício Housekeeping', 'andar' => 0, 'posicao' => 3],
    4  => ['slug' => 'servidores', 'nome' => 'Servidores', 'andar' => 0, 'posicao' => 4, 'extras' => ['ac']],
    5  => ['slug' => 'waiting_room', 'nome' => 'Waiting Room', 'andar' => 0, 'posicao' => 5],
    6  => ['slug' => 'escritorio', 'nome' => 'Escritório Gerência', 'andar' => 0, 'posicao' => 6, 'extras' => ['ac']],
    7  => ['slug' => 'escada_emergencia', 'nome' => 'Escada Emergência', 'andar' => 0, 'posicao' => 7],
    8  => ['slug' => 'casas_banho_feminina', 'nome' => 'C/B Clientes Feminino', 'andar' => 0, 'posicao' => 8, 'extras' => ['sanita', 'lavatorio'], 'aliases' => ['casas_banho', 'C/B clientes']],
    9  => ['slug' => 'casas_banho_masculina', 'nome' => 'C/B Clientes Masculino', 'andar' => 0, 'posicao' => 9, 'extras' => ['sanita', 'lavatorio'], 'aliases' => ['casas_banho', 'C/B clientes']],
    10 => ['slug' => 'casas_banho_handcap', 'nome' => 'C/B Clientes Handicap', 'andar' => 0, 'posicao' => 10, 'extras' => ['sanita', 'lavatorio'], 'aliases' => ['casas_banho', 'C/B clientes']],

    11 => ['slug' => 'copa_suja', 'nome' => 'Copa Suja', 'andar' => 1, 'posicao' => 1, 'extras' => ['pia', 'ac']],
    12 => ['slug' => 'copa_limpa', 'nome' => 'Copa Limpa', 'andar' => 1, 'posicao' => 2, 'extras' => ['pia', 'ac']],
    13 => ['slug' => 'bastidor_malagata', 'nome' => 'Bastidor da Malagata', 'andar' => 1, 'posicao' => 3, 'extras' => ['pia', 'ac']],
    14 => ['slug' => 'malagata', 'nome' => 'Malagata', 'andar' => 1, 'posicao' => 4, 'extras' => ['ac']],
    15 => ['slug' => 'pequeno_almoco', 'nome' => 'Área de Pequeno Almoço', 'andar' => 1, 'posicao' => 5, 'extras' => ['ac']],
    16 => ['slug' => 'oficio_1', 'nome' => 'Ofício Housekeeping', 'andar' => 1, 'posicao' => 6],
    17 => ['slug' => 'room_room', 'nome' => 'Room Room', 'andar' => 1, 'posicao' => 7, 'extras' => ['ac']],

    21 => ['slug' => 'vestiario_feminino', 'nome' => 'Vestiário Feminino', 'andar' => 2, 'posicao' => 1, 'extras' => ['sanita', 'lavatorio']],
    22 => ['slug' => 'vestiario_masculino', 'nome' => 'Vestiário Masculino', 'andar' => 2, 'posicao' => 2, 'extras' => ['sanita', 'lavatorio']],
    23 => ['slug' => 'refeitorio', 'nome' => 'Refeitório - Gat 2', 'andar' => 2, 'posicao' => 3, 'extras' => ['pia']],
    31 => ['slug' => 'oficio_3', 'nome' => 'Ofício Housekeeping', 'andar' => 3, 'posicao' => 1],
    32 => ['slug' => 'armazem', 'nome' => 'Armazém', 'andar' => 3, 'posicao' => 2, 'extras' => ['pia']],
    33 => ['slug' => 'area_tecnica_gat2', 'nome' => 'Área Técnica - Gat 2', 'andar' => 3, 'posicao' => 3],

    41 => ['slug' => 'oficio_manutencao', 'nome' => 'Ofício Manutenção', 'andar' => 4, 'posicao' => 1, 'extras' => ['pia']],
    42 => ['slug' => 'oficio_4', 'nome' => 'Ofício Housekeeping', 'andar' => 4, 'posicao' => 2],
    51 => ['slug' => 'lavanderia', 'nome' => 'Lavanderia', 'andar' => 5, 'posicao' => 1],
    52 => ['slug' => 'oficio_chefia', 'nome' => 'Ofício Housekeeping Chefia', 'andar' => 5, 'posicao' => 2],
    61 => ['slug' => 'area_tecnica', 'nome' => 'Área Técnica', 'andar' => 6, 'posicao' => 1, 'extras' => ['pia']],
    62 => ['slug' => 'oficio_6', 'nome' => 'Ofício Housekeeping', 'andar' => 6, 'posicao' => 2],
];
