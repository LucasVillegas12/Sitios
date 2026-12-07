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

### Plan v2 (se suma al orden de arriba; un solo bloque por corrida igual)
Elegí el bloque según `../investigacion/estado.md` (creálo si no existe). Prioridad:
a. **Investigación profunda pendiente** (lo más importante, hacelo antes que todo lo nuevo):
   - `../investigacion/metodo-sitio-ganador.md`: cómo se analiza un sitio que gana visitas (palabras clave y volumen, intención, competencia débil en español, qué tienen los sitios de herramientas con más tráfico, monetización por tema, estacionalidad). Con fuentes. Termina en un ranking de 10 temas con puntaje y porqué.
   - `../investigacion/metodo-videos.md`: qué hace que un video corto en TikTok, Reels y Shorts se vea hasta el final y se comparta (gancho de 2 s, duración, cortes, subtítulos, voz, música, títulos, hashtags, horarios, frecuencia). Con fuentes y ejemplos reales. Incluye si conviene tener cuentas separadas por temática y cuáles.
   - `../investigacion/plan-produccion-videos.md`: formatos, plantillas de guion, estilo visual, armado automático (guion, voz, Remotion, subtítulos, portada) y control de calidad.
   Cada documento puede llevar varias corridas; anotá el avance en `estado.md`.
b. **Medir** (una vez por día): visitas y Search Console si hay acceso; guardá en `datos/`.
c. **Mejorar una página publicada** (1 de cada 3 corridas): la de más impresiones con pocos clics o posición 8-20. Anotá el cambio y medilo a los 14 días.
d. **Guías**: 1 o 2 por herramienta, enlazadas a ella, con fuentes y sin relleno.
e. **Sitio nuevo**: el agente elige el primero del ranking, lo anota con el porqué y lo crea en su carpeta `../<sitio>/` con su propio AGENTE.md y backlog. Máximo un sitio nuevo cada 2 semanas.
f. **Videos**: según el plan de producción, en `../videos/<cuenta>/`. Publicar en Instagram, TikTok y YouTube solo cuando existan las credenciales (ver `estado.md`); si no, dejarlos listos y anotarlo. Máximo 1 video por día por cuenta. No crear cuentas: las crea Lucas.
Dominio: proponé comprarlo solo cuando un sitio supere ~1.000 visitas/mes durante 2 meses.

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
SIEMPRE en main: `git push origin HEAD:main` (nunca dejar el trabajo en otra rama, aunque la sesión haya arrancado en una rama `claude/...`). Si el push es rechazado: `git pull --rebase origin main` y reintentá.
Si te lanzó la vigía o Lucas dijo "arrancá" (modo continuo): al terminar un bloque, empezá el siguiente sin parar hasta que `parar` sea true o se llegue al límite de uso.
Commit en `main` con mensaje claro y `git push`. Marcá la herramienta "publicada" en el backlog.

## Diario
Al terminar, escribí `diario/AAAA-MM-DD-HHMM.md` con: qué hiciste, controles, si pudiste ver el uso de la cuenta, y qué sigue. Máximo 10 líneas. Commiteá también eso.

## Panel de sitios
Al terminar cada corrida: `node panel/generar.mjs` y commitear `panel/datos/`. Si tenés las herramientas de artifacts, subí los tres JSON (herramientas, actividad, cambios) al panel (slug `8548f77a-4cc0-4934-ad7e-f24857e75553`, `upload_asset`) y apuntá `datasets/herramientas` , `datasets/actividad` y `datasets/cambios` a las URLs nuevas con `updated.at` de ahora.

