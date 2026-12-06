# Plan de producción de videos (v1, 2026-12-06)

Se basa en `metodo-videos.md`. Todo lo arma el agente. Lucas solo crea las cuentas y conecta las credenciales.

## Formatos (rotan)
1. **El número que no sabías** (20-30 s): «Si cobrás $1.000.000, te descuentan $170.000». Gancho con el número, 3 pasos del cálculo y un cierre con «calculalo en el link».
2. **Dejá de hacer X** (20-30 s): un error común (por ejemplo, contar mal las calorías de la fruta o comparar mal plazo fijo vs. inflación) y la forma correcta.
3. **Calculadora en acción** (15-25 s): grabación de pantalla de nuestra herramienta con zoom en el resultado y voz.
4. **Mito o verdad** (15-20 s): pregunta en pantalla, 1 s de suspenso y la respuesta con su fuente.
5. **Fecha clave** (estacional): aguinaldo, paritarias, Ganancias, «año nuevo, dieta nueva». Se publica 3-7 días antes.

## Plantilla de guion (JSON por video, en `videos/<cuenta>/AAAA-MM-DD-slug/guion.json`)
`gancho` (≤ 8 palabras en pantalla y en voz) · `escenas` [{texto_pantalla, voz, visual, segundos}] · `cierre` (guardar, compartir o loop) · `fuente` · `titulo` · `hashtags` (3-5) · `descripcion` con el enlace a la herramienta.
Regla: cada cifra sale de nuestras fórmulas o de una fuente citada. Si hay duda, no se publica.

## Estilo visual
- Vertical 1080×1920, 30 fps, márgenes seguros (dejar libre el 15 % de arriba y el 20 % de abajo por la interfaz de las redes).
- Estilo iPhone como los sitios: fondo claro u oscuro liso, tipografía del sistema muy grande, números animados y anillos de progreso como los de las calculadoras.
- Fito aparece como mascota en una esquina (opcional, le da identidad a las cuentas).
- Subtítulos palabra por palabra, centrados y resaltando la palabra clave en color.

## Armado automático
1. **Guion:** lo escribe el agente con la plantilla y lo revisa contra las fuentes.
2. **Voz:** TTS en español latino o rioplatense (a definir y probar 2-3 voces; elegir con Lucas).
3. **Video:** Remotion (React a MP4) en `videos/_motor/`, con componentes reutilizables (Gancho, NúmeroAnimado, Paso, Anillo, Cierre, Subtítulos). Se renderiza localmente en la notebook.
4. **Subtítulos:** desde el texto del guion, alineados con los tiempos de la voz.
5. **Portada:** el fotograma del gancho con el título.
6. **Publicación:** APIs oficiales (YouTube Data API, Instagram Graph API para cuentas profesionales, TikTok Content Posting API) cuando haya credenciales. Si no, quedan listos en la carpeta y anotados en `estado.md`.

## Control de calidad (antes de publicar)
- El gancho se lee en menos de 2 s y no hay pantalla vacía al inicio.
- Duración entre 15 y 35 s. Subtítulos sin errores. Cifras verificadas con fuente.
- Sin música ni imágenes con derechos de autor. Nada de contenido ajeno.
- Máximo 1 video por día por cuenta.

## Próximos pasos
1. Armar `videos/_motor/` con Remotion y un video de prueba (formato 1, sueldo neto) sin publicarlo.
2. Lucas crea las cuentas «Plata clara» y «FitCuenta» en IG, TikTok y YouTube (ver `metodo-videos.md`).
3. Conectar credenciales y publicar los primeros 7 videos, 1 por día.
