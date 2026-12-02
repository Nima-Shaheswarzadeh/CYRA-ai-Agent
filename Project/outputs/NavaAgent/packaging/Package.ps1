param(
    [Parameter(Mandatory)] [string] $OutputDirectory,
    [Parameter(Mandatory)] [string] $SigningThumbprint,
    [string] $SdkBin = (Join-Path ([Environment]::GetFolderPath("ProgramFilesX86")) "Windows Kits\10\bin\10.0.26100.0\x64")
)
$ErrorActionPreference = 'Stop'
$root = Split-Path $PSScriptRoot
$output = (New-Item -ItemType Directory -Force $OutputDirectory).FullName
$stagingRoot = (New-Item -ItemType Directory (Join-Path ([IO.Path]::GetTempPath()) ('cyra-package-' + [guid]::NewGuid().ToString('N')))).FullName
$payload = Join-Path $stagingRoot 'payload'
$stage = Join-Path $stagingRoot 'msix'
[xml] $project = Get-Content -Raw (Join-Path $root 'src\NavaAgent.csproj')
$version = $project.Project.PropertyGroup.Version
$cert = Get-Item "Cert:\CurrentUser\My\$SigningThumbprint"
$msi = Join-Path $output "CYRA-$version-x64.msi"
$msix = Join-Path $output "CYRA-$version-x64.msix"

try {
    & (Join-Path $root 'Build.ps1') -OutputDirectory $payload
    Copy-Item (Join-Path $root 'extension') (Join-Path $payload 'extension') -Recurse
    & wix build -arch x64 -pdbtype none -d "Version=$version" -d "Payload=$payload" (Join-Path $PSScriptRoot 'CYRA.wxs') -o $msi
    if ($LASTEXITCODE) { throw "WiX failed with exit code $LASTEXITCODE." }

    New-Item -ItemType Directory $stage | Out-Null
    Copy-Item (Join-Path $payload '*') $stage -Recurse
    [xml] $manifest = Get-Content -Raw (Join-Path $PSScriptRoot 'AppxManifest.xml')
    $manifest.Package.Identity.Version = "$version.0"
    $manifest.Package.Identity.Publisher = $cert.Subject
    $manifest.Save((Join-Path $stage 'AppxManifest.xml'))
    $logos = New-Item -ItemType Directory (Join-Path $stage 'PackageAssets')
    Add-Type -AssemblyName System.Drawing
    $original = [System.Drawing.Image]::FromFile((Join-Path $payload 'Assets\cyra-256.png'))
    try {
        foreach ($logo in @{ StoreLogo = 50; Square150x150Logo = 150; Square44x44Logo = 44 }.GetEnumerator()) {
            $bitmap = [System.Drawing.Bitmap]::new($original, [int]$logo.Value, [int]$logo.Value)
            try { $bitmap.Save((Join-Path $logos.FullName ($logo.Key + '.png')), [System.Drawing.Imaging.ImageFormat]::Png) }
            finally { $bitmap.Dispose() }
        }
    } finally { $original.Dispose() }
    & (Join-Path $SdkBin 'makeappx.exe') pack /o /h SHA256 /d $stage /p $msix
    if ($LASTEXITCODE) { throw "MakeAppx failed with exit code $LASTEXITCODE." }
    & (Join-Path $SdkBin 'signtool.exe') sign /fd SHA256 /sha1 $cert.Thumbprint $msix
    if ($LASTEXITCODE) { throw "SignTool failed with exit code $LASTEXITCODE." }
    Export-Certificate -Cert $cert -FilePath (Join-Path $output 'CYRA-Publisher.cer') -Force | Out-Null
} finally {
    $resolvedStage = (Resolve-Path -LiteralPath $stagingRoot).Path
    if ($resolvedStage -eq $stagingRoot) { Remove-Item -LiteralPath $resolvedStage -Recurse -Force }
}
