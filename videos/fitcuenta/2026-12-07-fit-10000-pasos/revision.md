# Autoevaluación · fit-10000-pasos (Editor de video, 2026-12-07)

Composición `FitPasos` (`videos/_motor/src/fitpasos.tsx`, kit en `src/kit.tsx`), paleta `pulso`.
Voz: **Fernando (ElevenLabs, voces.json)**, generada con `node vozts.mjs ../guiones/2026-12-07-fit-10000-pasos.json fpasos`. Las voces de respaldo (edge-tts) de la primera pasada se descartaron.
Video: `videos/fitcuenta/2026-12-07-fit-10000-pasos/fit-10000-pasos.mp4` (34 s, 1080×1920).

## Primera pasada (voz de respaldo, descartada)
- "Origen": el "1965" en 3D entra al empezar la escena (antes dejaba ~1,5 s casi vacíos).

## Ronda 1 con Fernando (hoja 1 cuadro/s)
- Gancho: meta "10.000" visible en el cuadro 0, se tacha en "publicidad" + sello PUBLICIDAD; chip "¿??? PASOS ALCANZAN". OK.
- Podómetro 万歩計 con contador a 10000 y man/po/kei; sello MARKETING, NO CIENCIA. OK.
- Estudio: puntitos + contador "+160.000". Personaje solo en "recuerda" (22 s). OK.
- **Falla:** en el corte a "revela" (23 s) el cuadro quedaba casi vacío: el "7.000" 3D recién entraba y el chip se estaba resolviendo. → el número arranca 6 cuadros antes del corte (`d={-6}`).

## Ronda 2
- 23 s: el "7.000" ya se ve entero en el corte junto al "Siete" del subtítulo. Arreglado.
- Revelación: barras de riesgo 2.000 (base) contra 7.000 (−47 %); CTA con formulario de FitCuenta y adelanto "LO QUE IMPORTA MÁS". OK.

## Ronda 3 (render final, hoja del mp4)
- **Falla:** los cortes a "podómetro" (11 s) y "estudio" (16 s) mostraban el panel casi transparente. → todos los paneles de escena entran 6 cuadros antes del corte (`d={-6}`).
- Ronda 4 (hoja del mp4 re-renderizado): a los 11 s y a los 16 s los paneles ya se ven enteros. Arreglado.

## Final
Listo para el Revisor: 33,7 s, 1080×1920, voz de Fernando, paleta pulso, sin Marca ni Etiqueta.

## Datos en pantalla
Ding et al., The Lancet Public Health, 2025 (+160.000 adultos): 7.000 pasos → 47 % menos riesgo de muerte por cualquier causa que 2.000. Manpo-kei: campaña comercial de 1965. No se dice que 10.000 haga mal. No se usa "la OMS recomienda 7.000-8.000".
