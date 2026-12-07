# Referencia principal: reel @_mati.alvez ("motor de contenido")

The café reel was remade copying this reel's structure and visual language, not its content or brand.

| Point | Reference (@_mati.alvez) | Our previous café reel | New café reel (CafeNoche) |
|---|---|---|---|
| Hook | Strong claim in the first second, a big number or promise | 3D bills over a beige background | Ticket "Café + Medialuna $5.000" plus the pill "¡$1.825.000 al año!" |
| Structure | Hook → explanation in steps → turn → CTA | Linear count | gancho → año → cuenta → total → 10 años → giro → CTA |
| People | Characters in the middle of the video, never opening it alone | Person at the start (rejected) | Voxel people are secondary in the hook; the crowd appears at the turn, in the middle |
| Background | Black, perspective grid, bokeh | Light beige | Black, moving grid, bokeh, confetti |
| Windows | Dark app cards that float | None | Panel: ticket, calendar, bars, share list |
| Typography | Bold sans + spaced uppercase kickers | Extruded Impact | Inter bold + spaced kickers + Anton pills + white/orange 3D number |
| Subtitles | 1–2 words, key word in serif italic inside a box | Whole lines | Word-timed chunks (vozts.mjs); key word in a navy box with corner handles |
| Rhythm | A change every ~1–2 s | Long scenes | 7 scenes in 28 s, with entry springs |
| Camera | Depth and soft rotation | 3D orbit | rotateX on panels, float, 3D number |
| Sound | Whoosh and pop on every change + background music | Music only | Whoosh, pop and stamp per scene + music at 0.18 |
| Voice | Close, fast | Fernando | Fernando (ElevenLabs), speed 1.1 |
| CTA | "Share it / save it" with UI | Text | "Enviar a" list with "Enviado ✓" plus the "Guardado" badge |

Mandatory rule: every new reel uses `videos/_motor/src/noche.tsx` (FondoNoche, Subtitulos, Panel, Kicker, Pill, Numero, Gente) and `vozts.mjs` for the voice and subtitles. People or characters go in the middle, never at the start.
