# Método de videos (v3, 2026-12-06)

Estándar sacado de 3 reels de referencia hechos con Claude que mandó Lucas, mirados cuadro por cuadro (capturas en distintos segundos de cada uno). Todo video de Fito tiene que estar a este nivel. Los frames están descriptos en `videos/referencias/`.

## 1. Las referencias
| | R1 @_mati.alvez | R2 @bigshortmedia | R3 @martivegara.yt |
|---|---|---|---|
| Link | instagram.com/reel/DfgGgj7NEIQ | instagram.com/reel/DfAYF1wtJU2 | instagram.com/reel/DfIVkkcBGE6 |
| Resultado | ~1,7 mil likes, 1,8 mil comentarios | ~42 mil likes | ~45 mil likes |
| Duración | 50 s | 50 s | 60 s |
| Tema | Su «motor de contenido» con Claude Code | Estructura de guion para vender (gancho, cuerpo, bucle, CTA) | Cómo hacer videos animados con Claude, en 7 pasos |
| Mundo visual | Oscuro con bokeh y grilla en perspectiva, ventanas Mac, personajes 3D | **Escena 3D real**: montaña rusa con neón al atardecer y la cámara viajando en primera persona. El recorrido es la metáfora del guion y cierra con un mapa de las estaciones | **Editorial de papel**: fondo crema con grano, collage de recortes (celulares, polaroids, capturas reales de Claude y Finder), stickers rojos, presentador 3D tipo Pixar abajo a la derecha todo el tiempo |
| Tipografía | Sans blanca, subtítulos de 1-3 palabras | Sans fina con la palabra clave en negrita, arriba | Kicker monoespaciado «// paso 3 · la carpeta», frase serif itálica con la clave en rojo, títulos condensados en mayúscula con subrayado de marcador |
| Movimiento | Entradas con resorte, separadores «01» | Cámara en movimiento continuo, nunca quieta | Stickers que entran de golpe, zoom lento, todo flota un poco |
| Sonido | Voz propia y música | Voz y música | Voz y música en tendencia («SEVERVision») |
| CTA | «Comentá MOTOR» | «Comentá VENDER» y tutorial por DM | Prompt gratis en la bio, «guardalo y mandáselo a…» |

**Qué tienen en común (la fórmula):**
1. **Un mundo visual propio y coherente** de principio a fin (no son pantallas sueltas).
2. **Un presentador o una metáfora** que guía (personaje 3D, la montaña rusa).
3. **Profundidad:** capas, sombras reales, perspectiva y cámara que se mueve. Nada plano ni quieto.
4. **Texto en pantalla sincronizado con la voz**, palabra por palabra, con la palabra clave destacada.
5. **Densidad:** de 3 a 6 elementos por cuadro y algo nuevo cada 1-2 s.
6. **Voz humana o natural, música y efectos** (whoosh en cortes, pop en stickers).
7. **CTA de palabra clave** («Comentá X») que dispara los comentarios.

## 2. Comparación con nuestros videos
| Criterio | v1 (15 s) | v2 (21 s) | v3 actual (31 s) | Referencias |
|---|---|---|---|---|
| Gancho | Texto plano | Contador | Billete de $1.000.000 que se tacha y «830 MIL» de golpe | Imagen y promesa en menos de 1 s |
| Mundo visual | Fondo gris | Oscuro con partículas | Papel editorial con grano y viñeta | Mundo propio |
| Profundidad / 3D | Nada | Poca | Tarjetas con perspectiva y sombra, flotando | 3D real (R2) o collage con sombras (R3) |
| Tipografía | Del sistema | Sans | Mono + serif itálica + condensada, subrayado de marcador | Igual que R3 |
| Presentador | Fito chiquito y plano | Fito chiquito | Fito grande con volumen, parpadea, habla y gesticula | Personaje 3D grande |
| Cámara | Quieta | Quieta | Zoom lento continuo y cortes con desenfoque de movimiento | Movimiento continuo |
| Ritmo | 3 s por plano | 2 s | 1-2 s (filas, stickers, contadores) | 1-2 s |
| Sonido | Mudo | Mudo | Voz es-AR (Tomás), música propia, whoosh, pop y stamp | Voz, música y efectos |
| CTA | «Guardalo» | «Link en la bio» | «Comentá SUELDO» con caja de comentario animada | Comentá X |
| Brecha que queda | | | Fito es 2D con sombreado (no un 3D real), la música es sintetizada y simple, y no hay escenas 3D con cámara (R2) | |

## 3. Próximas mejoras del motor (en orden)
1. **Escenas 3D reales** con `@remotion/three` (React Three Fiber): cámara que viaja, luces y bloom, para videos tipo R2.
2. **Fito 3D**: modelo glTF simple (cabeza, ojos y antena) animado en three.js.
3. **Música:** banco de pistas libres de derechos (YouTube Audio Library o Pixabay Music, con licencia anotada) en lugar de la sintetizada.
4. **Desenfoque de movimiento** real con `@remotion/motion-blur` en los whips.
5. **Respuesta automática por DM** para el CTA de palabra clave (ManyChat) cuando existan las cuentas.

## 4. Señales de las plataformas (siguen vigentes)
- YouTube Shorts: «cuántos eligieron verlo» frente a los que deslizan. Desde el 1/10/2026 se premia lo original.
- Instagram (Mosseri): tiempo de visualización, likes por alcance y **envíos por alcance**.
- Cuentas por tema: «Plata clara» y FitCuenta.
