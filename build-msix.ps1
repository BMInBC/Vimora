<#
.SYNOPSIS
    Build a Microsoft Store-ready MSIX for Vimora.

.DESCRIPTION
    4-step pipeline:
      1. Build the Tauri app (optional, skip with -SkipBuild)
      2. Stage the MSIX package layout (binaries + assets + manifest)
      3. Stamp AppxManifest.xml with Store Identity
      4. Pack into .msix via MSIXHeroCLI.exe (if on PATH) or Windows SDK makeappx.exe

.PARAMETER SkipBuild
    Skip the `npm run build:export` + `cargo tauri build` step and use
    an already-compiled Vimora.exe from src-tauri\target\release\.

.PARAMETER IdentityName
    Microsoft Store Package Identity Name.
    Defaults to env:MSIX_IDENTITY_NAME or prompts if neither is set.

.PARAMETER Publisher
    Microsoft Store Publisher string (CN=...).
    Defaults to env:MSIX_PUBLISHER or prompts if neither is set.

.PARAMETER OutDir
    Directory to write the final .msix to. Defaults to public\downloads\.

.EXAMPLE
    .\build-msix.ps1
    .\build-msix.ps1 -SkipBuild
    .\build-msix.ps1 -IdentityName "MyName.Vimora" -Publisher "CN=XXXXXXXX"
#>

[CmdletBinding()]
param(
    [switch]$SkipBuild,
    [string]$IdentityName = $env:MSIX_IDENTITY_NAME,
    [string]$Publisher    = $env:MSIX_PUBLISHER,
    [string]$OutDir       = "public\downloads"
)

Set-StrictMode -Version Latest
$ErrorActionPreference = "Stop"

# ── Helpers ──────────────────────────────────────────────────────────────────
function Write-Step([string]$msg) { Write-Host "`n▶  $msg" -ForegroundColor Cyan }
function Write-Ok([string]$msg)   { Write-Host "   ✅ $msg" -ForegroundColor Green }
function Write-Warn([string]$msg) { Write-Host "   ⚠  $msg" -ForegroundColor Yellow }

# ── Repo root (script's own directory) ────────────────────────────────────────
$repoRoot = $PSScriptRoot
Push-Location $repoRoot

