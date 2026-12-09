param([Parameter(Mandatory=$true)][string]$Origen)
$ErrorActionPreference = 'Stop'
$dest = Join-Path $PSScriptRoot 'wwwroot\fonts'
New-Item -ItemType Directory -Force -Path $dest | Out-Null
$temp = $null
try {
    if (Test-Path -LiteralPath $Origen -PathType Leaf) {
        $temp = Join-Path ([System.IO.Path]::GetTempPath()) ([guid]::NewGuid().ToString())
        Expand-Archive -LiteralPath $Origen -DestinationPath $temp
        $folder = Get-ChildItem -LiteralPath $temp -Recurse -Directory | Where-Object { $_.Name -eq 'fonts' -and $_.Parent.Name -eq 'public' } | Select-Object -First 1
        if (-not $folder) { throw 'No se encontró public/fonts en el ZIP original.' }
        $source = $folder.FullName
    } else {
        $source = Join-Path $Origen 'public\fonts'
        if (-not (Test-Path -LiteralPath $source)) { $source = $Origen }
    }
    $files = @(Get-ChildItem -LiteralPath $source -File -Filter 'VisbyCF-*.woff2')
    if ($files.Count -eq 0) { throw 'No se encontraron las fuentes originales Visby CF.' }
    $files | Copy-Item -Destination $dest -Force
    Write-Host "Fuentes importadas: $($files.Count). Utiliza únicamente archivos para los que tengas licencia de uso web."
} finally { if ($temp -and (Test-Path -LiteralPath $temp)) { Remove-Item -LiteralPath $temp -Recurse -Force } }
