<?php
function responderJsonRelatorio(int $status, array $dados): never
{
    http_response_code($status);
    echo json_encode($dados, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

function dataIsoRelatorioValida(string $valor): bool
{
    if (!preg_match('/^(\d{4})-(\d{2})-(\d{2})$/', $valor, $partes)) return false;
    return checkdate((int) $partes[2], (int) $partes[3], (int) $partes[1]);
}

function validarPeriodoRelatorio(string $inicio, string $fim): void
{
    if (!dataIsoRelatorioValida($inicio) || !dataIsoRelatorioValida($fim)) {
        responderJsonRelatorio(422, ['success' => false, 'erro' => 'Informe datas válidas para o período.']);
    }
    if ($inicio > $fim) {
        responderJsonRelatorio(422, ['success' => false, 'erro' => 'A data inicial não pode ser posterior à data final.']);
    }
}

function caminhoImagemRelatorioValido(?string $caminho): ?string
{
    $caminho = trim((string) $caminho);
    if ($caminho === '' || !preg_match('#^imagens/[A-Za-z0-9_./-]+\.(?:jpe?g|png|gif|webp)$#i', $caminho) || str_contains($caminho, '..')) {
        return null;
    }
    $arquivo = dirname(__DIR__) . DIRECTORY_SEPARATOR . str_replace('/', DIRECTORY_SEPARATOR, $caminho);
    return is_file($arquivo) ? $caminho : null;
}

function chaveTextoRelatorio(string $valor): string
{
    $valor = preg_replace('/\s+/u', ' ', trim($valor)) ?? trim($valor);
    return function_exists('mb_strtolower') ? mb_strtolower($valor, 'UTF-8') : strtolower($valor);
}