try {

# ── Read version from tauri.conf.json ─────────────────────────────────────────
Write-Step "Reading version from src-tauri\tauri.conf.json"
$tauriConf   = Get-Content "src-tauri\tauri.conf.json" -Raw | ConvertFrom-Json
$version     = $tauriConf.version          # e.g. "1.0.0"
$versionMsix = "$version.0"                # 4-part MSIX version: "1.0.0.0"
Write-Ok "Version: $version  →  MSIX: $versionMsix"

# ── Resolve Store Identity ─────────────────────────────────────────────────────
if (-not $IdentityName) {
    $IdentityName = Read-Host "Enter your Store Package Identity Name (e.g. MyPublisher.Vimora)"
}
if (-not $Publisher) {
    $Publisher = Read-Host "Enter your Store Publisher string (e.g. CN=XXXXXXXX-XXXX-XXXX-XXXX-XXXXXXXXXXXX)"
}
Write-Ok "Identity : $IdentityName"
Write-Ok "Publisher: $Publisher"

# ── Step 1: Build Tauri app ────────────────────────────────────────────────────
if (-not $SkipBuild) {
    Write-Step "Step 1 — Building Vimora (npm run build:export + cargo tauri build)"
    npm run build:export
    if ($LASTEXITCODE -ne 0) { throw "npm build:export failed" }

    & npx tauri build --target x86_64-pc-windows-msvc
    if ($LASTEXITCODE -ne 0) { throw "tauri build failed" }
    Write-Ok "Tauri build complete"
} else {
    Write-Warn "Step 1 skipped (-SkipBuild). Using existing Vimora.exe."
}

# ── Locate the compiled executable ─────────────────────────────────────────────
Write-Step "Locating compiled Vimora executable"

$exePath = $null

# Tauri names the binary after the Cargo [package] name ("vimora-desktop"),
# but tauri.conf.json productName ("Vimora") is used for the bundled .exe.
# We search for both — whichever exists wins.
$exeNames = @("Vimora.exe", "vimora.exe", "vimora-desktop.exe", "Vimora-desktop.exe")

$releaseDirs = @(
    "src-tauri\target\release",
    "src-tauri\target\x86_64-pc-windows-msvc\release"
)

# 1. Check known fixed paths (fastest)
foreach ($dir in $releaseDirs) {
    foreach ($name in $exeNames) {
        $full = Join-Path $repoRoot "$dir\$name"
        if (Test-Path $full) {
            $exePath = (Resolve-Path $full).Path
            Write-Ok "Found at known path: $exePath"
            break
        }
    }
    if ($exePath) { break }
}

# 2. Broad recursive fallback — covers any target triple Tauri chose
if (-not $exePath) {
    Write-Warn "Not found in known paths — scanning src-tauri\target recursively..."
    $targetRoot = Join-Path $repoRoot "src-tauri\target"
    if (Test-Path $targetRoot) {
        foreach ($name in $exeNames) {
            $found = Get-ChildItem -Path $targetRoot -Filter $name -Recurse -ErrorAction SilentlyContinue |
                     Where-Object { $_.FullName -notmatch '\\deps\\|\\incremental\\|\\build\\|\.cargo' } |
                     Sort-Object LastWriteTime -Descending |
                     Select-Object -First 1
            if ($found) { $exePath = $found.FullName; Write-Ok "Found via scan: $exePath"; break }
        }
    }
}

if (-not $exePath) {
    Write-Warn "=== Dump of src-tauri\target (depth 3) for diagnosis ==="
    Get-ChildItem (Join-Path $repoRoot "src-tauri\target") -Depth 3 -ErrorAction SilentlyContinue |
        Select-Object FullName | ForEach-Object { Write-Warn "  $($_.FullName)" }
    throw "No Vimora executable found. Run without -SkipBuild, or run ``tauri build`` first."
}

# Always expose it as "Vimora.exe" for the MSIX staging step below
$resolvedExeName = Split-Path $exePath -Leaf
if ($resolvedExeName -ne "Vimora.exe") {
    Write-Warn "Binary is named '$resolvedExeName' — will be copied as 'Vimora.exe' in the MSIX package"
}
Write-Ok "Found: $exePath"

$releaseDir = Split-Path $exePath -Parent

# ── Step 2: Stage MSIX package layout ─────────────────────────────────────────
Write-Step "Step 2 — Staging MSIX package layout"
$stageDir = Join-Path $env:TEMP "vimora_msix_stage"
if (Test-Path $stageDir) { Remove-Item $stageDir -Recurse -Force }
New-Item -ItemType Directory -Path $stageDir -Force | Out-Null

# Copy everything Tauri placed next to the .exe (WebView2 bootstrapper, etc.)
Copy-Item "$releaseDir\*" $stageDir -Recurse -Force -ErrorAction SilentlyContinue

# Always ensure the main exe is present and named exactly "Vimora.exe"
# (the binary may be called vimora-desktop.exe depending on Cargo package name)
$stagedExe = Join-Path $stageDir "Vimora.exe"
if (-not (Test-Path $stagedExe)) {
    Copy-Item $exePath $stagedExe -Force
    Write-Ok "Copied $(Split-Path $exePath -Leaf) → Vimora.exe"
}
Write-Ok "Binaries staged to: $stageDir"

# ── Step 3: Stamp AppxManifest.xml ────────────────────────────────────────────
Write-Step "Step 3 — Stamping AppxManifest.xml with Store Identity"
$manifestSrc = "src-tauri\msix\AppxManifest.xml"
if (-not (Test-Path $manifestSrc)) { throw "AppxManifest.xml not found at $manifestSrc" }

$manifest = Get-Content $manifestSrc -Raw
$manifest = $manifest -replace "IDENTITY_NAME_PLACEHOLDER", $IdentityName
$manifest = $manifest -replace "CN=PUBLISHER_PLACEHOLDER",  $Publisher
$manifest = $manifest -replace "PUBLISHER_PLACEHOLDER",     $Publisher   # fallback if no CN= prefix
$manifest = $manifest -replace "VERSION_PLACEHOLDER",       $versionMsix

Set-Content (Join-Path $stageDir "AppxManifest.xml") $manifest -Encoding UTF8
Write-Ok "Manifest written"

# Copy icon Assets\
$assetsOut = Join-Path $stageDir "Assets"
New-Item -ItemType Directory -Path $assetsOut -Force | Out-Null

$iconFiles = @(
    "StoreLogo.png",
    "Square44x44Logo.png",
    "Square71x71Logo.png",
    "Square89x89Logo.png",
    "Square107x107Logo.png",
    "Square142x142Logo.png",
    "Square150x150Logo.png",
    "Square284x284Logo.png",
    "Square310x310Logo.png"
)
foreach ($f in $iconFiles) {
    $src = "src-tauri\icons\$f"
    if (Test-Path $src) {
        Copy-Item $src (Join-Path $assetsOut $f) -Force
        Write-Ok "  icon: $f"
    } else {
        Write-Warn "  missing icon (skipped): $f"
    }
}

# Wide310x150Logo — use dedicated file or fall back to Square310x310Logo
if (Test-Path "src-tauri\icons\Wide310x150Logo.png") {
    Copy-Item "src-tauri\icons\Wide310x150Logo.png" (Join-Path $assetsOut "Wide310x150Logo.png") -Force
} else {
    Copy-Item "src-tauri\icons\Square310x310Logo.png" (Join-Path $assetsOut "Wide310x150Logo.png") -Force
    Write-Warn "Wide310x150Logo.png not found — using Square310x310Logo as fallback"
}

# SplashScreen
if (Test-Path "src-tauri\icons\SplashScreen.png") {
    Copy-Item "src-tauri\icons\SplashScreen.png" (Join-Path $assetsOut "SplashScreen.png") -Force
} else {
    Copy-Item "src-tauri\icons\128x128@2x.png" (Join-Path $assetsOut "SplashScreen.png") -Force
    Write-Warn "SplashScreen.png not found — using 128x128@2x.png as fallback"
}

Write-Ok "Assets staged"

# ── Step 4: Pack into .msix ───────────────────────────────────────────────────
Write-Step "Step 4 — Packing MSIX"

New-Item -ItemType Directory -Path $OutDir -Force | Out-Null
$outMsix = Join-Path $OutDir "Vimora_${version}_x64.msix"

# Prefer MSIXHeroCLI.exe if available; fall back to Windows SDK makeappx.exe
$msixHero = Get-Command "MSIXHeroCLI.exe" -ErrorAction SilentlyContinue

if ($msixHero) {
    Write-Ok "Using MSIXHeroCLI.exe: $($msixHero.Source)"
    & MSIXHeroCLI.exe pack -d $stageDir -p $outMsix
    if ($LASTEXITCODE -ne 0) { throw "MSIXHeroCLI pack failed" }
} else {
    Write-Warn "MSIXHeroCLI.exe not on PATH — falling back to Windows SDK makeappx.exe"

    # Search all installed SDK versions, prefer highest
    $sdkBin = "C:\Program Files (x86)\Windows Kits\10\bin"
    $makeappx = Get-ChildItem $sdkBin -ErrorAction SilentlyContinue |
                Where-Object { $_.Name -match '^\d' } |
                Sort-Object Name -Descending |
                ForEach-Object { Join-Path $_.FullName "x64\makeappx.exe" } |
                Where-Object { Test-Path $_ } |
                Select-Object -First 1

    if (-not $makeappx) {
        throw "makeappx.exe not found. Install the Windows 10 SDK or add MSIXHeroCLI.exe to PATH."
    }

    Write-Ok "Using makeappx.exe: $makeappx"
    & $makeappx pack /d $stageDir /p $outMsix /nv /o
    if ($LASTEXITCODE -ne 0) { throw "makeappx pack failed" }
}

$sizeMb = [math]::Round((Get-Item $outMsix).Length / 1MB, 2)
Write-Ok "MSIX built: $outMsix ($sizeMb MB)"

# ── Cleanup ───────────────────────────────────────────────────────────────────
Remove-Item $stageDir -Recurse -Force -ErrorAction SilentlyContinue

Write-Host "`n🎉  Done! Upload this file to the Microsoft Store Partner Center:" -ForegroundColor Green
Write-Host "    $(Resolve-Path $outMsix)" -ForegroundColor White

} finally {
    Pop-Location
}
