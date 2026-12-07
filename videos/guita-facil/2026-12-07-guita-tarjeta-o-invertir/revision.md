# Autoevaluación · guita-tarjeta-o-invertir (Editor de video, 2026-12-07)

Composición `GuitaTarjeta` (`videos/_motor/src/guitatar.tsx`, kit en `src/kit.tsx`), paleta `electrico`.
Voz: **Fernando (ElevenLabs, voces.json)**, generada con `node vozts.mjs ../guiones/2026-12-07-guita-tarjeta-o-invertir.json gtar`. Las voces de respaldo (edge-tts) de la primera pasada se descartaron.
Video: `videos/guita-facil/2026-12-07-guita-tarjeta-o-invertir/guita-tarjeta-o-invertir.mp4` (35 s, 1080×1920).

## Primera pasada (voz de respaldo, descartada)
- "La cuenta": las filas entran al empezar la escena y los contadores ruedan cuando se dicen.
- Sello acortado a "PAGÁ LA TARJETA" para que entre en el ancho.
- Chip del bucle entero en el cuadro 0 (arreglo en `kit.tsx`); `hoja.mjs` saca el cuadro de cada segundo exacto.

## Ronda 1 con Fernando (hoja 1 cuadro/s)
- Gancho: PAGAR LA TARJETA / INVERTIR con el cursor saltando y chip "PERDÉS $ ??? POR MES" desde el cuadro 0. OK.
- Barras: plazo fijo 31-36 % (mayo 2026) y tarjeta 82,9 % (agosto 2026), con el mes debajo. OK.
- Personaje solo en "doble" (17-19 s). OK.
- La cuenta (20-25 s): plazo fijo "< $30.000" y tarjeta rueda hasta $68.153, coincide con lo que dice la voz. OK.
- Revelación: "−$40.000" + chip resuelto "PERDÉS UNOS $40.000 POR MES" + POR MES + PAGÁ LA TARJETA. OK.
- Sin fallas nuevas.

## Ronda 2
- Igual que la ronda 1 (sin cambios de código en este reel).

## Ronda 3 (render final, hoja del mp4)
- **Falla:** en el corte a "revela" (26 s) el "−$40.000" 3D apenas se veía, y en el corte a "cuenta" (20 s) el panel estaba casi transparente. → el número y todos los paneles de escena arrancan 6 cuadros antes del corte (`d={-6}`).
- Rondas 4-5 (hojas del mp4 re-renderizado): 20 s con el panel entero, 26 s con "−$40.000" entero. Arreglado.

## Final
Listo para el Revisor: 34,5 s, 1080×1920, voz de Fernando, paleta electrico, sin Marca ni Etiqueta.

## Datos en pantalla
Tarjeta TNA 82,92 % ago-2026 (American Express AR, un solo emisor) · plazo fijo 31-36 % TNA may-2026 · $1.000.000 a 30 días: PF $25.479-$29.589 (se muestra "< $30.000"), tarjeta $68.153; diferencia "unos $40.000". Fuente al pie. Antes de publicar: actualizar tasas (ver guion, "antes_de_publicar").
