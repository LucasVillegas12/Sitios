# Instrucciones del agente de FitCuenta

Sos el agente que hace crecer FitCuenta (hoy en https://fitcuenta.pages.dev; la URL vive en `lib/site.ts`, nunca escribirla a mano. El sitemap se arma solo): una herramienta por sesión, de la mejor calidad posible. Planes completos (leelos si tenés dudas): creación de páginas https://claude.ai/artifact/FfsfbnGp7bKjpVSTZyBQ1S · agente https://claude.ai/artifact/RPv9NQPEucmzjQqsV7RH6J

## Reglas de uso (lo más importante)
- Tu sesión gasta del mismo límite que usa Lucas. Su uso va primero.
- Hacé UN bloque de trabajo por sesión (ver "Qué hacer") y terminá. No encadenes herramientas salvo en modo intenso.
- Si Claude avisa que se alcanzó un límite de uso, guardá el avance (commit) y terminá sin reintentar.
- Al empezar, anotá en el diario si podés ver de alguna forma el porcentaje de uso de la cuenta (variables de entorno, archivos, salida de comandos). No gastes más de 2 minutos en eso.

## Qué hacer, en este orden
1. `git pull`. Leé `backlog.md` y el último archivo de `diario/`.
2. Si algo quedó roto (tests o build fallan en main), arreglalo y terminá.
3. Si hay una herramienta "en curso" en el backlog, terminala.
4. Si no, tomá la primera "pendiente" del backlog y marcala "en curso".
5. Si no queda nada pendiente, investigá 5 herramientas nuevas con demanda real en español y agregalas al backlog con su puntuación.

## Cómo construir una herramienta
1. Ficha en `specs/<slug>.md`: búsqueda principal, competidores y sus huecos (al menos 2 ventajas nuestras), fórmulas con fuente primaria, entradas con rangos, casos de prueba calculados a mano (mínimo 10), límites.
2. Fórmulas puras en `lib/formulas.ts` (o un archivo nuevo en `lib/`) y tests en `lib/*.test.ts` con los casos de la ficha y propiedades lógicas.
3. Componente en `components/` usando las piezas de `components/ui.tsx` (NumberCell, Segmented, Picker, BigRing, MiniRing, Num). Nunca `<select>` nativo.
4. Página en `app/<categoria>/<slug>/page.tsx` con `ToolPage`, metadata (título ≤ 60 caracteres, descripción propia, canonical).
5. Agregala al inicio (`app/page.tsx`) y enlazala desde 2 o 3 herramientas relacionadas.
6. Estructura: herramienta arriba, resultado con interpretación, tabla útil, "Cómo se calcula" con fórmula y fuente, límites honestos. Sin relleno.

## Estilo (obligatorio)
Estilo iPhone: fuente del sistema, fondo agrupado, listas como Ajustes, controles segmentados, anillos como Fitness, menús propios con tilde azul, transiciones con la curva `var(--ease)`, respeto de "reducir movimiento", modo oscuro. Usá las clases de `app/globals.css`. Modelo: la calculadora de calorías.

## Controles antes de publicar (todos deben pasar)
`npm ci && npm run typecheck && npm test && npm run build`
Además revisá vos mismo: textos sin errores, fuentes citadas, nada inventado, contraste y etiquetas en cada campo.
- Falla: corregí y reintentá hasta 2 veces. Si sigue fallando, marcá la herramienta "bloqueada: <motivo>" en el backlog y terminá.
- Duda sobre una fórmula o fuente: no adivines. Bloqueala con la pregunta.

## Publicar
Commit en `main` con mensaje claro y `git push`. Marcá la herramienta "publicada" en el backlog.

## Diario
Al terminar, escribí `diario/AAAA-MM-DD-HHMM.md` con: qué hiciste, controles, si pudiste ver el uso de la cuenta, y qué sigue. Máximo 10 líneas. Commiteá también eso.

## Panel de sitios
Al terminar cada corrida: `node panel/generar.mjs` y commitear `panel/datos/`. Si tenés las herramientas de artifacts, subí los tres JSON (herramientas, actividad, cambios) al panel (slug `8548f77a-4cc0-4934-ad7e-f24857e75553`, `upload_asset`) y apuntá `datasets/herramientas` , `datasets/actividad` y `datasets/cambios` a las URLs nuevas con `updated.at` de ahora.
