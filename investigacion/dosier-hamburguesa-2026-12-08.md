# Dosier del Espía · «Una hamburguesa = horas de caminata» (idea 5) · 2026-12-08

Pedido de Lucas vía Fito. Cuenta: FitCuenta. Regla: el resultado sale de la cuenta, no del gancho de la idea.

## Veredicto: el gancho original NO cierra
La idea decía «9 km / 1 hora». Con datos oficiales una hamburguesa doble con queso da **casi 3 horas y ~14 km**. Título corregido: **«Una hamburguesa = casi 3 horas de caminata»**. (Para que dé 1 hora haría falta una hamburguesa de ~270 kcal, es decir, una simple chica sin queso, o caminar a trote.)

## Datos fijados (todos bajados hoy con curl desde la API oficial)
| Dato | Valor | Fuente |
|---|---|---|
| Hamburguesa de referencia | cheeseburger doble, patty grande, con condimentos, **sin papas**, 1 unidad = **280 g** | USDA FoodData Central, SR Legacy, FDC ID 173320 («Fast foods, cheeseburger; double, large patty; with condiments») · https://fdc.nal.usda.gov/fdc-app.html#/food-details/173320/nutrients |
| Energía | **272 kcal / 100 g** → 280 g = **762 kcal** (761,6) | misma ficha (nutriente 208, KCAL) |
| Pan solo | 1 pan de hamburguesa = 44 g × 279 kcal/100 g = **123 kcal** | USDA SR Legacy FDC ID 172796 («Rolls, hamburger or hotdog, plain») |
| Resto (carne doble, queso, salsa) | 762 − 123 = **639 kcal** (cálculo propio, resta) | cálculo |
| MET de caminata | **3,8 MET** — «Walking, 2.8 to 3.4 mph (4.5–5.5 km/h), level, moderate pace, firm surface» (código 17190) | Compendium of Physical Activities (actualización 2024) · https://pacompendium.com/walking/ |
| Peso de referencia | **70 kg** (supuesto declarado, no un dato medido) | supuesto; la calculadora de FitCuenta deja poner el propio |
| Velocidad | **5 km/h** (dentro de 4,5–5,5 km/h del código 17190) | Compendium |
| Referencia diaria | 2.000 kcal | FDA, Daily Value on the Nutrition and Supplement Facts Labels · https://www.fda.gov/food/nutrition-facts-label/daily-value-nutrition-and-supplement-facts-labels |

## La cuenta (gasto bruto: MET × kg × horas)
- Gasto por hora: 3,8 × 70 kg × 1 h = **266 kcal/h**
- Horas: 762 ÷ 266 = **2,865 h ≈ 2 h 52 min → «casi tres horas»**
- Distancia: 2,865 h × 5 km/h = **14,3 km** ≈ **143 cuadras** de 100 m
- Tramos: pan 123 ÷ 266 = 0,46 h = **28 min (2,3 km)**; resto 639 ÷ 266 = 2,40 h = **2 h 24 min (12 km)**
- Vida diaria: 762 ÷ 2.000 = **38 %** de un día de 2.000 kcal («casi cuatro de cada diez»)

## Matices que tiene que respetar el guion
- Es gasto **bruto** (incluye lo que se gastaría igual en reposo). En neto (MET − 1 = 2,8) serían ~3,9 h. Se usa bruto porque es la convención de las calculadoras y la de FitCuenta; no se dice «neto».
- Con caminata más rápida (4,8 MET, 5,6–6,3 km/h, código 17200) sigue dando ~2,3 h: el «casi tres horas» no depende de un MET exagerado.
- Es un promedio para una persona de 70 kg; cambia con peso, ritmo y terreno. **No es una orden de no comer.**
- Hamburguesa de cadena de EE. UU. (USDA). Con papas sumarían unas 300+ kcal más: no se incluyen.
- NO USAR: «9 km en 1 hora» (no cierra); cualquier cifra de blog sin ficha; la tabla ARGENFOODS no se usó (no se pudo bajar en esta corrida, el PDF/portal no respondió como texto: se siguió con USDA como pedía el encargo).

## Pendiente de verificar a mano (honestidad)
- La API de USDA cortó por límite de consultas al buscar carne y queso por separado: por eso los tramos son pan / resto. No hay desglose carne-queso inventado.
