# Plan de producción de videos (v2, 2026-12-06)

Fito hace los videos solo con este proceso. El motor está en `videos/_motor/` y el estándar en `metodo-videos.md`.

## Reglas fijas
- Siempre al nivel de `videos/referencias/` (no se pregunta).
- Sin mascota en los videos.
- Las corridas de video se hacen con **esfuerzo alto** (`claude -p --effort high`, ver `fito-vigia.ps1`).
- Prioridad del motor: escenas 3D reales con cámara (`@remotion/three`), luces y bloom.

## Pipeline (por video)
1. **Idea:** sale de un tema del ranking o de una herramienta publicada, con un dato concreto y verificable. Se anota en `videos/<cuenta>/<fecha-slug>/idea.md` (dato, fuente, por qué lo guardarían o lo mandarían).
2. **Guion** (`guion.json`): `voz`, `rate` y `escenas: [{id, texto}]`, siguiendo el **estilo de voz del canal**:
   - gancho en la primera frase: «Mirá: …» o una pregunta con el número
   - frases cortas, una idea por escena, hablando de «vos», cifras dichas en palabras
   - 6 a 8 escenas y entre 20 y 40 s en total
   - cierre: «Comentá PALABRA y te paso …» (o «guardalo» mientras no haya DM automático)
3. **Storyboard:** para cada escena, kicker, título grande, 1 o 2 stickers, una tarjeta o pieza (recibo, teléfono, grilla, billete) y efecto de sonido. Se escribe como componente en `src/` usando `lib.tsx` (Papel, Camara, Encabezado, Titulo, Sticker, Tarjeta3D, Marcador, SFX).
4. **Voz:** `node voz.mjs <guion.json>` genera `public/voz/<id>.mp3` con edge-tts (es-AR-TomasNeural, +12 %) y `src/voz.json` con las duraciones. Las escenas duran lo que dura su voz.
5. **Efectos y música:** `node sfx.mjs` (whoosh, pop, stamp, tick y música propia sin derechos). Whoosh en cada corte, pop en cada sticker y stamp en cada título.
6. **Autoevaluación (mínimo 3 rondas):** renderizar cuadros con `npx remotion still … --frame=N --scale=0.25` cada ~3 s, armar una hoja de contacto, mirarla y pasar la **checklist**. Corregir y repetir. Anotar en `revision.md` qué se corrigió en cada ronda.
7. **Render:** `npx remotion render src/index.tsx <Comp> <carpeta>/video.mp4`.
8. **Borrador en la app:** subir el mp4 como asset del artifact de Fito y escribir `videos/<id>` (ver AGENTE.md). Lucas lo ve en la sección Reels.
9. **Publicación:** solo cuando existan las cuentas y las credenciales, con un máximo de 1 por día por cuenta. Medir a las 24 h y a los 7 días.

## Checklist de calidad (todo tiene que ser «sí»)
**Gancho**
- [ ] En el cuadro 0 ya hay algo que mirar (no hay pantalla vacía).
- [ ] El número o la promesa se ve y se oye antes de 2,5 s.

**Imagen**
- [ ] Cada cuadro tiene entre 3 y 6 elementos y ninguno se corta sin querer ni se pisa con otro.
- [ ] Algo cambia o entra cada 1-2 s (revisar cuadros cada 1 s: ninguno igual a los de al lado salvo en contadores).
- [ ] La cámara se mueve (zoom o paneo) y los cortes llevan transición.
- [ ] Sin mascota ni robot (pedido de Lucas): el protagonismo es de los gráficos, las escenas 3D y el texto.
- [ ] Tipografía del sistema: kicker mono, frase serif y título condensado. Máximo 2 líneas de frase en pantalla.
- [ ] Márgenes seguros: nada importante en el 8 % de arriba ni en el 20 % de abajo (salvo Fito y la fuente).

