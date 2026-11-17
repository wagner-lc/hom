<?php
require '../vendor/autoload.php'; // Caminho pode mudar dependendo da estrutura

require_once 'conexao.php';

use PhpOffice\PhpSpreadsheet\Spreadsheet;
use PhpOffice\PhpSpreadsheet\Writer\Xlsx;

$spreadsheet = new Spreadsheet();
$sheet = $spreadsheet->getActiveSheet();

// Cabeçalho padrão GatMan e rótulos das colunas.
$sheet->mergeCells('A1:G1');
$sheet->setCellValue('A1', 'GatMan');
$sheet->mergeCells('A2:G2');
$sheet->setCellValue('A2', 'Manutenções · GAT Rossio · Documento interno');
$sheet->mergeCells('A3:G3');
$sheet->setCellValue('A3', 'Gerado em: ' . date('d/m/Y H:i'));
foreach (['A4' => 'ID', 'B4' => 'Data', 'C4' => 'Local', 'D4' => 'Tipo', 'E4' => 'Observações', 'F4' => 'Status', 'G4' => 'Imagem'] as $celula => $rotulo) {
    $sheet->setCellValue($celula, $rotulo);
}

// Dados do banco
$stmt = $pdo->query("SELECT id, data, local, tipo, observacoes, status, imagem FROM manutencoes ORDER BY data DESC");
$manutencoes = $stmt->fetchAll(PDO::FETCH_ASSOC);

// Inserir os dados a partir da linha 5.
$linha = 5;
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

$sheet->getStyle('A1:G1')->applyFromArray([
    'font' => ['bold' => true, 'size' => 16, 'color' => ['argb' => 'FFFFFFFF']],
    'fill' => ['fillType' => \PhpOffice\PhpSpreadsheet\Style\Fill::FILL_SOLID, 'startColor' => ['argb' => 'FF173F35']],
    'alignment' => ['vertical' => \PhpOffice\PhpSpreadsheet\Style\Alignment::VERTICAL_CENTER],
]);
$sheet->getStyle('A2:G3')->getFont()->getColor()->setARGB('FF52645D');
$sheet->getStyle('A4:G4')->applyFromArray([
    'font' => ['bold' => true, 'color' => ['argb' => 'FFFFFFFF']],
    'fill' => ['fillType' => \PhpOffice\PhpSpreadsheet\Style\Fill::FILL_SOLID, 'startColor' => ['argb' => 'FF315C4E']],
]);
$ultimaLinha = max(4, $linha - 1);
$sheet->getStyle("A4:G{$ultimaLinha}")->applyFromArray([
    'borders' => ['allBorders' => ['borderStyle' => \PhpOffice\PhpSpreadsheet\Style\Border::BORDER_THIN, 'color' => ['argb' => 'FFCAD5D0']]],
    'alignment' => ['vertical' => \PhpOffice\PhpSpreadsheet\Style\Alignment::VERTICAL_TOP, 'wrapText' => true],
]);
foreach (range('A', 'G') as $coluna) $sheet->getColumnDimension($coluna)->setAutoSize(true);
$sheet->freezePane('A5');
$sheet->setAutoFilter("A4:G{$ultimaLinha}");

// Definir cabeçalhos para download
header('Content-Type: application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
header('Content-Disposition: attachment;filename="manutencoes.xlsx"');
header('Cache-Control: max-age=0');

// Gerar e enviar para o navegador
$writer = new Xlsx($spreadsheet);
$writer->save('php://output');
exit;
