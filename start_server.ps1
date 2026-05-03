<#
Start Server PowerShell helper
Usage: Right-click -> Run with PowerShell, or run from PowerShell:
  .\start_server.ps1
#>
$scriptDir = Split-Path -Path $MyInvocation.MyCommand.Definition -Parent
Push-Location $scriptDir
Start-Process -FilePath pwsh -ArgumentList '-NoExit','-Command','npm run start' -WorkingDirectory $scriptDir
Pop-Location