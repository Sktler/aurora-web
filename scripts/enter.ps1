# Dot-source this script in a new shell. PATH changes apply to that session only.
$nodeVersion = (Get-Content -LiteralPath (Join-Path $PSScriptRoot '..\.node-version') -Raw).Trim()
$localNode = Join-Path $env:LOCALAPPDATA "Programs\AuroraDevTools\node-v$nodeVersion-win-x64"
$rustBin = if ($env:CARGO_HOME) { Join-Path $env:CARGO_HOME 'bin' } else { Join-Path $env:USERPROFILE '.cargo\bin' }
foreach ($dir in @($localNode, $rustBin)) {
    if ((Test-Path -LiteralPath $dir) -and !($env:Path.StartsWith("$dir;"))) {
        $rest = ($env:Path -split ';' | Where-Object { $_ -and $_ -ne $dir }) -join ';'
        $env:Path = "$dir;$rest"
    }
}
if ($env:ANDROID_HOME -and !$env:NDK_HOME) {
    $androidNdk = Join-Path $env:ANDROID_HOME 'ndk\29.0.14206865'
    if (Test-Path -LiteralPath $androidNdk) { $env:NDK_HOME = $androidNdk }
}
