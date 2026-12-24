Add-Type -AssemblyName System.Drawing
$raizHom = Split-Path -Parent $PSScriptRoot
$pastaPwa = Join-Path $raizHom 'imagens/pwa'
[System.IO.Directory]::CreateDirectory($pastaPwa) | Out-Null
$imagemOrigem = [System.Drawing.Image]::FromFile((Join-Path $raizHom 'favicon.png'))
try {
    foreach ($icone in @(
        @{ Nome = 'hom-192.png'; Tamanho = 192; Escala = 0.86 }
        @{ Nome = 'hom-512.png'; Tamanho = 512; Escala = 0.86 }
        @{ Nome = 'hom-maskable-512.png'; Tamanho = 512; Escala = 0.68 }
        @{ Nome = 'hom-apple-180.png'; Tamanho = 180; Escala = 0.86 }
    )) {
        $tamanho = [int]$icone.Tamanho
        $bitmapPwa = [System.Drawing.Bitmap]::new($tamanho, $tamanho)
        $graficoPwa = [System.Drawing.Graphics]::FromImage($bitmapPwa)
        try {
            $graficoPwa.Clear([System.Drawing.ColorTranslator]::FromHtml('#007c4c'))
            $graficoPwa.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
            $graficoPwa.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
            $largura = [int]($tamanho * $icone.Escala)
            $altura = [int]($largura * $imagemOrigem.Height / $imagemOrigem.Width)
            $destino = [System.Drawing.Rectangle]::new([int](($tamanho - $largura) / 2), [int](($tamanho - $altura) / 2), $largura, $altura)
            $graficoPwa.DrawImage($imagemOrigem, $destino)
            $bitmapPwa.Save((Join-Path $pastaPwa $icone.Nome), [System.Drawing.Imaging.ImageFormat]::Png)
        } finally {
            $graficoPwa.Dispose()
            $bitmapPwa.Dispose()
        }
    }
} finally {
    $imagemOrigem.Dispose()
}
