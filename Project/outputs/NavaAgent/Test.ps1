$ErrorActionPreference = 'Stop'
$cyraPreviousData = $env:NAVA_AGENT_DATA
try {
    $env:NAVA_AGENT_DATA = Join-Path $PSScriptRoot '..\..\work\nava-test-data'
    dotnet run --project (Join-Path $PSScriptRoot 'tests\NavaAgent.Tests.csproj') -c Release
    if ($LASTEXITCODE -ne 0) { throw 'Core tests failed' }
    node --test (Join-Path $PSScriptRoot 'tests\content.test.cjs')
    if ($LASTEXITCODE -ne 0) { throw 'Extension tests failed' }
} finally {
    if ($null -eq $cyraPreviousData) { Remove-Item Env:\NAVA_AGENT_DATA -ErrorAction SilentlyContinue }
    else { $env:NAVA_AGENT_DATA = $cyraPreviousData }
}
