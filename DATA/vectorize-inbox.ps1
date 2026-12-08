<#
.SYNOPSIS
    Vectorise / indexe les nouvelles notes de DATA/inbox/ vers DATA/graphify-out/.

.DESCRIPTION
    A lancer en LOCAL (Windows PowerShell 5.1 ou PowerShell 7+) apres un `git pull`.
    - Detecte les fichiers de DATA/inbox/ nouveaux ou modifies (empreinte SHA-256,
      manifeste : DATA/graphify-out/.vectorize-manifest.json).
    - Execute la commande d'indexation configurable ci-dessous sur ces fichiers.
    - Ne marque un fichier comme traite que si la commande reussit.
    - Verifie en fin de run que DATA/graphify-out/graph.json existe.

    ATTENTION : la commande par defaut (`graphify`) est une HYPOTHESE sur votre outil
    local. Ajustez -Command / -ArgumentTemplate a la CLI reellement installee
    (tableau d'arguments ; jetons : {file} = fichier a traiter, {out} = dossier graphify-out).
    Utilisez -DryRun pour voir ce qui serait execute sans rien lancer.

.EXAMPLE
    ./DATA/vectorize-inbox.ps1 -DryRun
    ./DATA/vectorize-inbox.ps1
    ./DATA/vectorize-inbox.ps1 -Command graphify -ArgumentTemplate add,'{file}','--out','{out}' -Force
#>
[CmdletBinding()]
param(
    [string]$Command = 'graphify',
    [string[]]$ArgumentTemplate = @('update', '{file}', '--out', '{out}'),
    [string[]]$Extensions = @('.md', '.txt', '.pdf', '.docx', '.json', '.csv'),
    [switch]$DryRun,
    [switch]$Force
)

$ErrorActionPreference = 'Stop'

$dataRoot = $PSScriptRoot
$inbox    = Join-Path $dataRoot 'inbox'
$outDir   = Join-Path $dataRoot 'graphify-out'
$manifest = Join-Path $outDir '.vectorize-manifest.json'
$graph    = Join-Path $outDir 'graph.json'

foreach ($dir in @($inbox, $outDir)) {
    if (-not (Test-Path $dir)) { New-Item -ItemType Directory -Path $dir | Out-Null }
}

if (-not $DryRun -and -not (Get-Command $Command -ErrorAction SilentlyContinue)) {
    throw "Commande '$Command' introuvable dans le PATH. Installez l'outil ou passez -Command / -ArgumentTemplate."
}

# Manifeste : { "<chemin relatif>": "<sha256>" }
$done = @{}
if ((Test-Path $manifest) -and -not $Force) {
    $raw = Get-Content $manifest -Raw
    if ($raw) {
        (ConvertFrom-Json $raw).PSObject.Properties | ForEach-Object { $done[$_.Name] = $_.Value }
    }
}

$files = Get-ChildItem -Path $inbox -File -Recurse |
    Where-Object { $Extensions -contains $_.Extension.ToLower() -and $_.Name -ne '.gitkeep' }

$pending = @()
foreach ($f in $files) {
    $rel  = $f.FullName.Substring($inbox.Length).TrimStart('\', '/')
    $hash = (Get-FileHash -Path $f.FullName -Algorithm SHA256).Hash
    if ($Force -or -not $done.ContainsKey($rel) -or $done[$rel] -ne $hash) {
        $pending += [pscustomobject]@{ Rel = $rel; Path = $f.FullName; Hash = $hash }
    }
}

if ($pending.Count -eq 0) {
    Write-Host 'Rien de nouveau dans DATA/inbox/.' -ForegroundColor Green
}

$failed = 0
foreach ($item in $pending) {
    $cmdArgs = $ArgumentTemplate | ForEach-Object { $_.Replace('{file}', $item.Path).Replace('{out}', $outDir) }
    Write-Host "-> $($item.Rel)" -ForegroundColor Cyan
    if ($DryRun) { Write-Host "   [dry-run] $Command $($cmdArgs -join ' ')"; continue }

    & $Command @cmdArgs
    if ($LASTEXITCODE -eq 0) {
        $done[$item.Rel] = $item.Hash
    } else {
        $failed++
        Write-Warning "Echec (code $LASTEXITCODE) : $($item.Rel)"
    }
}

if (-not $DryRun) {
    $done | ConvertTo-Json | Set-Content -Path $manifest -Encoding UTF8
    if (Test-Path $graph) {
        Write-Host "OK : $graph present." -ForegroundColor Green
    } else {
        Write-Warning "$graph est toujours absent : verifiez la commande d'indexation."
    }
}

if ($failed -gt 0) { exit 1 }
