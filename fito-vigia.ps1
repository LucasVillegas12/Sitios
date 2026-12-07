# Vigia de Fito: cada 5 min revisa si Lucas pidio arrancar desde la app y, si es asi, lanza al agente.
$ErrorActionPreference = 'Continue'
$dir  = 'C:\Users\lucas\Proyectos\sitios'
$lock = Join-Path $dir '.fito.lock'
$log  = Join-Path $dir '.fito.log'
$slug = '299b40b0-6099-46ba-a397-6a09dffdb675'
function Log($m){ Add-Content $log ("{0:yyyy-MM-dd HH:mm:ss} {1}" -f (Get-Date), $m) -Encoding utf8 }
trap { Add-Content (Join-Path $dir '.fito-vigia.err') ("{0:u} {1}" -f (Get-Date), $_) -Encoding utf8; continue }
Set-Content (Join-Path $dir '.fito-vigia.latido') (Get-Date -Format o)

if (Test-Path $lock) {
  $pid0 = Get-Content $lock -ErrorAction SilentlyContinue
  if ($pid0 -and (Get-Process -Id $pid0 -ErrorAction SilentlyContinue)) { exit 0 }
  Remove-Item $lock -Force
}
Set-Location $dir
# Night shift: from 23:00 on, once per day, Fito plans and approves; the agents work in turn
$noche = Join-Path $dir '.fito-noche.fecha'
if ((Get-Date).Hour -ge 23 -and ((-not (Test-Path $noche)) -or ((Get-Content $noche) -ne (Get-Date -Format 'yyyy-MM-dd')))) {
  Set-Content $noche (Get-Date -Format 'yyyy-MM-dd'); Log "Night shift starts"
  & (Join-Path $dir 'fito-noche.ps1'); exit 0
}
$check = "Con la herramienta db_get de claude-artifacts lee el documento estado/control del artifact $slug. Responde SOLO la palabra SI si iniciar es true y parar no es true; si no, responde SOLO NO."
# Uso de la cuenta (lo guarda el status line en .uso.json): si cambio, se sube a estado/uso en la misma consulta barata
$usoF = Join-Path $dir '.uso.json'; $usoM = Join-Path $dir '.uso.subido'
$tools = "mcp__claude-artifacts__db_get"
if ((Test-Path $usoF) -and (-not (Test-Path $usoM) -or (Get-Item $usoF).LastWriteTime -gt (Get-Item $usoM).LastWriteTime)) {
  $u = [IO.File]::ReadAllText($usoF)
  $check = "Primero: con db_get lee estado/uso del artifact $slug y escribilo con db_write op set (con ifVersion si existe) con exactamente estos datos: $u . Despues: " + $check
  $tools = "mcp__claude-artifacts__db_get,mcp__claude-artifacts__db_write"
  Set-Content $usoM (Get-Date)
}
$r = (claude -p $check --model haiku --output-format text --allowedTools $tools 2>&1 | Out-String).Trim()
Log ("Chequeo: " + $r.Substring(0,[Math]::Min(200,$r.Length)))
if ($r -notmatch '^\s*SI\b') { if ($r -notmatch '^\s*NO\b') { Log ("Chequeo raro: " + $r.Substring(0,[Math]::Min(300,$r.Length))) }; exit 0 }

Set-Content $lock $PID
$perm = @("--permission-mode","acceptEdits","--allowedTools","Read,Write,Edit,Glob,Grep,ArtifactData,mcp__claude-artifacts__db_get,mcp__claude-artifacts__db_list,mcp__claude-artifacts__db_write,mcp__claude-artifacts__upload_asset,Bash(git:*),PowerShell(git:*),Bash(npm:*),PowerShell(npm:*),Bash(npx:*),PowerShell(npx:*),Bash(node:*),PowerShell(node:*),WebSearch,WebFetch")
Log "Arranca Fito"
try {
  $prompt = @"
Sos Fito. Trabaja en C:\Users\lucas\Proyectos\sitios: hace git pull y segui fitcuenta/AGENTE.md en MODO CONTINUO (encadena bloques hasta terminar lo pendiente, hasta que parar sea true o se acabe el uso).
App de Fito: artifact $slug (db_get, db_list, db_write de claude-artifacts).
Al empezar: en estado/control pone iniciar:false y corriendo:true; en estado/actual estado:"trabajando" y dice con lo que vas a hacer; escribi en chat un mensaje rol:"a" contando que arrancaste. Atende primero los pedidos del chat (rol u, pedido true, hecho false).
Antes de cada paso relee estado/control: si parar es true, commit y push a main, pone parar:false y corriendo:false, conta en el chat lo hecho y termina.
Al terminar cada bloque: commit y push a main, mensaje en el chat, actualiza estado/datos. Al final: corriendo:false, estado:"durmiendo".
"@
  # Corrida 1: todo menos videos (esfuerzo normal)
  claude -p ($prompt + "`nEn esta corrida NO hagas videos: se hacen en una corrida aparte con esfuerzo alto.") @perm --output-format text *>> $log
  # Corrida 2: videos con esfuerzo alto, si no se pidio parar
  $vid = "Sos Fito. En C:\Users\lucas\Proyectos\sitios hace git pull y, si estado/control del artifact $slug tiene videos:true y parar no es true, hace el bloque de VIDEOS siguiendo investigacion/plan-produccion-videos.md al nivel de videos/referencias (sin mascota, minimo 3 rondas de autoevaluacion contra la checklist). Respeta parar entre pasos. Al terminar: borrador en Reels de la app, novedad en la coleccion novedades, mensaje en el chat, commit y push a main, corriendo:false."
  claude -p $vid --effort high @perm --output-format text *>> $log
} finally {
  Remove-Item $lock -Force -ErrorAction SilentlyContinue
  Log "Fito termino"
}
