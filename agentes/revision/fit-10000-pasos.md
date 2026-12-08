# Revisión · fit-10000-pasos v2 (Revisor, 2026-12-08)

**Veredicto: APTO COMO BORRADOR** (pasa los 6 puntos devueltos el 2026-12-07 y las reglas de Lucas). Queda como `borrador` hasta el OK de Lucas; no se publica en redes sin ese OK.

Video: `videos/fitcuenta/2026-12-08-fit-10000-pasos/fit-10000-pasos.mp4` · 33,0 s · 1080×1920 · 30 fps · H.264 + AAC 48 kHz · paleta `pulso` · voz Fernando (ElevenLabs, `voces.json`).
Medí yo, no copié la autoevaluación: tiempos de las palabras del audio (`src/voz-fpasos.json`) cruzados con los silencios del mp4 final, y cuadros sueltos del mp4 (0,1 / 1,5 / 3 / 5 / 8 / 11 / 14 / 17 / 20 / 22 / 24,6 / 25,3 / 27,3 / 27,8 / 27,95 / 28,6 / 30 / 32,5 s y los cuadros 834-838 de la revelación).

## Los 6 puntos devueltos
| Punto | Medición | Resultado |
|---|---|---|
| Revelación entre 80-85 % (tolerancia 2,5 s) | "siete" de "Con siete mil ya alcanza" a los **27,9 s = 84,5 %** de 33,0 s (ventana 26,4-28,05 s). El 7.000 grande aparece recién en ese cuadro; antes solo hay "¿???" (27,8 s). Antes de la v1: 68 %. | ✅ (el margen al borde superior es de 0,15 s: no se puede estirar más) |
| CTA de 2 pedidos en ≤ 3,5 s | "Calculalos en FitCuenta. En el próximo: lo que importa más." Voz de 29,4 a 32,66 s = **3,3 s**, 2 pedidos (calculadora + próximo video). | ✅ |
| "47 %" en un solo bloque | Cuadros 24,6 y 25,3 s: "morir caía **47 %**" con el 47 % entero resaltado; el gráfico cuenta hasta "−47 %". Igual para 7.000, 8.400, 10.000, 2025 y 57. | ✅ |
| Transición del chip sin rayita | Cuadros 834-838: "¿??? PASOS" → "ALCANZAN 7.000" es el mismo elemento; no hay cuadro intermedio ni rayita. | ✅ |
| Silencio final ≤ 0,5 s | `silencedetect` −35 dB: la voz termina a los 32,66 s, el video a 33,0 s → **0,34 s**. | ✅ |
| Máx. 6 palabras en pantalla a la vez | Peor caso 24,6-25,3 s: subtítulo 3 + chip 2 + cifra "−47 %" 1 = **6**. El resto, 4-5. Sin la línea de fuente del pie (ver observación 2). | ✅ (justo en el límite) |

## Reglas de Lucas
| Regla | Resultado |
|---|---|
| Sin bucle explícito | ✅ Nadie dice "al final te cuento". Solo el chip "¿??? PASOS" desde el cuadro 0 y la duda "¿Ocho mil? ¿Cinco mil?". |
| Gancho en 1 s | ✅ Cuadro 0,1 s: 10.000 + chip; a los 3 s tacha el 10.000 ("salió de una publicidad"). |
| Cortes rápidos | ✅ Cambio de pieza cada ~1,4 s (8 → 11 → 14 → 17 → 20 → 22 s: todo distinto). |
| Más movimiento y sonido | ✅ Cámara, golpes de escala, rayos y contador en la revelación; pico −2,1 dBFS, 0 muestras recortadas. |
| Personaje solo en el medio | ✅ Solo en "duda" (15,8-19,3 s = 48-59 %). No en el inicio ni en el CTA. |
| Sin marca de agua | ✅ Solo la línea chica de fuente al pie. Sin Marca/Etiqueta. |
| Voz de Fernando · swangle | ✅ `voces.json` (dlGxemPx…, Fernando); autoevaluación declara `--gl=swangle`. |
| Paleta pulso, sin naranja/crema | ✅ Magenta + cian sobre oscuro. |

## Datos y fuentes (verificados en esta corrida)
- **7.000 pasos vs 2.000 → 47 % menos riesgo de muerte; 57 estudios** — Ding et al., *The Lancet Public Health*, 2025. La nota de la Universidad de Sydney (https://www.sydney.edu.au/news-opinion/news/2025/07/24/rethink-the-10000-a-day-step-goal-study-suggests.html) lo confirma: 7.000 pasos = 47 % menos riesgo frente a 2.000; 57 estudios publicados entre 2014 y 2025. (PubMed me bloqueó con una verificación de cookies; no pude abrir el resumen directo.)
- **Manpo-kei, Yamasa, 1965, "medidor de 10.000 pasos"; sin estudios detrás** — Popular Science (https://www.popsci.com/health/10000-steps-debunk-science/) lo confirma, con la cita de I-Min Lee (Harvard). Es el único origen con fuente: "marketing, no ciencia" es una síntesis razonable y no dice que 10.000 haga mal.
- **Sacado y bien sacado:** "+160.000 adultos" (no verificado). No hay datos con fecha vieja ni tasas.
- **Ejemplo ilustrativo:** "8.400 / 10.000", "¿8.000? ¿5.000?" y la historia en primera persona llevan el pie "ejemplo ilustrativo" (cuadros 5 y 17 s). Sin reseñas, expertos ni calificaciones inventados. Sin IA mencionada.

## Observaciones (no bloquean; para la próxima)
1. **Editor de video** · Hay 7 pausas de silencio total de ~0,25-0,5 s entre escenas (3,3 · 6,8 · 10,3-10,7 · 15,5 · 19,0 · 22,8 · 29,2 s) sin un efecto abajo. Con "más sonido, cortes rápidos", un whoosh o un tick dentro de cada hueco lo llenaría.
2. **Editor de video / Fito** · La línea de fuente al pie son ~5-8 palabras; no las conté (es el criterio de las revisiones anteriores). Si Lucas las cuenta, el peor caso (24-25 s) pasaría de 6 a ~12; habría que pasarla al epígrafe del post.
3. **Guionista / Lucas** · "Calculalos" es voseo; `CLAUDE.md` pide español neutro para el contenido del sitio. La v1 aprobada y mi propia sugerencia del 12-07 ("Calculá los tuyos") también eran voseo, así que lo dejo pasar y lo marco para que Lucas decida si la voz de la cuenta es rioplatense o neutra.
## Aprobación
No tengo atribución para publicar: queda `estado: "borrador"` en `agentes/salida/video-fit-10000-pasos.json` esperando el OK de Lucas. Hoja de contactos de 1 cuadro por segundo: `videos/fitcuenta/2026-12-08-fit-10000-pasos/hoja-final.png`.
