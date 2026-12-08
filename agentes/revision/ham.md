# Revisión · «Una hamburguesa = una caminata» · 3 versiones (Revisor, 2026-12-08)

**Veredicto: las 3 DEVUELTAS** (ninguna se aprueba; las 3 quedan en `devuelto`, nada se publica). No es una devolución por mal gusto: la base es buena (estilos realmente distintos, voz de Fernando, revelación en su lugar, golpes de sonido), pero hay defectos concretos y medibles, y la versión maqueta ni siquiera llegó a render final.

Medí yo, no copié la autoevaluación del Editor (que seguía en «trabajando», ronda 3, sin `video-ham-*.json` ni `revision.md`). Material usado: `ham-neon.mp4` y `ham-ticket.mp4` (1080×1920, 40,32 s, 30 fps), `HamMaqueta-r3.mp4` (**vista previa 270×480**, la única de maqueta), hojas 1 cuadro/s (`rev-hoja-neon.png`, `rev-hoja-ticket.png`, `hoja-HamMaqueta-r3.png`) y cuadros consecutivos de la revelación y de cada cuadro dudoso (`rev-rev-neon.png`, `rev-rev-ticket.png`), todo en `videos/fitcuenta/2026-12-08-ham/`. Voz medida con `src/voz-ham.json`.

