# Fito's night shift: Fito plans and approves; then each agent does its part in turn.
param([string]$desde = 'fito')
$ErrorActionPreference = 'Continue'
# Voice key: read only from the user variable (never written to files or logs)
if (-not $env:ELEVENLABS_API_KEY) { $env:ELEVENLABS_API_KEY = [Environment]::GetEnvironmentVariable('ELEVENLABS_API_KEY','User') }
$dir = 'C:\Users\lucas\Proyectos\sitios'
$log = Join-Path $dir '.fito-noche.log'
$lock = Join-Path $dir '.fito.lock'
function Log($m){ Add-Content $log ("{0:yyyy-MM-dd HH:mm:ss} {1}" -f (Get-Date), $m) -Encoding utf8 }
if (Test-Path $lock) { $p0 = Get-Content $lock -ErrorAction SilentlyContinue; if ($p0 -and (Get-Process -Id $p0 -ErrorAction SilentlyContinue)) { Log "Another Fito run is going: skipping tonight"; exit 0 } }
Set-Location $dir
Set-Content $lock $PID
$perm = @("--permission-mode","acceptEdits","--allowedTools","Read,Write,Edit,Glob,Grep,Bash(git:*),PowerShell(git:*),Bash(npm:*),PowerShell(npm:*),Bash(npx:*),PowerShell(npx:*),Bash(node:*),PowerShell(node:*),WebSearch,WebFetch")
$base = "Trabajás en $dir. Primero git pull. Seguí al pie de la letra el protocolo común de agentes/README.md: al empezar leé tus lecciones (agentes/lecciones/<tu id>.md) y aplicalas; mantené tu estado en agentes/salida/<tu id>.json; al terminar escribí tus lecciones nuevas. Lo que vaya a la app va como archivo en agentes/salida/. Al final commit y push a main."
try {
  $orden = 'fito','espia','guionista','video','revisor','social'
  foreach ($id in $orden[([array]::IndexOf($orden,$desde))..($orden.Count-1)]) {
    if (Test-Path (Join-Path $dir 'agentes\PARAR')) { Log "PARAR found: stopping before $id"; break }
    Log "Starting $id"
    $tarea = if ($id -eq 'fito') { "Sos Fito (rol en agentes/roles/fito.md). Armá y APROBÁ vos el plan de esta noche en agentes/salida/plan.json." } else { "Sos el agente '$id' (rol en agentes/roles/$id.md). Hacé tu parte del plan de esta noche (agentes/salida/plan.json) y marcá tu paso como hecho." }
    $ef = if ($id -in 'video','revisor','guionista') { @('--effort','high') } else { @() }
    claude -p ($base + "`n" + $tarea) @ef @perm --output-format text *>> $log
  }
  Log "Fito: closing summary"
  claude -p ($base + "`nSos Fito. La noche terminó: revisá agentes/salida/*.json y agentes/revision/, dejá el resumen de la mañana en agentes/salida/chat-<ms>.json (rol a, con opciones si hace falta), marcá el plan y escribí tus lecciones de coordinación.") @perm --output-format text *>> $log
} finally { Remove-Item $lock -Force -ErrorAction SilentlyContinue; Log "Night shift finished" }
