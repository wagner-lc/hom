<?php
require '../vendor/autoload.php'; // Caminho pode mudar dependendo da estrutura

require_once 'conexao.php';

use PhpOffice\PhpSpreadsheet\Spreadsheet;
use PhpOffice\PhpSpreadsheet\Writer\Xlsx;

$spreadsheet = new Spreadsheet();
$sheet = $spreadsheet->getActiveSheet();

// Cabeçalhos
$sheet->setCellValue('A1', 'ID');
$sheet->setCellValue('B1', 'Data');
$sheet->setCellValue('C1', 'Local');
$sheet->setCellValue('D1', 'Tipo');
$sheet->setCellValue('E1', 'Observações');
$sheet->setCellValue('F1', 'Status');
$sheet->setCellValue('G1', 'Imagem');

// Dados do banco
$stmt = $pdo->query("SELECT id, data, local, tipo, observacoes, status, imagem FROM manutencoes ORDER BY data DESC");
$manutencoes = $stmt->fetchAll(PDO::FETCH_ASSOC);

// Inserir os dados a partir da linha 2
$linha = 2;
foreach ($manutencoes as $m) {
    $sheet->setCellValue('A' . $linha, $m['id']);
    $sheet->setCellValue('B' . $linha, $m['data']);
    $sheet->setCellValue('C' . $linha, $m['local']);
    $sheet->setCellValue('D' . $linha, $m['tipo']);
    $sheet->setCellValue('E' . $linha, $m['observacoes']);
    $sheet->setCellValue('F' . $linha, $m['status']);
    $sheet->setCellValue('G' . $linha, $m['imagem']);
    $linha++;
}

// Definir cabeçalhos para download
header('Content-Type: application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
header('Content-Disposition: attachment;filename="manutencoes.xlsx"');
header('Cache-Control: max-age=0');

// Gerar e enviar para o navegador
$writer = new Xlsx($spreadsheet);
$writer->save('php://output');
exit;