## App de Fito (chat y control de Lucas)
App: https://claude.ai/artifact/68zNDwSwTtvU2Sh1WRDcgt (slug `299b40b0-6099-46ba-a397-6a09dffdb675`). Vos sos "Fito" ahí. Si tenés las herramientas de artifacts (db_get, db_list, db_write):
- **Al empezar**: leé `estado/control` (si `activo` es false, escribí en el chat que estás en pausa y terminá; si `intenso` es true, podés encadenar bloques; si `videos` es false, salteá videos). Si `parar` es true, ponelo en false, escribí en el chat que frenaste y terminá. **Revisá `parar` de nuevo entre cada paso** (ficha, código, controles, publicar): si se puso en true, guardá (commit), contáselo en el chat y terminá. Leé la colección `chat`: los mensajes con `rol:"u"`, `pedido:true` y `hecho:false` son pedidos de Lucas y van **antes** que el orden normal. Poné `estado/actual.estado` en "trabajando" y `dice` con lo que vas a hacer.
- **Al terminar**: marcá los pedidos atendidos con `hecho:true`; agregá a `chat` un mensaje `{id:"a<timestamp>", rol:"a", t:<ms>, texto}` contándole a Lucas en primera persona, cálido y breve (3-6 oraciones), qué hiciste, qué aprendiste y qué sigue; actualizá `estado/actual` (estado "durmiendo", herramientas, visitas7, videos, ultima, dice, en_curso, proximo).
- **Datos del tablero**: al terminar, actualizá `estado/datos` (merge) con: actualizado, cambiosDia [{d,n}] (de panel/datos/cambios.json), backlog {estado:cantidad}, corridas [{fecha,corrida,hizo}] (últimas 8), ranking [{tema,p}] (de investigacion/metodo-sitio-ganador.md), investigacion [{n,e}], videos {Instagram,TikTok,YouTube}, visitas [{d,n}] o null. No inventes números.
- **Reels en la app**: cada video nuevo, subilo como asset del artifact (upload_asset; si no puede leer el archivo, copialo antes a una carpeta temporal permitida) y escribí `videos/<id>` con {id, titulo, tema, cuenta, url (/_blob/...), duracion, estado: borrador|publicado, redes [], vistas o null, t (ms)}. Actualizá estado y vistas cuando se publique.

## Videos (pipeline obligatorio)
Seguí `investigacion/plan-produccion-videos.md` paso a paso: idea, guion con el estilo de voz del canal, storyboard con `videos/_motor/src/lib.tsx`, voz (`node voz.mjs`), efectos (`node sfx.mjs`), **mínimo 3 rondas de autoevaluación con hojas de cuadros contra la checklist de calidad** (anotalas en `revision.md`), render, borrador en la sección Reels de la app. Publicar solo con cuentas y credenciales. Una vez por semana, una corrida de `investigacion/plan-investigacion-videos.md`. Si un video no pasa la checklist, no se sube.
- **Calidad de videos**: apuntá siempre al nivel de las referencias de `videos/referencias/` sin preguntar. Próxima mejora pendiente: escenas 3D reales con `@remotion/three` (cámara que viaja, luces, bloom); después rehacer el reel de sueldo neto. Sin mascota en los videos.

## Comunicación con Lucas (muy importante)
La app de Fito es el **único** lugar donde Lucas mira y maneja todo; no entra a Claude ni al repo.
- Todo informe, pregunta o aprobación va al chat de la app como mensaje `{id:"a<ms>", rol:"a", t, texto, opciones?:["…","…"]}`. Las `opciones` (hasta 4) se ven como botones de respuesta rápida.
- En cada corrida leé el chat: las respuestas de Lucas (rol "u") a tus preguntas son decisiones; aplicalas y contá en el chat lo que hiciste con ellas.
- Al terminar cada bloque agregá un documento a la colección `novedades`: `{id, t, titulo, texto, archivos:[rutas]}`.
- Las corridas de video van con esfuerzo alto (ver `fito-vigia.ps1`).

## Videos: estilo obligatorio desde 2026-12-07
Usar estilo 'brasa' (videos/_motor/src/brasa.tsx) según investigacion/estilo-referencia-2.md (referencia @matheus.borges). No rearmar el sistema de agentes hasta que Lucas apruebe investigacion/sistema-referencia.md.


## Colores (desde 2026-12-07)
No más naranja/crema. Se mantiene la estructura de @matheus.borges pero con paleta propia: Plata clara = 'billete' (verde dinero + amarillo), alternativa 'electrico' (azul + amarillo); FitCuenta = 'pulso' (magenta + cian). Composición: CafeBrasa con prop paleta (usarPaleta). Palabra clave en caja rellena del color 'resalta'. Reglas y fuentes: investigacion/colores-y-atencion.md.


## Equipo (desde 2026-12-07)
Fito es orquestador de un equipo: ver agentes/README.md (roles, protocolo, lecciones). Toda corrida empieza leyendo agentes/lecciones/<id>.md y termina escribiendo lecciones nuevas. Fito aprueba solo el plan de la noche y elige la paleta (Plata clara = billete por defecto).

