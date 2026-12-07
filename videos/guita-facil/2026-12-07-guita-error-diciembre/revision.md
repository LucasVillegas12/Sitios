# Autoevaluación · guita-error-diciembre (Editor de video, 2026-12-07)

Composición `GuitaDiciembre` (`videos/_motor/src/guitadic.tsx`, kit en `src/kit.tsx`), paleta `billete`.
Voz: **Fernando (ElevenLabs, voces.json)**, generada con `node vozts.mjs ../guiones/2026-12-07-guita-error-diciembre.json gdic`. Las voces de respaldo (edge-tts) de la primera pasada se descartaron y `vozts.mjs` ya no tiene respaldo: sin clave, corta.
Video: `videos/guita-facil/2026-12-07-guita-error-diciembre/guita-error-diciembre.mp4` (36 s, 1080×1920).

## Primera pasada (voz de respaldo, descartada)
- Gancho: panel y ruleta visibles desde el cuadro 0; "?" más grande; CTA con un contacto cada 13 cuadros; chip del bucle entero en el cuadro 0.

## Ronda 1 con Fernando (hoja 1 cuadro/s)
- Los tiempos se recalcularon solos con la voz nueva: cada sello cae en su palabra (AGUINALDO ✓, 3 CUOTAS SIN INTERÉS, CUBIERTO, CONTADO < CUOTAS, FALTA EL PEOR).
- Gancho: ruleta DIC ✓ / ¿? llena y chip "¿EN QUÉ MES TE EXPLOTA? ???" desde el cuadro 0. OK.
- Personaje solo en "calma" (11-14 s), nunca al inicio. Sin Marca ni Etiqueta abajo. OK.
- Marzo (26-30 s): "MARZO" 3D + chip resuelto "TE EXPLOTA EN MARZO" + resumen cuota 3/3, colegio, aumentos. OK.
- Sin fallas nuevas.

## Ronda 2
- Igual que la ronda 1 (sin cambios de código en este reel); confirmado que nada se pisa.

## Ronda 3 (render final, hoja del mp4)
- En los otros reels aparecieron cortes casi vacíos (el panel entraba desde opacidad 0 justo en el corte). En este, el corte a "contado" (14 s) también arrancaba tenue. → todos los paneles de escena entran 6 cuadros antes del corte (`d={-6}`).
- Ronda 4 (hoja del mp4 re-renderizado): cada corte ya muestra su panel. Nada se pisa.

## Final
Listo para el Revisor: 35,4 s, 1080×1920, voz de Fernando, paleta billete, sin Marca ni Etiqueta.

## Pendiente conocido
- La mitad de abajo (1000-1500 px) queda vacía en las escenas de un solo panel, igual que en el modelo del café que Lucas aprobó.

## Datos en pantalla
Sin montos: barras ilustrativas ("ejemplo: el costo va dentro del precio"). Fuente al pie: cuotas "sin interés" con el costo en el precio, comparar con contado y CFT (iProfesional / La Gaceta, ver guion).
