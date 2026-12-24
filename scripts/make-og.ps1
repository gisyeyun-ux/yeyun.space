# Regenerates public/og.png (1200x630).
# System fonts, pure typography, no gradient / shadow / radius -- consistent with design spec S0.
#
# This script is deliberately ASCII-only: Windows PowerShell 5.1 decodes
# BOM-less UTF-8 scripts as ANSI, which mangles CJK literals. All visible text
# lives in og-texts.json and is read as UTF-8 at runtime.
# The wording must be kept in sync with the claim field in src/content/site.ts.
#
# Usage: powershell -NoProfile -ExecutionPolicy Bypass -File scripts/make-og.ps1
$ErrorActionPreference = "Stop"
Add-Type -AssemblyName System.Drawing

$txtPath = Join-Path $PSScriptRoot "og-texts.json"
$txt = [System.IO.File]::ReadAllText($txtPath, [System.Text.Encoding]::UTF8) | ConvertFrom-Json

$outPath = Join-Path (Split-Path $PSScriptRoot -Parent) "public\og.png"

$W = 1200; $H = 630
$bmp = New-Object System.Drawing.Bitmap($W, $H)
$g = [System.Drawing.Graphics]::FromImage($bmp)
$g.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit
$g.Clear([System.Drawing.Color]::White)

$ink  = [System.Drawing.Color]::FromArgb(255, 17, 17, 17)
$gray = [System.Drawing.Color]::FromArgb(255, 110, 110, 110)
$rule = [System.Drawing.Color]::FromArgb(255, 216, 216, 216)
$ikb  = [System.Drawing.Color]::FromArgb(255, 0, 47, 167)

$bInk  = New-Object System.Drawing.SolidBrush($ink)
$bGray = New-Object System.Drawing.SolidBrush($gray)
$bRule = New-Object System.Drawing.SolidBrush($rule)
$bIkb  = New-Object System.Drawing.SolidBrush($ikb)

$titleFont = New-Object System.Drawing.Font("Microsoft YaHei", 64, [System.Drawing.FontStyle]::Bold, [System.Drawing.GraphicsUnit]::Pixel)
$headFont  = New-Object System.Drawing.Font("Microsoft YaHei", 25, [System.Drawing.FontStyle]::Regular, [System.Drawing.GraphicsUnit]::Pixel)
$monoFont  = New-Object System.Drawing.Font("Consolas", 18, [System.Drawing.FontStyle]::Regular, [System.Drawing.GraphicsUnit]::Pixel)

$pad = 76
$right = $W - $pad

function TextWidth([string]$s, [System.Drawing.Font]$f) {
  return $g.MeasureString($s, $f).Width
}

# top identity row + hairline
$g.DrawString($txt.mark, $headFont, $bInk, [single]$pad, [single]50)
$fw = TextWidth $txt.field $monoFont
$g.DrawString($txt.field, $monoFont, $bGray, [single]($right - $fw), [single]56)
$g.FillRectangle($bRule, [single]$pad, [single]110, [single]($right - $pad), [single]2)

# claim, two lines; the emphasised segment carries the single accent colour
$g.DrawString($txt.line1, $titleFont, $bInk, [single]$pad, [single]215)
$x = [double]$pad
foreach ($t in @($txt.seg1, $txt.seg2, $txt.seg3)) {
  $br = $bInk
  if ($t -eq $txt.seg2) { $br = $bIkb }
  $g.DrawString($t, $titleFont, $br, [single]$x, [single]303)
  $x = $x + (TextWidth $t $titleFont) - 10
}

# bottom hairline + coordinate signature
$g.FillRectangle($bRule, [single]$pad, [single]536, [single]($right - $pad), [single]2)
$g.DrawString($txt.coord, $monoFont, $bGray, [single]$pad, [single]556)
$ww = TextWidth $txt.work $monoFont
$g.DrawString($txt.work, $monoFont, $bGray, [single]($right - $ww), [single]556)

$bmp.Save($outPath, [System.Drawing.Imaging.ImageFormat]::Png)
$g.Dispose(); $bmp.Dispose()
Write-Output ("ok " + $outPath + " " + (Get-Item $outPath).Length + " bytes")
