param(
    [string]$ProjectRoot,
    [switch]$NodeOnly
)

$ErrorActionPreference = 'Stop'
[Console]::OutputEncoding = [Text.UTF8Encoding]::new($false)

function Test-PortableNode {
    $ErrorActionPreference = 'Continue'
    & $node --check $entry *>$null
    if ($LASTEXITCODE -ne 0) { return $false }
    & $node $npm --version *>$null
    return ($LASTEXITCODE -eq 0)
}

function Set-NormalExecutableIntegrity([string]$Executable) {
    # Restore only the application's executable, as the launcher builder does.
    # ZIP extraction can make executables inherit Low from the destination.
    $details = & "$env:SystemRoot\System32\icacls.exe" $Executable /setintegritylevel M 2>&1
    if ($LASTEXITCODE -ne 0) { throw ($details -join [Environment]::NewLine) }
}

if (-not $ProjectRoot) {
    $ProjectRoot = if (Test-Path -LiteralPath (Join-Path $PSScriptRoot 'agent-core\app.js')) {
        $PSScriptRoot
    } else {
        Split-Path -Parent $PSScriptRoot
    }
}
$ProjectRoot = (Resolve-Path -LiteralPath $ProjectRoot).Path
$entry = Join-Path $ProjectRoot 'agent-core\app.js'
$bundle = Join-Path $ProjectRoot 'runtime\nodejs'
$node = Join-Path $bundle 'node.exe'
$npm = Join-Path $bundle 'node_modules\npm\bin\npm-cli.js'
if (-not (Test-Path -LiteralPath $entry -PathType Leaf) -or
    -not (Test-Path -LiteralPath $node -PathType Leaf)) {
    throw 'Specify the installation folder containing agent-core and runtime\nodejs.'
}

if (-not (Test-PortableNode)) {
    Set-NormalExecutableIntegrity $node
    if (-not (Test-PortableNode)) {
        throw 'Portable Node still cannot load app.js or start npm.'
    }
}

if (-not $NodeOnly) {
    # Keep the script readable by Windows PowerShell 5.1 without a UTF-8 BOM.
    $launcherName = (-join ([char]0x90bb, [char]0x820d)) + '.EXE.exe'
    foreach ($relative in @($launcherName, 'runtime\python\python.exe')) {
        $executable = Join-Path $ProjectRoot $relative
        if (Test-Path -LiteralPath $executable -PathType Leaf) {
            Set-NormalExecutableIntegrity $executable
        }
    }
}
Write-Output $bundle
