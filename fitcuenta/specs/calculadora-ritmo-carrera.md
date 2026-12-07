# Ficha: Calculadora de ritmo de carrera

- Slug: `cardio/calculadora-ritmo-carrera`
- Búsqueda principal: "calculadora de ritmo" / "calculadora pace running" / "ritmo maratón".

## Competidores y huecos
- Omni, campus.coach, enfaf, hacecuentas, hsnstore, visu, calculoseguro (con un error "5:60 min/km" en su tabla).
- Ventajas nuestras: (1) dos modos: ritmo desde un tiempo y tiempo desde un ritmo; (2) predicción a 5K, 10K, media y maratón con Riegel y su fuente; (3) tabla de parciales lista para la carrera; (4) formato de tiempo correcto (nunca "5:60").

## Fórmulas
- Ritmo (s/km) = tiempo ÷ distancia. Velocidad (km/h) = distancia × 3600 ÷ tiempo.
- Riegel: t2 = t1 × (d2 ÷ d1)^1,06 (Riegel PS, "Athletic records and human endurance", American Scientist 1981;69:285-290).
- Media maratón 21,0975 km y maratón 42,195 km (World Athletics).

## Casos de prueba (a mano)
10 km en 50:00 → 5:00/km, 12 km/h · 5 km en 25:00 → 5:00 · maratón en 4:00:00 → 341,3 s = 5:41/km · media en 2:00:00 → 5:41/km · 10 km en 1:00:00 → 6:00, 10 km/h · 5:30/km × 10 km → 55:00 · 5:00/km × maratón → 3:30:59.
Riegel desde 10 km en 50:00: media 1:50:19 (6619,2 s), maratón 3:50:01, 5 km 23:59. Desde 5 km en 25:00: 10 km en 52:07.

## Límites
Riegel supone entrenamiento acorde a la distancia; en maratón suele dar tiempos optimistas para quien entrena poco volumen. No contempla desnivel, calor ni viento.
