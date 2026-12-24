param([string]$Output = (Join-Path $PSScriptRoot '..\..\output'), [switch]$CompileOnly)
$ErrorActionPreference='Stop'
$version='1.0.0'
$name="GemmaManager-Universal-$version-win-x64"
$Output = [IO.Path]::GetFullPath($Output)
$dest=Join-Path $Output $name
if (Test-Path -LiteralPath $dest) { throw "Directory exists. Use a fresh -Output folder: $dest" }
New-Item -ItemType Directory -Path "$dest\src" -Force | Out-Null
$csc="$env:SystemRoot\Microsoft.NET\Framework64\v4.0.30319\csc.exe"
foreach($app in 'GemmaWatch','EmergencyStop','GemmaManager'){
    $files = @("$PSScriptRoot\src\Safety.cs")
    if($app -eq 'GemmaManager'){ $files += @("$PSScriptRoot\src\Manager.cs","$PSScriptRoot\src\OwnedServer.cs","$PSScriptRoot\src\ImageControl.cs") }
    else { $files += "$PSScriptRoot\src\$app.cs" }
    & $csc /nologo /target:winexe /platform:x64 /optimize+ /codepage:65001 /r:System.Windows.Forms.dll /r:System.Drawing.dll /r:System.Web.Extensions.dll /r:System.Management.dll "/out:$dest\$app.exe" @files
    if ($LASTEXITCODE) {throw "Build failed: $app"}
}
# Always use an allowlist. Never recursively pack a live installation, secrets, games or weights.
$files = @('src\launch.py','configure.py','setup.example.json')
if(!$CompileOnly){
    $files += @('README.md','AGENT.txt','src\Safety.cs','src\Manager.cs','src\GemmaWatch.cs','src\OwnedServer.cs','src\EmergencyStop.cs','src\ImageControl.cs','build.ps1')
}
foreach($f in $files){Copy-Item -LiteralPath (Join-Path $PSScriptRoot $f) -Destination (Join-Path $dest $f)}
if(!$CompileOnly){
    $manifest = Get-ChildItem -LiteralPath $dest -File -Recurse | Sort-Object FullName | ForEach-Object {
        "$((Get-FileHash -LiteralPath $_.FullName -Algorithm SHA256).Hash)  $($_.FullName.Substring($dest.Length+1))"
    }
    Set-Content -LiteralPath "$dest\SHA256SUMS.txt" -Value $manifest -Encoding ascii
    $archive="$dest.zip"
    if(Test-Path -LiteralPath $archive){throw "Archive exists: $archive"}
    Compress-Archive -LiteralPath $dest -DestinationPath $archive
    "$((Get-FileHash -LiteralPath $archive -Algorithm SHA256).Hash)  $name.zip" | Set-Content -LiteralPath "$archive.sha256" -Encoding ascii
}
Write-Output $dest
