$ErrorActionPreference = 'Stop'
$local = $PSScriptRoot
$root = Split-Path -Parent $PSScriptRoot

$outHtml = Join-Path $root 'Backframe.html'
$outExe = Join-Path $root 'Backframe.exe'

# ---------- 1) 组装单文件 HTML（node 做字符串拼接，PS5.1 在大字符串替换上会返回空） ----------
& node "$local\build-inline.mjs"
if ($LASTEXITCODE -ne 0) { throw "inline step failed with code $LASTEXITCODE" }
if (-not (Test-Path $outHtml)) { throw 'html not produced' }

# ---------- 2) 编译内嵌该页面的单文件 exe ----------
$csc = 'C:\Windows\Microsoft.NET\Framework64\v4.0.30319\csc.exe'
if (-not (Test-Path $csc)) { $csc = 'C:\Windows\Microsoft.NET\Framework\v4.0.30319\csc.exe' }
if (-not (Test-Path $csc)) { throw 'csc.exe not found' }

$icon = Join-Path $root 'Backframe.ico'
$argsList = @(
  '/nologo', '/target:winexe', '/optimize+',
  "/out:$outExe",
  "/resource:$outHtml,backframe.html",
  '/reference:System.Windows.Forms.dll',
  '/reference:System.Management.dll',
  "$local\Program.cs"
)
if (Test-Path $icon) { $argsList = @('/nologo', '/target:winexe', '/optimize+', "/out:$outExe", "/win32icon:$icon", "/resource:$outHtml,backframe.html", '/reference:System.Windows.Forms.dll', '/reference:System.Management.dll', "$local\Program.cs") }

& $csc @argsList
if ($LASTEXITCODE -ne 0) { throw "csc failed with code $LASTEXITCODE" }
if (-not (Test-Path $outExe)) { throw 'exe not produced' }
"exe: $([math]::Round((Get-Item $outExe).Length / 1MB, 2)) MB"