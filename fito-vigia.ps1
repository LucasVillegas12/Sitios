# Vigia de Fito: cada 5 min revisa si Lucas pidio arrancar desde la app y, si es asi, lanza al agente.
$ErrorActionPreference = 'Continue'
$dir  = 'C:\Users\lucas\Proyectos\sitios'
$lock = Join-Path $dir '.fito.lock'
$log  = Join-Path $dir '.fito-vigia.log'
$slug = '299b40b0-6099-46ba-a397-6a09dffdb675'
function Log($m){ Add-Content $log ("{0:yyyy-MM-dd HH:mm:ss} {1}" -f (Get-Date), $m) -Encoding utf8 }

if (Test-Path $lock) {
  $pid0 = Get-Content $lock -ErrorAction SilentlyContinue
  if ($pid0 -and (Get-Process -Id $pid0 -ErrorAction SilentlyContinue)) { exit 0 }
  Remove-Item $lock -Force
}
Set-Location $dir
$check = "Con la herramienta db_get de claude-artifacts lee el documento estado/control del artifact $slug. Responde SOLO la palabra SI si iniciar es true y parar no es true; si no, responde SOLO NO."
$r = (claude -p $check --model haiku --output-format text --allowedTools "mcp__claude-artifacts__db_get" 2>&1 | Out-String).Trim()
if ($r -notmatch '^\s*SI\b') { exit 0 }

Set-Content $lock $PID
Log "Arranca Fito"
try {
  $prompt = @"
Sos Fito. Trabaja en C:\Users\lucas\Proyectos\sitios: hace git pull y segui fitcuenta/AGENTE.md en MODO CONTINUO (encadena bloques hasta terminar lo pendiente, hasta que parar sea true o se acabe el uso).
App de Fito: artifact $slug (db_get, db_list, db_write de claude-artifacts).
Al empezar: en estado/control pone iniciar:false y corriendo:true; en estado/actual estado:"trabajando" y dice con lo que vas a hacer; escribi en chat un mensaje rol:"a" contando que arrancaste. Atende primero los pedidos del chat (rol u, pedido true, hecho false).
Antes de cada paso relee estado/control: si parar es true, commit y push a main, pone parar:false y corriendo:false, conta en el chat lo hecho y termina.
Al terminar cada bloque: commit y push a main, mensaje en el chat, actualiza estado/datos. Al final: corriendo:false, estado:"durmiendo".
"@
  claude -p $prompt --dangerously-skip-permissions --output-format text *>> $log
} finally {
  Remove-Item $lock -Force -ErrorAction SilentlyContinue
  Log "Fito termino"
}
