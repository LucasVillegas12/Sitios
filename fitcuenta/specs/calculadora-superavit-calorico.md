# Ficha: Calculadora de superávit calórico

- Slug: `nutricion/calculadora-superavit-calorico`
- Búsqueda principal: "calculadora de superávit calórico" / "cuántas calorías para ganar masa muscular".

## Competidores y huecos
- La mayoría suma un número fijo (+300 o +500 kcal) sin mirar el peso ni la experiencia.
- Casi ninguna dice cuántos kilos por semana implica ni cuándo se llega a la meta.
- Ventajas nuestras: (1) el superávit sale de un ritmo de ganancia en % del peso por semana, ajustado por experiencia; (2) toma el gasto de la calculadora de calorías (Mifflin-St Jeor de `lib/formulas.ts`) y da calorías objetivo, kg por semana y fecha estimada; (3) avisa si el ritmo elegido supera lo recomendado (más grasa que músculo).

## Fórmulas
- Ritmo recomendado: 0,25–0,5 % del peso corporal por semana, con superávit leve (Iraki J. et al., "Nutrition Recommendations for Bodybuilders in the Off-Season", Sports 2019;7(7):154).
- Por experiencia (dentro de ese rango): principiante 0,5 %, intermedio 0,375 %, avanzado 0,25 % por semana.
- Ganancia semanal (kg) = peso × ritmo %.
- Superávit diario (kcal) = ganancia semanal × 7700 / 7 (misma constante que `lib/deficit.ts`; aproximación, ver límites).
- Calorías objetivo = TDEE + superávit. Mostrar también superávit como % del TDEE.
- Semanas a la meta = (peso meta − peso actual) / ganancia semanal.
- Proteína de referencia: 1,6–2,2 g/kg (enlazar a la calculadora de proteínas, no recalcular).

## Entradas
- Peso actual 35–250 kg; peso meta opcional, mayor al actual y ≤ actual + 30 kg.
- Experiencia: Segmented principiante / intermedio / avanzado.
- Ritmo libre opcional 0,1–1 % por semana; aviso si > 0,5 %.
- TDEE: el de la calculadora de calorías o ingresado a mano (1200–6000).

## Casos de prueba (a mano)
| peso | ritmo %/sem | kg/sem | superávit kcal/día |
|---|---|---|---|
| 70 | 0,25 | 0,175 | 192,5 |
| 70 | 0,5 | 0,35 | 385 |
| 80 | 0,25 | 0,2 | 220 |
| 80 | 0,5 | 0,4 | 440 |
| 60 | 0,5 | 0,3 | 330 |
| 90 | 0,25 | 0,225 | 247,5 |
| 100 | 0,5 | 0,5 | 550 |
| 50 | 0,25 | 0,125 | 137,5 |
| 75 | 0,375 | 0,28125 | 309,375 |
| 65 | 0,4 | 0,26 | 286 |
- TDEE 2500 + 385 = 2885 kcal (15,4 % de superávit).
- Meta: 70 → 75 kg a 0,35 kg/sem = 14,29 semanas.
- Ritmo 0,8 % → aviso de exceso.

## Límites
La constante de 7700 kcal/kg es de pérdida de peso; el costo real de ganar tejido varía según cuánto es músculo y cuánto grasa, así que es una estimación: ajustar cada 2–3 semanas según la balanza. Meta ≤ actual: mensaje, sin cálculo. No es consejo médico.