**Sonido**
- [ ] La voz se entiende, va sincronizada con el texto en pantalla y no se corta entre escenas.
- [ ] La música queda debajo de la voz (volumen de 0,15 a 0,25) y hay efectos en cortes y stickers.

**Contenido**
- [ ] Cada cifra tiene fuente (al pie) y se verificó con nuestras fórmulas.
- [ ] Dura entre 20 y 40 s y tiene una sola idea.
- [ ] El CTA es concreto (palabra clave o guardar).

**Comparación**
- [ ] Puesto al lado de los cuadros de referencia (`videos/referencias/`), ¿se ve al mismo nivel? Si no, anotar la brecha y otra ronda.

## Estándar visual obligatorio: 3D (desde 2026-12-07)
Lucas aprobó el estilo del reel de sueldo neto en 3D. Desde ahora todo video se hace así:
- Escenas 3D reales con `@remotion/three` (ver `videos/_motor/src/reel3d.tsx`):
  - `Mundo` (luces, sombras, niebla, fondo papel)
  - `Cam` (cámara que viaja en cada escena)
  - `Billete3D`, `Moneda`
  - `Texto3D` (números y titulares extruidos con fuente Impact)
- Cada escena tiene al menos un objeto 3D del tema que se mueve con la voz: cae, se corta, se apila o vuela. Nunca una escena solo con texto.
- La cifra clave de cada video va como `Texto3D` extruido, no como texto plano.
- Voz: ElevenLabs, Fernando (`voces.json`). Si falta `ELEVENLABS_API_KEY`, se usa edge-tts.
- Render: `npx remotion render src/index.tsx <Comp> out.mp4 --gl=angle`.
- Revisión: mínimo 3 rondas de hojas de frames antes de subir.
- Pendiente técnico: profundidad de campo y brillo (bloom) con `@react-three/postprocessing`. Hoy deja la escena vacía en el render; investigarlo antes de usarlo.
- Ideas: elegir de `investigacion/ideas-videos.md`. Gancho fuerte en el primer segundo; temas que no enganchan, como "sueldo neto" a secas, se descartan.
## Referencia principal = reel @_mati.alvez (desde 2026-12-07)
Estilo 'noche': usar componentes de videos/_motor/src/noche.tsx, voz con vozts.mjs (subtítulos por palabra), personas/personajes en el medio y nunca al inicio. Tabla completa: investigacion/comparacion-referencia.md. Ejemplo: CafeNoche (src/cafenoche.tsx).


## NUEVA referencia principal = reel @matheus.borges (desde 2026-12-07)
Reemplaza a @_mati.alvez. Estilo 'brasa': videos/_motor/src/brasa.tsx (Cuarto 3D fijo, PanelB con borde naranja, SubArriba, Etiqueta, Sello, Marca, Personaje solo en el medio). Guion en primera persona con arco temporal y gancho 'Si vos…, yo…'. Todo el detalle: investigacion/estilo-referencia-2.md. Sistema de agentes propuesto (pendiente de aprobación de Lucas): investigacion/sistema-referencia.md.


## Colores (desde 2026-12-07)
No más naranja/crema. Se mantiene la estructura de @matheus.borges pero con paleta propia: Plata clara = 'billete' (verde dinero + amarillo), alternativa 'electrico' (azul + amarillo); FitCuenta = 'pulso' (magenta + cian). Composición: CafeBrasa con prop paleta (usarPaleta). Palabra clave en caja rellena del color 'resalta'. Reglas y fuentes: investigacion/colores-y-atencion.md.


## Sin marca de agua ni etiqueta abajo (pedido de Lucas, 2026-12-07)
- NO watermark/brand chip ("Guita fácil") over the video: the account already shows it.
- NO label pill at the bottom (e.g. "NUNCA HICISTE LA CUENTA", "TOCÁ ABAJO ↓"): the bottom strip is covered by the caption and the network's buttons.
- The text on screen is just the subtitles at the top + panels/figures in the middle.
