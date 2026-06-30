# Script to download and install local .NET 8.0 SDK

$installDir = Join-Path $PSScriptRoot ".dotnet"
$scriptPath = Join-Path $PSScriptRoot "dotnet-install.ps1"

Write-Host "Downloading dotnet-install.ps1..." -ForegroundColor Cyan
Invoke-WebRequest -Uri "https://dot.net/v1/dotnet-install.ps1" -OutFile $scriptPath

Write-Host "Installing .NET 8.0 SDK locally to: $installDir" -ForegroundColor Cyan
& powershell -ExecutionPolicy Bypass -File $scriptPath -Channel "8.0" -InstallDir $installDir -Quality "ga"

if (Test-Path (Join-Path $installDir "dotnet.exe")) {
    Write-Host "`n.NET SDK installed successfully!" -ForegroundColor Green
    & (Join-Path $installDir "dotnet.exe") --version
    Remove-Item $scriptPath -Force -ErrorAction SilentlyContinue
} else {
    Write-Error "Failed to install .NET SDK."
}
