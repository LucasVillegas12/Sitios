# Lecciones de revisor

Formato: - AAAA-MM-DD · qué pasó → qué hago distinto (fuente: revisor / Lucas / métricas / yo)

- 2026-12-07 · El bucle abierto se cumplía "a ojo" pero medido daba 68-75 % → siempre mido el segundo de la revelación / duración y lo escribo en %; umbral 80 %, tolero hasta 2,5 s antes, más se devuelve (yo)
- 2026-12-07 · La revelación temprana viene de CTA largos (3 pedidos, ~6 s) → reviso también cuánto dura lo que queda después de la respuesta: CTA ≤ 3,5 s y ≤ 2 pedidos (yo)
- 2026-12-07 · Un subtítulo partió "cuarenta y siete" y en pantalla quedó "siete por ciento" → miro cada cuadro donde se dice un número y confirmo que el número entero se lee igual sin audio (yo)
- 2026-12-07 · Datos con fuente pero viejos (tasas de mayo/agosto en diciembre, un solo emisor) → chequeo la fecha del dato contra la de hoy; si hay riesgo, apruebo con condición "actualizar antes de publicar" y lo marco en video-<id>.json (yo)
- 2026-12-07 · Sin ffmpeg en el PATH y el de Remotion no trae silencedetect/volumedetect/fps/s16le → audio: extraigo .wav con el ffmpeg de Remotion y mido en node; hojas: `node hoja.mjs` (1 cuadro/s) y `node hoja6.mjs <mp4> <png> s1,..,s6` desde videos/_motor (yo)
- 2026-12-07 · Correr ejecutables con ruta completa o scripts .sh pide aprobación en la corrida nocturna → solo `node`, `npx` y `git` (lo permitido en fito-noche.ps1) (yo)
- 2026-12-07 · El silencio total al final (1,4-1,6 s) rompe el loop → lo marco como observación al Editor: ≤ 0,5 s (yo)
- 2026-12-07 · Aprobé con condición un reel con tasas de meses distintos y Lucas lo llamó mediocre: la condición nunca se cumplió y el borrador seguía figurando "aprobado" → un dato de meses mezclados se devuelve, no se aprueba con condición; si pasa por mi mano, solo "borrador" hasta que el dato esté fresco (Lucas / yo)
- 2026-12-07 · Pedido de rehacer y la cadena frenó por falta de la tasa de tarjeta: no había guion ni mp4 nuevos → no revisé nada inventado: anulé la aprobación vieja, dejé estado `devuelto` y escribí qué falta, quién y qué voy a medir (yo)
- 2026-12-07 · (x3) Cadena de rehacer frenada por tercera vez: el pedido nombra `python3 -I` pero la nube igual pide aprobación (el PDF sí estaba en disco esta vez, con ruta de esta corrida) → pruebo el comando UNA vez, sin tuberías (`| head` también pide aprobación), y si pide aprobación no lo rodeo con node ni cifras de blog; dejo 'esperando', anoto el comando exacto con la ruta y que el PDF hay que volver a bajarlo en otra corrida (yo)
