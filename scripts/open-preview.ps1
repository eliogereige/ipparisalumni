# Build (if needed), serve static export, open default browser
param(
    [int]$Port = 4173,
    [switch]$SkipSecurity,
    [switch]$SkipBuild,
    [switch]$Dev
)

$ErrorActionPreference = "Stop"
$root = Split-Path -Parent $PSScriptRoot
Set-Location $root

if (-not $SkipSecurity) {
    & "$PSScriptRoot\npm-security-preflight.ps1"
    if ($LASTEXITCODE -ne 0) {
        Write-Host "Security preflight failed (exit $LASTEXITCODE)." -ForegroundColor Red
        exit $LASTEXITCODE
    }
}

# Install only via lockfile (safer than npm install)
if (-not (Test-Path "node_modules")) {
    Write-Host "Installing dependencies with npm ci (lockfile only)..." -ForegroundColor Cyan
    npm ci
    if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
    & "$PSScriptRoot\npm-security-preflight.ps1"
    if ($LASTEXITCODE -ne 0) {
        Write-Host "Security preflight failed after install (exit $LASTEXITCODE)." -ForegroundColor Red
        exit $LASTEXITCODE
    }
}

if ($Dev) {
    $url = "http://localhost:3000"
    Write-Host "Starting dev server at $url ..." -ForegroundColor Cyan
    Start-Process $url
    npm run dev
    exit $LASTEXITCODE
}

$outIndex = Join-Path $root "out\index.html"
$needsBuild = -not $SkipBuild
if (-not $needsBuild -and (Test-Path $outIndex)) {
    $outTime = (Get-Item $outIndex).LastWriteTime
    $sources = Get-ChildItem -Path @("app", "components", "lib", "public") -Recurse -File -ErrorAction SilentlyContinue |
        Where-Object { $_.Extension -match '\.(tsx?|css|json|jpg|png|svg)$' }
    foreach ($f in $sources) {
        if ($f.LastWriteTime -gt $outTime) {
            $needsBuild = $true
            break
        }
    }
}

if ($needsBuild) {
    Write-Host "Building static site (npm run build)..." -ForegroundColor Cyan
    npm run build
    if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
}

if (-not (Test-Path $outIndex)) {
    Write-Host "Build output missing: out\index.html" -ForegroundColor Red
    exit 1
}

$url = "http://localhost:$Port"
Write-Host "Serving ./out at $url (Ctrl+C to stop)..." -ForegroundColor Cyan

Start-Process $url
# Pinned serve version via npx (not added to package.json)
npx --yes serve@14.2.4 out -l $Port
