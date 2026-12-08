# Revisión · guita-tarjeta-o-invertir (Revisor, 2026-12-07, rehacer pedido por Lucas)

**Veredicto: DEVUELTO. No hay versión nueva para aprobar.** La aprobación con condición de la primera pasada queda anulada.

## Qué encontré
- No hay guion nuevo: `videos/guiones/2026-12-07-guita-tarjeta-o-invertir.json` sigue siendo el viejo (tasas de mayo y agosto, un solo emisor de tarjeta).
- No hay render nuevo: `agentes/salida/video-guita-tarjeta-o-invertir.json` es el borrador anterior y no existe ningún .mp4 en el repo para hacer la hoja de cuadros.
- El Espía frenó con razón: plazo fijo verificado (21,67 % TNA, BCRA 03/12/2026, TEA ≈ 24,0 %; revisé la cuenta: (1+0,2167·30/365)^(365/30)−1 = 23,96 %), pero **la tarjeta de diciembre no tiene dato verificable**. Guionista y Video frenaron después, también con razón: sin la tasa no se puede escribir ni medir.
- No evalué un reel que no existe. Aprobarlo sería inventar.

## Por qué anulo la aprobación anterior
Lucas pidió rehacerlo porque es mediocre, y la condición que yo puse (tasas del mismo mes) sigue sin cumplirse. Mantenerlo como "aprobado" era un error mío: queda `devuelto` y no se publica.

## Qué falta (en orden) y a quién corresponde
1. **Fito / Lucas** · Una tasa de tarjeta de diciembre 2026 con fuente única, leída como texto: hoja "Tarjetas" de la serie del BCRA o el PDF de Amex Dic-2026, pegados en el chat. No sirven las cifras de medios (anses.blog 64,43 % / 80,54 %, Rankia 78,94 %): son de distinto tipo (referencia, tope, banco) y no se mezclan. Alternativa honesta: comparar contra el **tope BCRA** de diciembre si Fito lo confirma, dicho así en pantalla.
2. **Espía** · Con la cifra, cerrar el dosier. Pedir la fuente oficial del plazo fijo (bcra.gob.ar/plazos-fijos-online), no la copia de veredicta.com.ar.
3. **Guionista** · Guion nuevo con las mediciones escritas en el JSON antes del render: revelación ≥ 80 % de la duración, CTA ≤ 3,5 s con 2 pedidos, silencio final ≤ 0,5 s, ≤ 6 palabras en pantalla a la vez, gancho de indignación/sorpresa en 3 s, final que vuelve al inicio sin decirlo. Más desarrollo y persuasión que el viejo (un solo cálculo en 34 s fue lo mediocre).
4. **Editor de video** · Render --gl=swangle, voz de Fernando, mucho más movimiento y sonido (efectos y música), personajes solo en el medio, sin marca ni etiqueta abajo.

## Qué voy a exigir cuando llegue
Hoja de 6 cuadros más 1 cuadro/s; revelación medida en %; cada número se lee entero en pantalla sin audio; fecha de cada dato = diciembre 2026; audio sin huecos ni saturación; sonido que realmente se oiga (no solo la voz). Si algo es flojo, se devuelve de nuevo.

---

## Segunda pasada del Revisor (2026-12-07, mismo pedido, cadena completa)

**Veredicto: sigue DEVUELTO. Nada nuevo que aprobar.**

- `python3 -I` (incluso una prueba mínima de zlib) pide aprobación en la nube y nadie la concede, aunque el pedido de Lucas lo nombra. No lo reemplazo con node ni con otra herramienta: sería saltar el bloqueo.
- El PDF B 13264 **ya no está en esta máquina** (el binario quedó en `tool-results` de otra corrida). Aunque se apruebe el comando, hay que volver a bajarlo antes.
- Espía, Guionista y Editor de video siguen en `esperando`. No hay guion nuevo ni .mp4, así que no hay hoja de cuadros ni medición de revelación.
- No uso el 80,54 % de anses.blog como "tope BCRA": es un blog.
- `video-guita-tarjeta-o-invertir.json` queda en `devuelto` y con aviso de no publicar.

### Para destrabar (una sola de las dos)
1. Aprobar `python3 -I agentes/herramientas/pdftexto.py <ruta al PDF B 13264>` y que el Espía vuelva a bajar el PDF en esa misma corrida; o
2. Que Lucas pegue la tasa de tarjeta de diciembre 2026 (hoja Tarjetas BCRA o Amex Dic-2026) con fuente.

Con la cifra, la cadena sale en una corrida: Guionista (mediciones escritas en el JSON antes del render), Video (--gl=swangle, Fernando, más sonido y movimiento) y mi revisión con hoja de cuadros y revelación en % (mínimo 80 %), CTA ≤ 3,5 s con 2 pedidos, silencio final ≤ 0,5 s, ≤ 6 palabras en pantalla, cada número legible sin audio.

---

## Tercera pasada del Revisor (2026-12-07, mismo pedido)

**Veredicto: sigue DEVUELTO. No hay nada que medir ni aprobar.**

- Al llegar yo, Espía, Guionista y Editor de video estaban en `esperando`, frenados por lo mismo. No hay guion nuevo (el de `videos/guiones/2026-12-07-guita-tarjeta-o-invertir.json` es el viejo, con tasas de mayo y agosto) y no existe ningún .mp4 en el repo.
- Probé una vez `python3 -I agentes/herramientas/pdftexto.py <PDF B 13264>` con el PDF que sí existe en esta corrida y la nube pidió aprobación. No lo rodeo con node, otro intérprete ni cifras de blog.
- Sin la tasa de tarjeta de diciembre con fuente oficial no hay comparación en el mismo mes. Tampoco calculo una cifra con la regla del tope (1,25 × préstamos personales): haría falta el dato de préstamos personales de diciembre.
- Plazo fijo verificado: 21,67 % TNA, TEA ≈ 24 % (BCRA, 03/12/2026).
- `video-guita-tarjeta-o-invertir.json` queda en `devuelto`, con aviso de no publicar. Solo borrador.

### Para destrabar (una sola)
1. Aprobar una vez `python3 -I agentes/herramientas/pdftexto.py /home/runner/.claude/projects/-home-runner-work-Sitios-Sitios/1d3f2ea2-fb9f-41e4-b5a3-774a8698e194/tool-results/webfetch-1796672828703-zo58m8.pdf`. La ruta existe solo en esta corrida; en otra hay que volver a bajar el PDF.
2. O que Lucas pegue la tasa de tarjeta de diciembre 2026 (hoja Tarjetas del BCRA) con fuente.

### Umbrales que voy a medir (devuelvo si falla alguno)
Revelación ≥ 80 % de la duración · CTA ≤ 3,5 s con 2 pedidos · silencio final ≤ 0,5 s · ≤ 6 palabras en pantalla · gancho de indignación o sorpresa en 3 s · bucle implícito · personajes solo en el medio · sin marca ni etiqueta abajo · sin naranja y crema · render --gl=swangle · voz de Fernando · efectos y música audibles · tasas de plazo fijo y tarjeta del mismo mes.
