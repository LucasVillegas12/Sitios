# Estilos para el reel "Una hamburguesa = una caminata" (Espía, 2026-12-08)

Honestidad primero: WebSearch no trae vistas ni retención por reel. Lo de abajo es técnica documentada + descripciones de creadores; las afirmaciones de "esto retiene" de blogs de herramientas de IA son hipótesis, no medición (sin número).

## Datos del reel (verificación)
- **Big Mac:** McDonald's México indica 580 kcal; CalorieKing 550; Yazio 563. → usar **"unas 580 kcal" (redondeado, hamburguesa grande tipo Big Mac)**. Hamburguesa genérica: varía mucho.
- **Km:** ninguna fuente da km. Regla de orden de magnitud: caminando ≈ 1 kcal por kg por km → persona de 70 kg ≈ 580/70 ≈ **8 km**. Tiempo según fuentes: 90 min-2 h 48 min (varía con peso y ritmo). → el guion dice "unos 8 kilómetros" y la pantalla aclara "persona de 70 kg · aprox." (estimación propia, redondeada, no dato oficial).
- NO USAR: "9 km / 1 hora" de ideas-videos.md (no verificado; 1 hora no da 8 km a paso normal).
Fuentes: https://www.calorieking.com/us/es/foods/f/calories-in-sndwiches-y-hamburgesas-big-mac-burger/atwb2iT2QqiH7k3guoeslg · https://www.yazio.com/es/alimentos/big-mac-mcdonalds.html · https://www.caloriedetails.com/blog/post/80/how-long-to-walk-off-a-big-mac/

## 1. MAQUETA (plastilina / arcilla, miniatura macro)
- **Qué lo hace frenar el scroll:** textura táctil imposible de ignorar (huellas, imperfecciones) + escala "de juguete" + comida (cerebro reconoce al instante). La combinación dominante descripta: *tilt-shift* (miniatura) + *claymation facial-less* (https://crepal.ai/blog/?p=8123, https://www.opus.pro/blog/claymation-ai — blogs con interés comercial).
- **Cámara:** macro, poca profundidad de campo (desenfoque arriba y abajo, foco en una franja), travelling lento + empujes; técnica tilt-shift = desenfoque en bandas (https://mymodernmet.com/tilt-shift-farming-video/).
- **Ritmo de cuadros:** imitar stop-motion a ~10-12 fps ("Posterize Time" 12 fps; un proyecto UE5 usó 10 fps para sentirlo miniatura: https://80.lv/articles/a-miniature-world-animation-created-in-unreal-engine-5). → mover objetos "de a saltos" (steps) mientras la cámara y el desenfoque van suaves.
- **Paleta:** saturada y caliente: naranja mostaza, rojo tomate, verde lechuga, celeste mesa; mesa de colores planos (tipo cartulina). Referencia clásica de comida stop-motion: *Western Spaghetti* (PES), citada como primer cocina-viral stop-motion (>300 M vistas según una fuente secundaria).
- **Sonido:** golpecitos de madera/plastilina, "pop" blando al aparecer cada pieza, squish al aplastar; sin música épica.

## 2. TICKET (recibo gigante que se imprime, se arruga y se rompe)
- **Qué engancha:** el recibo es un símbolo universal de "la cuenta" (argumento de marketing, no evidencia) + tensión física: sale impreso línea a línea (suspenso de "qué más viene"), cifras enormes. Búsqueda no halló un viral concreto de ticket gigante → **sin referencia viral verificada**; se apoya en tipografía cinética (https://www.invisionapp.com/inside-design/kinetic-typography-examples, https://www.designrush.com/best-designs/video/trends/8-25-seconds-to-impress-typography-animation-examples-that-maximize-viewer-retention).
- **Cámara:** sigue la punta del papel que sale hacia abajo (scroll vertical), whip-pan al arrugar, empuje al sello/total.
- **Paleta (nueva):** papel térmico blanco-gris sobre fondo rojo semáforo / amarillo limón; tinta negra con una sola cifra en rojo.
- **Sonido:** chirrido de impresora térmica (ráfaga corta, no repetida), "ka-chunk" de caja registradora en el total, rasgado de papel al romper.

## 3. NEÓN (ciudad 3D nocturna, carteles con cifras)
- **Qué engancha:** contraste alto sobre negro, brillo (bloom), cámara que vuela entre edificios; el gancho de 0-3 s es movimiento + color (consistente en varias fuentes; retención numérica: **sin número**) (https://videobolt.net/author/s_worx/night-city-reveal, https://alici.ai/formulas/media/dystopiccity/41573427-3231-59b1-af03-8e5f9103286b-neon-cyberpunk-city-walk-dystopiccity).
- **Cámara:** planeo/dolly entre torres, pasadas bajas, sobre agua/asfalto mojado con reflejo; empujes a cada cartel.
- **Paleta:** fondo azul tinta casi negro; magenta + cian + un amarillo eléctrico para la cifra clave. Evitar naranja/crema (brasa/papel).
- **Sonido:** sub-bass que sube, zumbido eléctrico de tubo de neón al encender cada cartel (chispazo único), whoosh de pasada.

## Decisiones para el motor
| Estilo | Fondo | Fuente de movimiento | Golpe de sonido propio |
|---|---|---|---|
| maqueta | mesa de arcilla colorida + desenfoque en bandas | cámara macro lenta + objetos a 12 fps | pop/squish |
| ticket | rojo/limón + tira de papel | scroll vertical, arruga, rasga | impresora + caja + rasgado |
| neón | ciudad oscura + cielo gradiente | vuelo entre carteles | chispazo + sub-bass |

Las 3 piezas **no** usan brasa/noche/papel. Sin marca abajo.
