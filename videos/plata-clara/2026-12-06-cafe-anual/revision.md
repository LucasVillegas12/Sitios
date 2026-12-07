# Revisión: reel del café anual (Cafe3D)

Método: render de prueba a 1/4, un cuadro por segundo, hoja de contacto (composición `Hoja` del motor) y checklist de `investigacion/plan-produccion-videos.md`.

## Ronda 1
Lo que falló:
- El aro rojo de la taza estaba parado (parecía una canasta) y en la escena 3 tapaba el «$5.000».
- Las cifras 3D quedaban detrás de la torre de fajos (16-20 s).
- Había cortes en los bordes: la taza y la medialuna (11 s y 25-28 s), el ticket (28 s) y los billetes del gancho, que caían fuera de cuadro.
- En el CTA las tres tazas caían recién al final: a los 30-31 s no se veían.
- A los 21 s había pocos elementos: las torres arrancaban tarde.
- El pie de fuente (2 líneas) pisaba el número de escena.

Correcciones:
- El aro pasa a ser una franja roja horizontal y el vapor es más chico.
- Las cifras se dibujan cerca de la cámara (`Cifra`, a 6 unidades y sin sombra), así nada las tapa ni proyecta sombras de texto en el piso.
- Encuadres nuevos con la cámara más lejos. En el gancho, detrás de la taza se apila una torre de fajos y caen billetes de fondo.
- En la escena 3, la taza y la medialuna desaparecen cuando se abre la grilla de 365 tazas.
- En el CTA, las tazas caen desde el arranque, son más chicas y quedan entre el título y la hoja de «Enviar».
- Las torres de los 10 años arrancan antes. El número de escena sube a 150 px del borde.

## Ronda 2
Lo que falló:
- La grilla de 365 tazas subía hasta el encabezado (14-15 s) y le restaba lectura a la frase. A los 2-3 s pasaba lo mismo con los billetes del gancho.
- El café se veía hundido en la taza: desde arriba parecía una taza vacía con un punto marrón.
- El sticker «café + medialuna» tapaba la medialuna (11-12 s).
- En el giro (25-27 s), las monedas quedaban cortadas a la izquierda y la mitad de arriba estaba vacía hasta que entraba el ticket.
- A los 6 s («No hoy.») había poco que mirar.
- El sticker «3 por día» quedaba pegado al subrayado de «Mandáselo».

Correcciones:
- `Velo`: degradé de papel detrás del encabezado en todas las escenas. Las cifras 3D bajan un poco para no quedar debajo del velo.
- El nivel del café sube casi al borde, con la crema bien visible.
- Los stickers se mueven a zonas libres. El ticket entra al principio del giro y las monedas pasan al costado derecho, sin cortes.
- En la escena 2 se suman el sticker «no hoy» (con pop) y el contador de días desde el arranque. La cifra 3D del gancho entra en el cuadro 2.

## Ronda 3
Lo que falló:
- Las monedas del giro todavía se cortaban apenas en el borde derecho (28-29 s).
- En el CTA, el texto en pantalla iba atrasado respecto de la voz: repartía las palabras sobre la escena entera, cola de 1,5 s incluida.
- Las sombras de los billetes que vuelan de fondo se veían como manchas grises flotando (gancho y CTA). Lo confirmé con cuadros a media resolución (cuadros 20, 450 y 850).

Correcciones:
- Las monedas se acercan al centro.
- El encabezado del CTA usa la duración de la voz.
- `PisoChico`: en el gancho y el CTA, el piso que recibe sombras cubre solo la zona de los objetos.
- Verificado a media resolución: la cifra «$1.825.000» ya se ve en el cuadro 20 (0,67 s).

## Ronda 4 (render final a 1080×1920)
Lo que falló:
- `silencedetect` encontró silencios de 0,8 a 2 s después de los 24 s: `musica.wav` dura 24 s y el video, 32,8 s.
- Al mirar un cuadro del archivo comprimido apareció otra falla: el arranque de la escena de los 10 años (19,2-19,8 s) quedaba vacío, porque las primeras torres nacían fuera de cuadro.

Correcciones:
- La música va en loop, con fundido en el último segundo. Sin silencios de más de 0,6 s por debajo de -35 dB.
- La escena de los 10 años arranca con la cámara más centrada y las torres a medio armar.
- Hoja aparte con el cuadro +9 de cada una de las 7 escenas: ninguna arranca vacía.

## Ronda 5 (confirmación sobre el archivo final comprimido)
Hoja de 32 cuadros del mp4 final: todo en orden.

## Checklist final
- [x] Cuadro 0 con algo que mirar (taza, fajos, billetes).
- [x] La cifra se ve a los 0,67 s y se oye antes de 2,5 s.
- [x] Hay de 3 a 6 elementos por cuadro, sin cortes ni encimados importantes.
- [x] Algo cambia o entra cada 1-2 s.
- [x] Cámara 3D en movimiento en todas las escenas y whip con desenfoque en cada corte.
- [x] Sin mascota.
- [x] Tipografía: kicker mono, frase serif (máximo 2 líneas) y títulos condensados. Cifras como Texto3D extruido.
- [x] Márgenes: el encabezado empieza a 170 px y no hay nada importante en el 20 % de abajo, salvo la fuente y el número de escena.
- [x] Voz edge-tts es-AR (Tomás), sincronizada con el texto, sin cortes entre escenas.
- [x] Música a 0,2 en loop. Whoosh en cada corte, pop en los stickers, stamp en las cifras y tick en las tazas.
- [x] Cifras con fuente al pie y verificadas: 5.000 × 365 = 1.825.000; × 10 = 18.250.000; 3 × 5.000 × 365 = 5.475.000.
- [x] Dura 32,8 s y tiene una sola idea.
- [x] CTA concreto: «Guardalo y mandáselo a quien toma tres por día», con la hoja de «Enviar» animada.
- [x] Comparación con las referencias: está al nivel del reel 3D de sueldo neto que aprobó Lucas. Tiene un mundo propio, 3D real con cámara, densidad y CTA.

Brechas que quedan (son del motor, no de este video):
- Falta brillo (bloom) y profundidad de campo: sigue pendiente `@react-three/postprocessing`.
- La música sigue siendo sintetizada.
- La voz es edge-tts porque en esta corrida no estaba `ELEVENLABS_API_KEY`.
