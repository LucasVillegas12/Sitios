# Lecciones de video

Formato: - AAAA-MM-DD · qué pasó → qué hago distinto (fuente: revisor / Lucas / métricas / yo)

- 2026-12-07 · In the test run ELEVENLABS_API_KEY did not reach the process and I fell back to edge-tts; the next pass found the voices and the fallback code still in vozts.mjs → never use edge-tts: without the key, stop, leave estado "bloqueado" and tell Fito. vozts.mjs no longer has a fallback (it stops if the key is missing), and before anything else I check whether the key is present and redo any voice that is not Fernando's (x2) (fuente: yo)
- 2026-12-07 · Lucas rechazó una persona al inicio del video → personajes solo en el medio (fuente: Lucas)
- 2026-12-07 · Todo salía naranja y crema, 'look de IA' → paleta propia por cuenta: Plata clara = billete (verde + amarillo) (fuente: Lucas)
- 2026-12-07 · El modelo del café estilo @matheus.borges quedó 'perfecto' → mantener fondo 3D fijo, subtítulos arriba con caja, sellos (la etiqueta de abajo se sacó después) (fuente: Lucas)
- 2026-12-07 · Lucas does not want a watermark or label at the bottom of the video → never render Marca or Etiqueta (fuente: Lucas)
- 2026-12-07 · Lucas pidió más voces → no elijo voice_id de ElevenLabs sin que Lucas escuche muestras (fuente: Lucas)
- 2026-12-07 · Con la voz nueva, en los 3 reels había cortes casi vacíos (el número 3D o el panel entraban desde opacidad 0 justo en el corte: FitPasos 23 s, GuitaTarjeta 20 y 26 s) → panels and the main element of each scene start with d={-6}, so they are already visible at the cut; on the contact sheet I check the frame for each cut (fuente: yo)
- 2026-12-07 · Cambiar de voz movió todos los tiempos y no rompió nada porque las animaciones cuelgan de palabras (cuadro(vz, id, palabra)) → nunca hardcodear segundos: siempre anclar a la palabra que dice la voz (fuente: yo)
- 2026-12-07 · Lucas: los reels fueron 'mediocres, no le llaman la atención a nadie' → subir mucho el nivel: cortes cada 1-2 s, movimiento de cámara constante, zooms y golpes en las cifras, sonido (whoosh/impactos), animaciones que cuenten la historia, nada estático. Comparar contra el reel de @matheus.borges antes de entregar (fuente: Lucas)
- 2026-12-07 · Pidieron rehacer guita-tarjeta-o-invertir, pero el Espía y el Guionista frenaron por falta de la tasa de tarjeta de diciembre y no había guion nuevo → no renderizo el guion viejo (tasas de mayo y agosto) para cumplir: dejo estado "esperando", aviso a Fito y no toco el video-<id>.json anterior; con el guion nuevo, mido antes del render (revelación >= 80 %, CTA <= 3,5 s, silencio final <= 0,5 s, <= 6 palabras en pantalla) (fuente: yo)
- 2026-12-07 · La clave ELEVENLABS_API_KEY se chequea con node -e sobre process.env (el shell de la nube bloquea comprobar la variable en el comando) → hacerlo así al empezar, sin imprimir el valor (fuente: yo)
