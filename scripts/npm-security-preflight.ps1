# Security preflight before npm install/ci (Mini Shai-Hulud / supply-chain hygiene)
# See: https://www.akamai.com/blog/security-research/mini-shai-hulud-worm-returns-goes-public
param(
    [switch]$SkipAudit
)

$ErrorActionPreference = "Stop"
$root = Split-Path -Parent $PSScriptRoot

Set-Location $root

Write-Host "=== npm security preflight ===" -ForegroundColor Cyan

# 1) Known worm payload filenames (Mini Shai-Hulud family)
$badFiles = @("router_init.js")
if (Test-Path "node_modules") {
    foreach ($name in $badFiles) {
        $hits = Get-ChildItem -Path "node_modules" -Recurse -Filter $name -ErrorAction SilentlyContinue
        if ($hits) {
            Write-Host "BLOCKED: Found suspicious file '$name' under node_modules:" -ForegroundColor Red
            $hits | ForEach-Object { Write-Host "  $($_.FullName)" }
            Write-Host "Delete node_modules and re-run after verifying package-lock.json." -ForegroundColor Red
            exit 1
        }
    }
}

# 2) Suspicious persistence paths sometimes dropped by supply-chain worms
$suspiciousPaths = @(
    ".claude\settings.json",
    ".vscode\tasks.json"
)
foreach ($rel in $suspiciousPaths) {
    if (Test-Path $rel) {
        $content = Get-Content $rel -Raw -ErrorAction SilentlyContinue
        if ($content -match "router_init|Shai-Hulud|TeamPCP|eval\s*\(") {
            Write-Host "BLOCKED: Suspicious content in $rel" -ForegroundColor Red
            exit 1
        }
    }
}

# 3) Lockfile must exist for reproducible, reviewable installs
if (-not (Test-Path "package-lock.json")) {
    Write-Host "BLOCKED: package-lock.json is missing. Use 'npm ci' only after a reviewed lockfile exists." -ForegroundColor Red
    exit 1
}

# 4) High-risk dependency namespaces reported in Mini Shai-Hulud waves (May 2026)
# Only flag if they appear as direct dependencies in package.json
$riskyDirect = @(
    "@tanstack/react-query",
    "@opensearch-project/opensearch",
    "@mistralai/mistralai"
)
if (Test-Path "package.json") {
    $pkg = Get-Content "package.json" -Raw | ConvertFrom-Json
    $allDeps = @()
    if ($pkg.dependencies) { $allDeps += $pkg.dependencies.PSObject.Properties.Name }
    if ($pkg.devDependencies) { $allDeps += $pkg.devDependencies.PSObject.Properties.Name }
    foreach ($name in $riskyDirect) {
        if ($allDeps -contains $name) {
            Write-Host "WARNING: Direct dependency '$name' was in recent worm campaigns. Verify version and provenance." -ForegroundColor Yellow
        }
    }
}

# 5) npm audit — block only on high/critical (moderate Next/postcss advisories are logged)
if (-not $SkipAudit) {
    Write-Host "Running npm audit (high and critical block; moderate is advisory)..." -ForegroundColor Cyan
    npm audit --audit-level=high
    if ($LASTEXITCODE -ne 0) {
        Write-Host "BLOCKED: high or critical npm audit findings." -ForegroundColor Red
        Write-Host "Review output, delete node_modules if compromised, reinstall with npm ci." -ForegroundColor Red
        exit $LASTEXITCODE
    }
    # Advisory only — do not let a non-zero exit code fail callers (e.g. open-preview.ps1)
    npm audit --audit-level=moderate 2>$null | Out-Null
    if ($LASTEXITCODE -ne 0) {
        Write-Host "Note: moderate advisories present (often transitive via Next.js). Review when convenient." -ForegroundColor Yellow
    }
}

Write-Host "Preflight passed." -ForegroundColor Green
exit 0
