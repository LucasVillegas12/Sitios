# Ficha: Calorías por pasos

- Slug: `cardio/calorias-por-pasos`
- Búsqueda principal: "cuántas calorías quemo con 10000 pasos" / "pasos a km" / "calorías por pasos".

## Competidores y huecos
- enfaf, miniwebtool, hacecuentas: dan un número sin fórmula ni fuente, y casi nunca separan calorías netas de totales.
- Ventajas nuestras: (1) ecuación de caminata del ACSM con fuente; (2) netas y totales; (3) tabla de 2.000 a 20.000 pasos con tu peso; (4) se mide la zancada propia en vez de suponerla.
- Decisión: no estimamos la zancada por la altura (los coeficientes que circulan no tienen fuente primaria verificada). Se pide medirla: pasos en 10 m.

## Fórmulas (ACSM, Guidelines for Exercise Testing and Prescription, ecuación metabólica de caminata en llano)
- km = pasos × zancada (cm) ÷ 100.000. Minutos = km ÷ velocidad × 60.
- VO2 = 3,5 + 0,1 × velocidad (m/min) mL/kg/min; 1 L de O2 ≈ 5 kcal.
- Netas = 0,5 × kg × km. Totales = netas + 0,0175 × kg × minutos.
- Válida de 50 a 100 m/min (3 a 6 km/h). Opciones: 4, 5 y 6 km/h.

## Casos de prueba (a mano)
10.000 pasos · 70 cm · 70 kg · 5 km/h → 7 km, 84 min, netas 245, totales 347,9
10.000 · 70 · 70 · 4 km/h → 105 min, totales 373,6 · 6 km/h → 70 min, 330,75
5.000 · 70 · 70 · 5 → 3,5 km, 42 min, 173,95 · 8.000 · 75 · 80 · 5 → 6 km, 72 min, netas 240, totales 340,8
10.000 · 65 · 60 · 5 → 6,5 km, 78 min, netas 195, totales 276,9 · 20.000 · 70 · 70 · 5 → 695,8
12.000 · 80 · 100 · 6 → 9,6 km, 96 min, netas 480, totales 648 · 0 pasos → 0 · 1 km a 70 cm → 1.429 pasos

## Límites
Terreno llano, adultos, caminata (no carrera). Subidas, carga o terreno blando gastan más. Los podómetros cuentan con error.
