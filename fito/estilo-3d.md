# Estilo de video 3D (Lucas, 8/12/2026, reemplaza a las plantillas 2D)

Lucas: "quiero algo más en 3D, que llame la atención, que hable con emoción, que la gente quiera ver hasta el final sin ser tan directo, todo animado y re bien hecho". El tiempo de render no importa (el repo es público: minutos de Actions gratis); importa la calidad.

## Cómo se hace
- Blender (Cycles) en GitHub Actions, sin límite de tiempo: el render se parte en muchos trabajos en paralelo (máx. 6 h cada uno).
- Modelos, texturas y luces de Poly Haven (CC0, gratis, uso comercial). Nunca modelos con derechos.
- Escenas reutilizables del kit `fito/blender/` (cada escena: un set 3D, una cámara que se mueve siempre, luz cinematográfica, profundidad de campo).
- Remotion arma encima: subtítulos, voz, música y transiciones.

## Guion (retención sin ser directo)
- Empezar EN medio de la acción o con una imagen rara; nunca "hoy te voy a contar".
- Bucle abierto en los primeros 3 s: una pregunta o un misterio que solo se responde al final. Ir abriendo bucles chicos y cerrándolos, sin cerrar el grande.
- Contar como historia (alguien, algo que pasa, un giro), no como lista de datos. El dato llega como sorpresa.
- Un giro a los 2/3 del video. La revelación en el último 15%.
- 25-40 s. El final engancha con el principio (loop) para que se vuelva a ver.
- Nada de "seguime", "dale like", ni la marca en la voz.

## Voz con emoción
- Modelo ElevenLabs v3/v4 con etiquetas de audio: [susurra], [curioso], [pausa dramática], [sorprendido], [serio]... (en inglés en el texto: [whispers], [curious], [sighs], [excited]).
- Variar ritmo: lento y bajo en la tensión, rápido en la revelación. Nunca tono de locutor de noticias.

## Imagen
- Algo se mueve SIEMPRE: la cámara nunca está quieta (dolly, órbita, push-in), cambio de plano cada 1,5 a 2,5 s.
- Iluminación de cine: luz principal + contraluz, ambiente oscuro, un color de acento por nicho.
- Objetos reales del tema (Poly Haven) en vez de íconos. Texto 3D solo para la cifra o palabra clave.
- Subtítulos 2-4 palabras, desde el primer cuadro, palabra clave en color.

## Revisión
- Se rechaza si: hay un plano quieto más de 3 s, el gancho no tiene misterio, la voz suena plana, hay un objeto que se ve falso o de baja calidad, o el final no conecta con el inicio.
