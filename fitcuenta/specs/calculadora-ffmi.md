# Ficha: Masa magra e índice FFMI

- Slug: `nutricion/calculadora-ffmi`
- Búsqueda principal: "calculadora FFMI" / "masa magra calculadora" / "índice de masa libre de grasa".

## Competidores y huecos
- Omni, miniwebtool, enfaf. Pocos explican la normalización por altura o el límite de 25 con su fuente, y casi ninguno funciona sin conocer el % de grasa.
- Ventajas nuestras: (1) funciona con o sin % de grasa (fórmula de Boer); (2) FFMI normalizado con fuente; (3) tabla de masa magra objetivo para tu altura; (4) enlaza con grasa corporal y TMB.

## Fórmulas
- Masa magra = peso × (1 − grasa %).
- Sin % de grasa, Boer (Am J Physiol 1984;247:F632-F636): H 0,407P + 0,267A − 19,2; M 0,252P + 0,473A − 48,3.
- FFMI = masa magra ÷ altura²; normalizado = FFMI + 6,1 × (1,8 − altura) (Kouri EM, Pope HG, Katz DL, Oliva P. Clin J Sport Med 1995;5(4):223-228). En ese estudio, los no usuarios de esteroides no superaron un FFMI de alrededor de 25.

## Casos de prueba (a mano)
Magra: 80 kg 15 % → 68; 90/10 → 81; 60/25 → 45.
FFMI: 68 kg 180 cm → 20,988 (igual normalizado); 81/175 → 26,449 y 26,754; 45/165 → 16,529 y 17,444.
Boer: H 80/180 → 61,42; M 60/165 → 44,865.

## Límites
El FFMI depende de la exactitud del % de grasa. El estudio de Kouri fue en hombres; en mujeres los valores típicos son más bajos y no hay un corte equivalente bien establecido.
