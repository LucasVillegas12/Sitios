# Ficha: Calculadora de porcentaje de grasa corporal

- Slug: `nutricion/calculadora-grasa-corporal`
- Búsqueda principal: "calculadora de grasa corporal" / "cómo saber mi porcentaje de grasa".

## Competidores y huecos
- Muchas piden medidas en pulgadas o no explican dónde medir; otras no nombran el método.
- Ventajas nuestras: (1) cómo medir cada contorno, en cm; (2) kilos de grasa y de masa magra, más tabla de categorías del ACE con fuente; (3) límites honestos del método.

## Fórmulas (Hodgdon y Beckett, Naval Health Research Center, 1984; versión en cm)
- Hombre: %G = 495 / (1,0324 − 0,19077·log10(cintura − cuello) + 0,15456·log10(altura)) − 450
- Mujer: %G = 495 / (1,29579 − 0,35004·log10(cintura + cadera − cuello) + 0,22100·log10(altura)) − 450
- Categorías: American Council on Exercise (ACE). H: esencial 2–5, atletas 6–13, en forma 14–17, promedio 18–24, obesidad 25+. M: 10–13, 14–20, 21–24, 25–31, 32+.

## Entradas
Sexo, altura 140–220 cm, peso 35–250 kg, cuello 25–60 cm, cintura 50–170 cm, cadera (mujer) 60–180 cm. Cintura > cuello (hombre); cintura + cadera > cuello (mujer).

## Casos de prueba (a mano, %)
- H 178/38/85: 16,44 · H 180/40/95: 21,89 · H 170/37/80: 14,56 · H 185/42/100: 23,05 · H 175/39/75: 7,41
- M 165/32/72/98: 27,43 · M 160/31/80/105: 36,64 · M 170/33/68/94: 21,46 · M 158/34/90/110: 42,75 · M 168/30/65/90: 19,83

## Límites
Estimación con error de unos ±3 a 4 puntos; depende de medir bien. No sirve para embarazo ni menores.
