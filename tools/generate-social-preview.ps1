Add-Type -AssemblyName System.Drawing
$outputPath = Join-Path (Split-Path $PSScriptRoot -Parent) 'og-preview.png'
$bitmap = [System.Drawing.Bitmap]::new(1200, 630)
$graphics = [System.Drawing.Graphics]::FromImage($bitmap)
$graphics.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
$graphics.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit

function New-PreviewBrush([string]$color) {
    return [System.Drawing.SolidBrush]::new([System.Drawing.ColorTranslator]::FromHtml($color))
}
function Draw-PreviewText([string]$text, [string]$fontName, [float]$size, [string]$color, [float]$x, [float]$y, [bool]$bold) {
    $fontStyle = if ($bold) { [System.Drawing.FontStyle]::Bold } else { [System.Drawing.FontStyle]::Regular }
    $font = [System.Drawing.Font]::new($fontName, $size, $fontStyle, [System.Drawing.GraphicsUnit]::Pixel)
    $brush = New-PreviewBrush $color
    $graphics.DrawString($text, $font, $brush, $x, $y)
    $brush.Dispose()
    $font.Dispose()
}
function Fill-PreviewPolygon([string]$color, [System.Drawing.PointF[]]$points) {
    $brush = New-PreviewBrush $color
    $graphics.FillPolygon($brush, $points)
    $brush.Dispose()
}
try {
    $graphics.Clear([System.Drawing.ColorTranslator]::FromHtml('#17372e'))
    $gridPen = [System.Drawing.Pen]::new([System.Drawing.Color]::FromArgb(20, 213, 244, 222), 1)
    for ($x = 0; $x -le 1200; $x += 36) { $graphics.DrawLine($gridPen, $x, 0, $x, 630) }
    for ($y = 0; $y -le 630; $y += 36) { $graphics.DrawLine($gridPen, 0, $y, 1200, $y) }
    $gridPen.Dispose()
    Draw-PreviewText 'Ijaz.dev' 'Segoe UI' 30 '#d5f4de' 64 48 $true
    Draw-PreviewText 'SENIOR BACKEND DEVELOPER' 'Consolas' 23 '#a6dfac' 65 163 $true
    Draw-PreviewText 'Business systems,' 'Segoe UI' 70 '#f6f5ef' 60 212 $true
    Draw-PreviewText 'built to work.' 'Segoe UI' 70 '#a6dfac' 60 298 $true
    Draw-PreviewText 'Laravel  /  Python  /  Odoo  /  REST APIs' 'Segoe UI' 27 '#d5f4de' 65 448 $false
    Fill-PreviewPolygon '#e2f6c7' @(
        [System.Drawing.PointF]::new(887, 161), [System.Drawing.PointF]::new(1010, 103),
        [System.Drawing.PointF]::new(1132, 164), [System.Drawing.PointF]::new(1007, 228)
    )
    Fill-PreviewPolygon '#8cc99a' @(
        [System.Drawing.PointF]::new(887, 161), [System.Drawing.PointF]::new(1007, 228),
        [System.Drawing.PointF]::new(1007, 371), [System.Drawing.PointF]::new(887, 302)
    )
    Fill-PreviewPolygon '#4b9970' @(
        [System.Drawing.PointF]::new(1007, 228), [System.Drawing.PointF]::new(1132, 164),
        [System.Drawing.PointF]::new(1132, 306), [System.Drawing.PointF]::new(1007, 371)
    )
    Draw-PreviewText '</>' 'Consolas' 35 '#204f38' 903 225 $true
    $bitmap.Save($outputPath, [System.Drawing.Imaging.ImageFormat]::Png)
    Write-Output "Created $outputPath"
} finally {
    $graphics.Dispose()
    $bitmap.Dispose()
}
