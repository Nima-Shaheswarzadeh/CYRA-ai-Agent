param([string] $OutputDirectory = (Join-Path $PSScriptRoot 'app'))

$ErrorActionPreference = 'Stop'
dotnet publish (Join-Path $PSScriptRoot 'src\NavaAgent.csproj') -c Release --self-contained true -o $OutputDirectory -v minimal
if ($LASTEXITCODE -ne 0) { throw 'Build failed' }

Copy-Item (Join-Path $PSScriptRoot 'src\bin\Release\net8.0-windows10.0.19041.0\win-x64\CYRA.pri') (Join-Path $OutputDirectory 'CYRA.pri') -Force
Copy-Item (Join-Path $PSScriptRoot 'src\bin\Release\net8.0-windows10.0.19041.0\win-x64\App.xbf') (Join-Path $OutputDirectory 'App.xbf') -Force