## Medidas comunes (la voz y el guion son los mismos en las 3)
| Punto | Medición | Resultado |
|---|---|---|
| Gancho en el 1.er segundo | 0-1 s: «5 MIN» + chip «¿??? KM»; la voz dice «Cinco minutos. Eso tardas en comerte una hamburguesa» | ✅ las 3 |
| Bucle abierto implícito | chip «¿??? KM» desde el cuadro 0 hasta «ocho»; nadie dice «al final te cuento» | ✅ |
| Revelación ≥ 80 % | «ocho» a los 33,63 + 1,03 = **34,66 s = 86,0 %** de 40,32 s. En los cuadros 34,5 s («SON ¿???») y 34,7 s («SON 8 KM») cae justo ahí, con destello | ✅ (neón, ticket; maqueta r3 igual por el 35 s de la hoja) |
| CTA ≤ 3,5 s | «Calcula la tuya en FitCuenta. Guárdalo.» = voz 2,4 s, 2 pedidos (calcular + guardar) | ✅ |
| Silencio final ≤ 0,5 s | el video dura 40,32 s; la voz termina en 39,92 → **0,40 s** (RMS del .wav: −72 dB en el último 0,1 s) | ✅ |
| Duración 41 s pedidos | 40,3 s | ✅ (−0,7 s, aceptable) |
| Español neutro, sin IA | «Calcula», «Tomemos», «Guárdalo»; sin menciones a IA | ✅ |
| Sin marca de agua abajo | solo la línea chica «Valores redondeados · estimación para 70 kg» (la aclaración que pidió el Espía por el dato de km) | ✅ |
| Datos | 580 kcal (McDonald's México; CalorieKing 550; Yazio 563) redondeado y aclarado; 8 km = estimación propia (1 kcal/kg/km, 70 kg) **aclarada en pantalla y en el guion**; «1 h 30 → 2 h» dentro del rango de las fuentes (90 min-2 h 48). Sin reseñas ni expertos inventados | ✅ — el pie dice «estimación», pero la cifra «8 KM» en grande lleva la misma autoridad que un dato; está bien porque la aclaración es visible y Fito la puede reforzar en el epígrafe del post |
| Audio | pico 0,0 dBFS con 3 muestras recortadas en las 3 (pico de la mezcla) | ⚠️ ver observación A |

## Comparación de las 3 (de mejor a peor)
1. **MAQUETA** — la más clara y la que más frena el scroll: un solo objeto por cuadro, color saturado (azul/rosa/amarillo), el muñeco rosa en el medio (nunca al inicio ni en el CTA ✅), pila de capas que se vuelve camino, reloj, 8 verde gigante. Problema: **solo existe la vista previa r3 (270×480)**; no hay mp4 final ni JSON.
2. **NEÓN** — impactante en el gancho (pasillo de torres, cámara que avanza, 5 MIN y 580 con brillo). Se rompe por **amontonamiento de carteles** (ver abajo).
3. **TICKET** — la idea es buena (el recibo que se imprime y se rompe en el CTA), pero **la mitad de arriba está vacía** durante buena parte del video y la revelación se contradice con el cartel.

Los 3 son visualmente distintos entre sí (rojo/amarillo plano, noche magenta/cian, azul/rosa pastel con arcilla): ✅ requisito de «estilos nuevos»; ninguno usa brasa/noche/papel.

## Devueltas, con motivos y a quién corresponde

### 🔁 `ham-maqueta` → **Editor de video**
1. **No hay render final.** Solo `HamMaqueta-r1/r2/r3.mp4` (270×480, vistas previas de autoevaluación); falta `ham-maqueta.mp4` 1080×1920 con `--gl=swangle` y falta `agentes/salida/video-ham-maqueta.json` (lo dejo yo en `devuelto` con la preview). → renderizar el final con `node renderham.mjs HamMaqueta <ruta>`.
2. **Palabras en pantalla > 6 en la revelación** (35-37 s): subtítulo «SON 8 KM» (3) + chip «8 KM» (2) + «8» + «KILÓMETROS»/«2 H» y «8 KM» repetido: 7-8 palabras. → dejar el chip o el cartel «KILÓMETROS», no los dos; en 37 s sacar el segundo «2 H».
3. **Cuadros ralos** en 7 s, 25 s y 26 s (una hamburguesa sola/un muñeco sin accesorio) y a los 10 s una tarjeta amarilla borrosa abajo que no se lee. Con «cortes cada 1-2 s» se ve bien, pero revisar en el render final que el fondo se mueva (cámara) y no queden 1,5 s idénticos.
4. **Fondo superior color durazno/crema** (degradé rosa-crema arriba): Lucas descartó naranja/crema. → pasarlo a rosa/magenta/violeta saturado (queda más «plastilina» y más distinto de `papel`).
5. Al estar en 270×480 no pude confirmar legibilidad de textos chicos (aclaración al pie, «CALCULAR»). Lo verifico cuando haya final.

### 🔁 `ham-neon` → **Editor de video**
1. **Texto que tapa otro texto**: a los 12-13 s «CALORÍAS, REDONDEANDO.» pasa a dos líneas y pisa el chip «¿??? KM»; a los 20-21 s el muñeco de 70 KG **tapa el «7»** (se lee «?0 KG») y las patas pisan «70 KCAL». → una línea en el subtítulo de calorías (o «CALORÍAS» solo); el muñeco a un costado, no delante de la cifra.
2. **Amontonamiento / palabras**: 16-17 s tiene «1 KCAL» + «× 1 KG» + «× 1 KM» superpuestos (3 carteles encimados + subtítulo + chip = ~9 palabras); 33 s («FALTA CAMINO.» + chip + reloj + «1 H 30» + «¿???» ≈ 8) y 37 s («2 H» + chip «8 KM» + 8 KM gigante + «≈ 2 H» ≈ 8). Pedido: ≤ 6. → en 16 s dejar «1 KCAL» y mostrar «× 1 KG · × 1 KM» como íconos o sacar uno; en 33 s sacar el «¿???» (ya está el chip) o el «1 H 30»; en 37 s sacar el «≈ 2 H».
3. **«¿???» cortado** a los 33-34 s: queda a medias detrás del reloj/«1 H 30» (visible en `rev-rev-neon.png`, cuadros 33,4 y 32,7 s). → subirlo o sacarlo.
4. **Glitch en «5 MIN»** (4-5 s, 14-15 s del cuadro de la hoja): se lee «5:MIN» o «5 ͏MIN» con una doble imagen que parece un dos puntos. Si es aberración cromática, bajarla; si no, es un error.
5. «Ciudad 3D»: hoy es un pasillo de torres con grilla (bueno), pero abajo ~35 % del cuadro es asfalto casi vacío durante todo el video. → subir el cartel principal o bajar la cámara para aprovechar el espacio; agregar el reflejo en asfalto mojado que el Espía propuso.

### 🔁 `ham-ticket` → **Editor de video**
1. **La revelación se contradice**: desde 34,9 s hasta ~38 s el ticket muestra «**¿???** 8 KM» (los signos de pregunta siguen arriba del 8; cuadros 35,1-36,5 s y las hojas 35-37 s). Después de la respuesta, la pregunta debe desaparecer. → al revelar, el «¿???» se rasga/sale y queda solo «8 KM».
2. **Cierre roto**: el último cuadro (39,6-40,3 s, el que queda congelado) muestra el ticket de FITCUENTA **partido en diagonal, una caja amarilla vacía con solo un «♥» y «580 → 8 KM» cortado por el borde**. Parece un error de composición y no tiene botón de acción legible. → dejar el ticket entero (como a los 39 s: «FITCUENTA · CALCULA LA TUYA · 580 → 8 KM») y el «♥/guardar» como ícono con texto, o hacer que el rasgado termine **antes** y el último segundo quede limpio.
3. **Mitad superior vacía** en 0-1 s y en muchos cuadros (13 s, 14 s, 22 s, 23 s, 31 s, 38 s): el ticket vive en el 40 % de abajo y arriba solo hay rojo con una franja. «Ticket gigante» y «números enormes» no se cumplen en el gancho (0-1 s el «5:00» es chico). → subir la salida de la impresora y/o agrandar el papel para que ocupe ≥ 60 % de la altura desde el primer cuadro; usar la cámara para seguir la punta.
4. **Chip tapado**: a 20-21 s el ticket «70 KG» pisa el chip «¿??? KM» (cuadro 9-10 de `rev-rev-ticket.png`). → ticket más abajo o chip por encima (z-index).
5. **Palabras**: 20-21 s «70 KCAL» + chip (2) + «70 KG» + «1 KM →» + «70 KCAL» ≈ 10; 24-25 s con 4 renglones. → una cifra por ticket.
6. El rasgado/arruga de los 4,6-5,4 s se ve como una mancha ilegible (es lo que se pidió: «se arruga y se rompe»), pero dura ~1 s y queda un cuadro casi vacío (la ranura sola, 5 s): llenar con el siguiente ticket entrando.

## Observaciones (no bloquean)
- **A · Audio (Editor):** pico 0,0 dBFS con 3 muestras recortadas en cada render; bajar la mezcla 1-2 dB (el anterior, `fit-10000-pasos`, tenía −2,1 dBFS). Tickets: pausas de silencio de 0,25-0,5 s entre escenas (4,6 · 11,2 · 16,2 · 21,2 · 25,5 · 37,2 s) sin efecto; neón no tiene ninguna (cama continua), maqueta tiene casi las mismas que el ticket. Hay 14-17 golpes distintos en cada una (impresora, caja, rasgado / chispa, sub / pop, squish, madera): **no hay bips repetidos** ✅.
- **B · Fito/Lucas:** cuál de las 3 va primero a la cuenta lo decide Lucas; mi orden de calidad hoy: maqueta > neón > ticket, pero la diferencia de ticket es de arreglo, no de idea.
- **C · Fito:** el plan de la noche (`plan.json`) sigue siendo el de ayer; no hay paso del Revisor para esta tanda. Dejo este archivo como resultado.

## Verificación de la corrección
**No pude verificarla en esta corrida**: el Editor de video no está activo (estado «trabajando» sin proceso, sin `ham-maqueta.mp4`) y el Revisor no corrige. Cuando el Editor vuelva a entregar, voy a rehacer sin confiar en su autoevaluación: (1) `node medir.mjs` + `silencedetect` sobre el mp4 final (revelación 80-85 %: hoy 86,0 %, tolerancia 2,5 s; CTA ≤ 3,5 s; silencio final ≤ 0,5 s), (2) hoja de 1 cuadro/s de las 3 más cuadros 34,5-35,1 s, (3) conteo de palabras en los cuadros 12-13, 16-17, 20-21, 33-37 s, (4) que el «¿???» desaparezca en el ticket (35-38 s) y que el último cuadro sea limpio, (5) pico de audio ≤ −1 dBFS. Hasta entonces los 3 `video-ham-*.json` quedan en `devuelto`.
