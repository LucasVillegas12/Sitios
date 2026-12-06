# Ficha: Calculadora de proteínas por día

- Slug: `nutricion/calculadora-de-proteinas`
- Búsqueda principal: "cuántas proteínas necesito al día" / "calculadora de proteínas".

## Competidores y huecos
- Muchas dan un solo número (0,8 o 2 g/kg) sin decir para quién vale.
- Casi ninguna ajusta para mayores de 65 ni reparte por comida.
- Ventajas nuestras: (1) rango mínimo–máximo según perfil con fuente primaria; (2) ajuste para 65+ (PROT-AGE); (3) reparto por comida y tabla con comparación entre perfiles.

## Fórmulas
- Gramos = peso × g/kg. Objetivo = punto medio del rango. Por comida = objetivo ÷ comidas.
- Sedentario 0,8–1,0 g/kg (RDA 0,8: Institute of Medicine, DRI 2005).
- Activo 1,4–1,6 g/kg (parte baja del 1,4–2,0 de la ISSN, Jäger et al. 2017).
- Fuerza 1,6–2,2 g/kg (Morton et al., Br J Sports Med 2018: meseta en 1,6, IC hasta 2,2).
- 65+ años: sedentario 1,0–1,2 y activo 1,2–1,5 g/kg (Bauer et al., PROT-AGE, JAMDA 2013).

## Entradas
Peso 35–300 kg, edad 18–100, perfil, comidas 3/4/5.

## Casos de prueba (a mano)
| kg | perfil | edad | comidas | mín | máx | objetivo | por comida |
|---|---|---|---|---|---|---|---|
| 70 | sed | 30 | 4 | 56 | 70 | 63 | 15,75 |
| 80 | act | 30 | 4 | 112 | 128 | 120 | 30 |
| 75 | fza | 25 | 4 | 120 | 165 | 142,5 | 35,63 |
| 60 | fza | 40 | 3 | 96 | 132 | 114 | 38 |
| 90 | sed | 50 | 3 | 72 | 90 | 81 | 27 |
| 70 | sed | 70 | 3 | 70 | 84 | 77 | 25,67 |
| 65 | act | 68 | 4 | 78 | 97,5 | 87,75 | 21,94 |
| 55 | act | 22 | 5 | 77 | 88 | 82,5 | 16,5 |
| 100 | fza | 35 | 5 | 160 | 220 | 190 | 38 |
| 50 | sed | 18 | 3 | 40 | 50 | 45 | 15 |
| 80 | fza | 70 | 4 | 128 | 176 | 152 | 38 |

## Límites
No es consejo médico. No aplica con enfermedad renal, embarazo o lactancia, ni a menores de 18. Con obesidad, el peso total sobreestima la necesidad.
