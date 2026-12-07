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
# The fito-sync task (Claude app) reads estado/control and leaves .fito-iniciar when iniciar=true
$flag = Join-Path $dir ".fito-iniciar"
if (-not (Test-Path $flag)) { exit 0 }
Remove-Item $flag -Force; Log "Inicio pedido desde la app"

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
