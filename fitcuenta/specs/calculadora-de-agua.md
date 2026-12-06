# Ficha: Calculadora de agua por día

- Slug: `nutricion/calculadora-de-agua`
- Búsqueda principal: "cuánta agua debo tomar al día" / "calculadora de agua".

## Competidores y huecos
- La mayoría usa "35 ml por kilo" sin fuente primaria y no separa el agua que viene de la comida.
- Ventajas nuestras: (1) valores de referencia oficiales (EFSA) con fuente; (2) separa bebidas y comida y suma el ejercicio aparte; (3) incluye embarazo y lactancia; (4) explica cómo medir la propia sudoración.

## Fórmulas
- Ingesta adecuada de agua total, adultos (EFSA, Scientific Opinion on Dietary Reference Values for water, EFSA Journal 2010;8(3):1459): hombre 2,5 L, mujer 2,0 L; embarazo +0,3 L; lactancia +0,7 L. Alrededor del 20 % llega con la comida y el 80 % con bebidas.
- Ejercicio: la sudoración va de 0,4 a 1,8 L por hora (ACSM, Sawka y colaboradores, Medicine & Science in Sports & Exercise 2007;39:377-390). Usamos 0,5 L por hora como estimación prudente y lo decimos.
- bebidas = 0,8·base + 0,5·horas; comida = 0,2·base; total = base + 0,5·horas; vasos = bebidas / 0,25 L.

## Entradas
Sexo, situación (mujer: ninguna, embarazo, lactancia), ejercicio 0–300 min por día.

## Casos de prueba (a mano, L: total / bebidas)
- H, 0 min: 2,5 / 2,0 (8 vasos) · M, 0: 2,0 / 1,6 · M embarazo, 0: 2,3 / 1,84 · M lactancia, 0: 2,7 / 2,16
- H, 60: 3,0 / 2,5 (10 vasos) · M, 30: 2,25 / 1,85 · H, 120: 3,5 / 3,0 · M lactancia, 60: 3,2 / 2,66 · H, 90: 3,25 / 2,75 · M, 45: 2,375 / 1,975

## Límites
Valores para adultos sanos en clima templado. Calor, altura, fiebre, diarrea o enfermedades renales o cardíacas cambian la necesidad. No es para menores.
