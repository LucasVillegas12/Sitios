# Ficha: Calculadora de macros

- Slug: `nutricion/calculadora-de-macros`
- Búsqueda principal: "calculadora de macros" / "cuántos gramos de proteína, grasa y carbohidratos".

## Competidores y huecos
- Muchas usan repartos fijos en % (40/30/30) que ignoran el peso: la proteína queda baja en personas livianas o altísima en pesadas.
- Pocas dicen de dónde salen los números ni avisan cuando los carbohidratos quedan fuera de lo recomendado.
- Ventajas nuestras: (1) proteína por kg de peso con rango de la ISSN y grasa por % de calorías con rango del IOM, carbohidratos como resto; (2) reparto por comida (3, 4 o 5) listo para usar; (3) avisos honestos si no cierran las cuentas.

## Fórmulas
- Calorías objetivo: Mifflin-St Jeor × actividad × objetivo (−20 %, 0, +10 %), igual que la calculadora de calorías.
- Proteína (g) = peso × g/kg, con 1,4 a 2,0 g/kg (Jäger et al., ISSN Position Stand, J Int Soc Sports Nutr 2017).
- Grasa (g) = calorías × % ÷ 9, con 20 a 35 % (AMDR, Institute of Medicine, Dietary Reference Intakes 2005).
- Carbohidratos (g) = (calorías − proteína × 4 − grasa × 9) ÷ 4, mínimo 0. Factores de Atwater 4/9/4.
- Aviso si los carbohidratos quedan por debajo del 45 % (límite inferior del AMDR) o en 0.

## Entradas
- Sexo, edad 18–100, altura 120–230 cm, peso 35–300 kg, actividad, objetivo.
- Proteína: 1,4 / 1,6 / 1,8 / 2,0 g/kg. Grasa: 20 / 25 / 30 / 35 %. Comidas: 3 / 4 / 5.

## Casos de prueba (a mano)
| kcal | kg | g/kg | grasa % | P g | G g | C g |
|---|---|---|---|---|---|---|
| 2000 | 70 | 1,6 | 25 | 112 | 55,56 | 263 |
| 2500 | 80 | 2,0 | 30 | 160 | 83,33 | 277,5 |
| 1800 | 60 | 1,8 | 25 | 108 | 50 | 229,5 |
| 3000 | 90 | 1,6 | 20 | 144 | 66,67 | 456 |
| 1500 | 55 | 2,0 | 35 | 110 | 58,33 | 133,75 |
| 2200 | 75 | 1,4 | 30 | 105 | 73,33 | 280 |
| 1200 | 100 | 2,0 | 35 | 200 | 46,67 | 0 |
| 2800 | 85 | 1,8 | 25 | 153 | 77,78 | 372 |
| 2000 | 50 | 1,4 | 20 | 70 | 44,44 | 330 |
| 2400 | 70 | 2,0 | 25 | 140 | 66,67 | 310 |

## Límites
No es consejo médico. No aplica en embarazo, enfermedad renal o menores de 18. La suma de % puede no dar 100 si los carbohidratos se recortan a 0.
