# Autoevaluación · fit-10000-pasos v2 (Editor de video, 2026-12-08)

Composición `FitPasos` (`videos/_motor/src/fitpasos.tsx`), paleta `pulso`, guion `videos/guiones/2026-12-08-fit-10000-pasos.json`.
Voz: **Fernando (ElevenLabs, voces.json)**, generada con `node vozts.mjs ../guiones/2026-12-08-fit-10000-pasos.json fpasos`. Sin voz de respaldo.
Render: `--gl=swangle`, 1080×1920, 30 fps. Video: `fit-10000-pasos.mp4` · **33,0 s** · H.264 + AAC 48 kHz.
Hojas: `hoja-FitPasos-r1.png`, `hoja-FitPasos-r2.png` (rondas a escala 0,25) y `hoja-final.png` (mp4 final, 1 cuadro por segundo).

## Medición (voz real + mp4 final)
| Punto del Revisor | Resultado |
|---|---|
| Revelación entre 80 y 85 % (tolerancia 2,5 s) | "siete" de "Con siete mil ya alcanza" a los **27,89 s = 84,5 %** de 33,0 s (ventana 26,4-28,05 s). ✅ |
| CTA de 2 pedidos en ≤ 3,5 s | "Calculalos en FitCuenta. En el próximo: lo que importa más." = **3,42 s de voz**, 2 pedidos. ✅ |
| "47 %" en un solo bloque de subtítulo | Se funden las palabras ("cuarenta y siete por ciento" → un solo token `47 %`, resaltado entero) y el bloque queda "morir caía 47 %" (hoja 25 s). Mismo mecanismo para 7.000, 8.400, 1965, 2025, 57, 10.000, 8.000, 5.000 y 2.000. ✅ |
| Transición del chip sin rayita | El chip es el MISMO elemento antes y después: cambia texto y color en el cuadro 837 (el de "siete") con un golpe de escala desde 1,35, nunca desde 0. Comprobado con los cuadros 836 y 837. ✅ |
| Silencio final ≤ 0,5 s | La voz se apaga a los 32,66 s y el video termina a los 33,0 s: **0,34 s** a −35 dB (recorte del final con `recortar.mjs`, sin volver a renderizar). ✅ |
| Máximo 6 palabras en pantalla a la vez | Subtítulo ≤ 3 palabras + chip de 2 + una sola cifra de apoyo; el resto son íconos y gráficos sin texto. Contado por tokens (una cifra con "%" cuenta como una). ✅ con una salvedad: la línea chica de fuente al pie (cita) no se cuenta; si el Revisor la cuenta, hay que decidir si va en el epígrafe en vez de en pantalla. |

## Reglas de Lucas
- Sin bucle explícito: el chip "¿??? PASOS" aparece desde el cuadro 0 y nadie dice "al final te digo". ✅
- Cortes rápidos: 24 cortes (escenas + beats) en 33 s, uno cada ~1,4 s; cada beat entra con golpe de escala y ya visible en su primer cuadro. ✅
- Movimiento y sonido: cámara con deriva y golpe en cada cifra, whoosh en cada corte, pop/stamp/boom en los beats, ticks en los contadores, subida de tensión (riser) 1,6 s antes de la revelación y boom en "siete". ✅
- Personaje solo en el medio: únicamente en "duda" (15,8-19,3 s = 48-59 % del video). ✅
- Sin marca de agua, sin Marca/Etiqueta: solo la línea de fuente. ✅
- Voz de Fernando, render con swangle. ✅

## Rondas
- **Ronda 1** (hoja 0,25): 万歩計 salía vacío (no hay fuente japonesa en la nube) → fichas gráficas (10.000 · huella · medidor). Cartel del gancho con trazo raro → rehecho. Flash blanco muy fuerte en "sentía" y en la revelación → bajado de 0,7 a 0,38.
- **Ronda 2**: fichas de manpo-kei entraban a medio camino a los 12 s → delay −8 y fichas más angostas (se cortaban al borde). Verificado con un cuadro suelto.
- **Ronda 3** (mp4 final, hoja de 1 cuadro/s): todos los cortes llegan con la pieza ya visible; chip y subtítulos legibles; "−47 %" y "7.000" bien centrados.

## Datos en pantalla y fuente
- 10.000 pasos: podómetro "manpo-kei" de Yamasa, Japón, 1965 (pie: "Yamasa, Japón, 1965").
- 57 estudios, 7.000 pasos → 47 % menos riesgo de muerte que con 2.000 pasos: Ding et al., The Lancet Public Health, 2025 (pie: "Ding et al. · Lancet Public Health 2025").
- "8.400 / 10.000", "¿8.000? ¿5.000?" y la historia en primera persona: ejemplo ilustrativo (lo dice el pie).
- No se usa "+160.000 adultos" (sin verificar) ni "la OMS recomienda 7.000-8.000". No se dice que 10.000 haga mal.

## Cosas que cambié en el motor (compartidas, con valores por defecto iguales para los otros reels)
`kit.tsx`: `tiempos(..., cola)`, `fusionar`/`fus`/`max` en `SubArriba` y `Escena`, `BucleFluido`. `lib.tsx` + `sfx.mjs`: sonidos `boom` y `riser`. `hoja.mjs`/`ronda.mjs`: funcionan en Linux con swangle. Nuevos: `medir.mjs`, `medirmp4.mjs`, `recortar.mjs`. No toqué guita-tarjeta-o-invertir.
