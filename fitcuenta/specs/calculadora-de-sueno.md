# Ficha: Calculadora de sueño (ciclos de 90 min)

- Slug: `salud/calculadora-de-sueno`
- Búsqueda principal: "calculadora de sueño" / "a qué hora dormir" / "ciclos de sueño calculadora".

## Competidores y huecos
- Sleepyti.me y clones en español: dan horas sin explicar de dónde salen y presentan los 90 min como exactos.
- Ventajas nuestras: (1) las dos direcciones (hora de despertar → hora de acostarse, y al revés) con el tiempo para dormirse editable; (2) compara cada opción con las horas recomendadas para tu edad (National Sleep Foundation 2015); (3) límites honestos: el ciclo varía entre personas.

## Fórmulas y fuente
- Ciclo de sueño ≈ 90 min (rango 70-120 min). Carskadon y Dement, *Normal human sleep: an overview*, en Principles and Practice of Sleep Medicine.
- Acostarse = despertar − latencia − n × 90 min; despertar = acostarse + latencia + n × 90 min (mod 24 h). Latencia por defecto 15 min (normal 10-20 min).
- Horas recomendadas: Hirshkowitz y col., *Sleep Health* 2015 (NSF): 14-17 años 8-10 h; 18-25 y 26-64 años 7-9 h; 65+ 7-8 h.

## Entradas
Modo (me despierto a / me acuesto a); hora 0-23; minutos 0-59; minutos para dormirse 0-60; edad (grupo).

## Casos de prueba (a mano)
Despertar 7:00, latencia 15: 6 ciclos → 21:45; 5 → 23:15; 4 → 0:45; 3 → 2:15.
Despertar 6:30, latencia 0, 6 ciclos → 21:30. Acostarse 23:00, lat 15: 5 ciclos → 6:45; 6 → 8:15; 4 → 5:15.
Acostarse 0:00, lat 15, 1 ciclo → 1:45. 6 ciclos = 9 h; 5 = 7,5 h. 7,5 h con 18-25 años: dentro (7-9). 6 h: menos de lo recomendado. 9 h con 65+: más.

## Límites
Orientativo. Los ciclos no duran exactamente 90 min y se alargan los de REM hacia la mañana. Si te cuesta dormir o te despertás cansado seguido, consultá a un médico.
