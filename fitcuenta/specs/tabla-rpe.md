# Ficha: Tabla RPE / RIR a % del 1RM

- Slug: `fuerza/tabla-rpe`
- Búsqueda principal: "tabla RPE" / "RPE RIR porcentaje 1RM" / "qué es RPE 8".

## Competidores y huecos
- En español abundan imágenes de la tabla de RTS sin explicar de dónde salen los números ni cómo usarla con tu peso.
- Ventajas nuestras: (1) calcula la carga en kilos o libras para tu serie, redondeada a discos; (2) el modo inverso estima tu 1RM desde una serie con RPE; (3) explica la escala con las repeticiones en reserva; (4) misma base que nuestra calculadora de 1RM, así los números coinciden entre herramientas.

## Fórmulas
- Escala RPE basada en repeticiones en reserva: RPE 10 = no quedaban repeticiones; 9 = quedaba 1; 8 = quedaban 2; 7 = quedaban 3; medios puntos = "quizás una más" (Zourdos MC y colaboradores, "Novel Resistance Training-Specific Rating of Perceived Exertion Scale Measuring Repetitions in Reserve", J Strength Cond Res 2016;30(1):267-275). RIR = 10 − RPE.
- Repeticiones hasta el fallo n = reps + RIR. % del 1RM = 100 ÷ promedio(1 + n/30; 36/(37 − n); n^0,1) (Epley 1985, Brzycki 1993, Lombardi 1989; igual que `oneRm`).
- 1RM estimado = peso × 100 ÷ %.

## Entradas
Modo (carga o 1RM), unidad, 1RM o peso de la serie (hasta 1000), reps 1–12, RPE 6–10 de a 0,5.

## Casos de prueba (a mano)
1@10 = 100 · 2@10 = 94,7 · 5@10 = 86,5 · 1@9 = 94,7 · 3@8 = 86,5 · 5@8 = 82,2 · 8@8 = 76,4 · 10@10 = 76,4 · 12@7 = 67,5 · 4@6,5 = 81,2 · 1@9,5 = 96,6.
e1RM: 100 kg × 5 @8 = 121,6 · 140 × 3 @9 = 157,4 · 180 × 1 @10 = 180.

## Límites
La percepción de RIR es menos precisa en series largas y lejos del fallo (RPE bajo); las fórmulas pierden precisión por encima de 10 repeticiones hasta el fallo. Otras tablas (como la de RTS) dan valores algo más bajos para series largas.
