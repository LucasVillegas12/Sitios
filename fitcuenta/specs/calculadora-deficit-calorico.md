# Ficha: Calculadora de déficit calórico

- Slug: `nutricion/calculadora-deficit-calorico`
- Búsqueda principal: "calculadora de déficit calórico" / "cuánto tardo en bajar X kilos".

## Competidores y huecos
- Calculadoras genéricas: piden déficit fijo y no dicen cuánto tiempo toma.
- La mayoría no avisa si el ritmo es excesivo ni si la ingesta queda muy baja.
- Ventajas nuestras: (1) dos modos, "tengo un déficit → ¿cuándo llego?" y "tengo una fecha → ¿qué déficit necesito?"; (2) toma el gasto de la calculadora de calorías y avisa si la ingesta baja de un mínimo o si se pierde más de 1 % del peso por semana; (3) explica los límites de la regla de 7700 kcal.

## Fórmulas
- Energía por kg de peso perdido ≈ 7700 kcal (regla clásica de 3500 kcal/lb; Wishnofsky M., Am J Clin Nutr 1958).
- Días = kg a bajar × 7700 / déficit diario. Semanas = días / 7.
- Déficit necesario = kg × 7700 / días.
- Ritmo semanal (kg) = déficit × 7 / 7700. Aviso si > 1 % del peso actual.
- Ingesta = gasto total (TDEE, Mifflin-St Jeor de `lib/formulas.ts`) − déficit. Aviso si < 1200 kcal (mujeres) o < 1500 kcal (hombres).
- Límite honesto: la regla es lineal; en la práctica la pérdida se frena porque el gasto baja con el peso (Hall K.D. et al., Lancet 2011). Mostrarlo como estimación mínima.

## Entradas
- Peso actual 35–300 kg; peso meta 30–300 kg y menor al actual.
- Déficit 100–1500 kcal/día (Segmented: 250/500/750/1000 + libre).
- Fecha meta: 7–730 días.

## Casos de prueba (a mano)
| kg | déficit | días |
|---|---|---|
| 5 | 500 | 77 |
| 1 | 500 | 15,4 |
| 10 | 750 | 102,67 |
| 2 | 1000 | 15,4 |
| 3 | 300 | 77 |
| 8 | 400 | 154 |
| 15 | 600 | 192,5 |
| 0,5 | 250 | 15,4 |
| 20 | 1000 | 154 |
| 4 | 550 | 56 |
- Inverso: 6 kg en 84 días → 550 kcal/día.
- Ritmo: 500 kcal/día → 0,4545 kg/semana; con peso 40 kg y 1000 kcal (0,909 kg/sem > 0,4) → aviso.

## Límites
Peso meta ≥ actual: mensaje, sin cálculo. Déficit fuera de rango: se recorta. No es consejo médico.
