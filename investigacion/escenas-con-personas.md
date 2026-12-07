# Escenas con personas en los reels

Fecha: 2026-12-07. Pedido de Lucas: integrar a los reels escenas con gente, por ejemplo alguien pidiendo un café.

## 1. ¿Conviene?

Sí, como apertura y como "momento identificable". No conviene como reemplazo del 3D.

**Datos (son direccionales):**
- Lo que más pesa en la retención es que la imagen sea relevante, no el tipo de toma. El b-roll genérico o poco relacionado puede bajar la retención (Opus, test controlado).
- Mezclar stock con tomas propias o personalizadas retiene más que usar solo stock: 52–61 % contra 38–45 % según un blog de un proveedor, sin metodología publicada.
- Los gráficos en movimiento rinden cuando muestran el número o el contraste justo cuando se dice (Fotor, Faceless.so). Es lo que ya hace nuestro motor.
- En nichos de plata y salud, el "look IA" se detecta y resta credibilidad (Argil).

**Qué hacen las referencias (bigshortmedia, martivegara):** casi todo es gráfico. Las personas aparecen como situación cotidiana de 1 a 3 segundos para que el espectador se reconozca ("ese soy yo pidiendo el café") y enseguida pasan al dato.

**Conclusión:**
- Una escena humana corta al principio sube la identificación del gancho.
- El dato y la explicación siguen en 3D.
- Regla: como máximo 1 o 2 tomas con personas por reel, de 1 a 3 s cada una, y siempre de la situación concreta del tema.

## 2. Opciones

| Opción | Costo | Calidad / encaje | Licencia comercial | Riesgo |
|---|---|---|---|---|
| **Personas 3D estilizadas propias** (primitivas en three.js, "tipo arcilla") | Gratis, ya hecho en el motor | Combina perfecto con el estilo 3D. Por ahora son simples (cuerpo de cápsula, sin dedos) | Total, es nuestro | Ninguno: no parecen reales, así que no hay valle inquietante ni etiqueta de IA |
| **Stock gratis: Pexels / Pixabay** | Gratis. La API pide una clave (cuenta gratis): 200 pedidos por hora y 20.000 por mes | Video real 4K. Hay que buscar bien: "person ordering coffee", "cafe counter" | Uso comercial libre. La API pide link a Pexels donde se muestre el contenido. No se puede usar para entrenar IA | Bajo. Clips que también usan otros creadores |
| **Stock pago: Storyblocks / Envato Elements** | ~USD 15–30/mes por suscripción | Mejor variedad, menos repetido | Comercial incluido mientras dure la suscripción | Bajo |
| **Video generado por IA: Veo 3.1, Kling 3, Hailuo / MiniMax, Runway** | ~USD 0,25–2 por clip de 5 s según modelo y calidad (Veo Lite ~0,25; Veo Fast con audio ~0,75; Kling ~0,35–0,75; Hailuo ~0,25–0,65) | Muy buena en planos cortos. Manos y caras mejoraron, pero cuesta mantener el mismo personaje entre tomas | Comercial en planes pagos (Runway Standard, Kling Pro, Veo pago) | Instagram baja el alcance del contenido IA realista que no se declara. Con la etiqueta declarada no lo penaliza, pero en finanzas resta credibilidad |
| **Personajes 3D con animación: Mixamo + three.js, Ready Player Me** | Gratis con cuenta de Adobe o RPM | Personas 3D animadas (caminar, saludar) en formato glTF. Más realistas que las nuestras | Mixamo permite uso comercial | Medio: hay que descargar modelos y ajustar el estilo. RPM cambió su servicio para empresas: verificar antes |

## 3. Riesgos

- **Valle inquietante:** caras casi reales pero no del todo generan rechazo. Las personas estilizadas (las nuestras) o los videos reales lo evitan. La IA realista lo arriesga.
- **Etiquetas de IA:** Instagram aplica "Info de IA" automáticamente y desde diciembre de 2026 deja de recomendar el contenido IA realista no declarado, con riesgo para todo el perfil si se repite (TechCrunch, 02/12/2026). Si usamos IA realista, hay que declararla siempre. Sobre TikTok no encontré datos nuevos en esta búsqueda; históricamente también pide etiquetar.
- **Derechos de imagen:** el stock de Pexels/Pixabay viene con permiso de la persona (model release) en la mayoría de los clips, pero no está garantizado. No usar clips donde la persona quede ridiculizada ni con marcas o logos visibles.

## 4. Recomendación

1. **Ya mismo:** personas 3D estilizadas propias para la escena de apertura. Prototipo hecho: `videos/_motor/src/barra.tsx` (el cliente que pide "¡un cortado, por favor!" en la barra, con otra voz de ElevenLabs).
2. **Siguiente:** clips reales de Pexels de 1 a 3 s para las situaciones cotidianas, metidos dentro del mundo 3D. Por ejemplo, el video en un cuadro o pantalla 3D con borde de papel, o a pantalla completa con la misma corrección de color: tono cálido, grano y viñeta del fondo papel. Necesita una clave gratuita de la API de Pexels, que tiene que crear Lucas.
3. **No por ahora:** video IA realista. Cuesta plata por clip, arriesga la etiqueta y la credibilidad en finanzas, y no mantiene al mismo personaje. Se puede revisar más adelante para tomas sin caras (manos, objetos).

**Cómo entra en el motor:**
- `Persona` (en `barra.tsx`) queda como pieza reutilizable para cualquier reel.
- Para el stock: un componente `ClipReal`, con `OffthreadVideo` y filtro CSS (sepia leve, contraste, grano encima), de 1 a 3 s, con whoosh de entrada y salida.

## Prueba

En Reels de Fito quedaron dos versiones para comparar:
- el café original;
- el café con la escena de la barra al principio ("Café: con persona").

## Fuentes
- [Opus: ¿el b-roll aumenta el tiempo de visualización?](https://www.opus.pro/blog/does-b-roll-increase-watch-time)
- [Virvid: Runway vs stock para b-roll](https://virvid.ai/blog/runway-vs-stock-footage-faceless-broll-2026)
- [Fotor: ¿hacen falta motion graphics?](https://www.fotor.com/blog/do-you-actually-need-motion-graphics/)
- [Faceless.so: ideas de b-roll](https://faceless.so/blog/15-b-roll-ideas-for-faceless-videos-that-retain)
- [Argil: reels sin cara](https://argil.ai/blog/faceless-reels-7-methods-to-create-viral-content-without-showing-your-face)
- [TechCrunch: Instagram y el contenido IA no declarado](https://techcrunch.com/2026/12/02/instagram-cracks-down-on-undisclosed-realistic-ai-generated-content/)
- [Metricool: nueva regla de etiqueta IA de Instagram](https://metricool.com/instagrams-new-ai-label/)
- [Invideo: precios de modelos de video IA](https://invideo.io/blog/ai-video-model-pricing)
- [Pexels: límites de la API](https://help.pexels.com/hc/en-us/articles/900005852323)
- [Pexels: documentación de la API](https://www.pexels.com/api/documentation/?language=javascript)
