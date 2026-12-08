# IMC infantil y adolescente (2 a 19 años)

**Búsqueda principal:** "calculadora imc infantil", "imc niños percentil", "imc adolescentes".
**Ruta:** `/nutricion/calculadora-imc-infantil` · enlazar desde IMC adulto, calorías y peso ideal.

## Competidores y huecos
- Calculadoras genéricas en español usan tablas CDC 2000 (EE. UU.) o devuelven solo el IMC adulto con su corte de 25/30, que no sirve en niños.
- Muchas piden la edad solo en años enteros, sin meses: error grande en 2-5 años.
- Ventajas nuestras: (1) referencia OMS (la que usan los ministerios de salud de Latinoamérica), (2) edad en años + meses, (3) muestra puntaje z y percentil, no solo una etiqueta, (4) tabla de IMC para p3/p15/p50/p85/p97 a esa edad.

## Fórmulas y fuentes
- IMC = peso (kg) / talla (m)².
- Puntaje z por método LMS (Cole 1990): z = ((IMC/M)^L − 1) / (L·S). Percentil = Φ(z)·100.
- Valores L, M, S: 24-60 meses, Patrones de crecimiento infantil OMS 2006 (IMC para la edad); 61-228 meses, Referencia OMS 2007 (de Onis et al., Bull WHO 2007;85:660-7). Extraídos de los paquetes oficiales de la OMS `anthro` y `anthroplus` (CRAN). Datos mensuales en `imc-infantil-lms.json` ([sexo 1=varón 2=mujer, meses, L, M, S]).
- Clasificación OMS: <5 años: z > 3 obesidad, > 2 sobrepeso, > 1 riesgo de sobrepeso, < −2 emaciación, < −3 emaciación grave. 5-19 años: z > 2 obesidad, > 1 sobrepeso, < −2 delgadez, < −3 delgadez grave.
- La OMS (anthroplus) corrige z > 3 o < −3 con la distancia SD23 / SD-23 para 5-19 años: implementarlo igual.

## Entradas
- Sexo (Segmented), edad: años 2-19 (meses 0-11, hasta 19 a 0 m), peso 5-200 kg, talla 70-210 cm.
- Edad en meses = años×12 + meses; menores de 24 o mayores de 228 → mensaje "fuera de rango".

## Casos de prueba (calculados con las tablas, z y percentil redondeados)
| Sexo | Meses | kg | cm | IMC | z | Percentil |
|---|---|---|---|---|---|---|
| V | 24 | 12 | 86 | 16,22 | 0,39 | 65,2 |
| M | 36 | 14 | 95 | 15,51 | 0,09 | 53,5 |
| V | 48 | 16 | 103 | 15,08 | −0,20 | 42,0 |
| M | 60 | 18 | 110 | 14,88 | −0,27 | 39,3 |
| V | 72 | 20 | 116 | 14,86 | −0,34 | 36,6 |
| M | 96 | 25 | 128 | 15,26 | −0,25 | 40,3 |
| V | 120 | 40 | 140 | 20,41 | 1,70 | 95,6 (sobrepeso) |
| M | 144 | 35 | 151 | 15,35 | −1,36 | 8,7 |
| V | 168 | 70 | 168 | 24,80 | 1,77 | 96,2 (sobrepeso) |
| M | 180 | 48 | 160 | 18,75 | −0,56 | 28,6 |
| V | 204 | 60 | 175 | 19,59 | −0,63 | 26,5 |
| M | 228 | 90 | 165 | 33,06 | 2,56 | 99,5 (obesidad) |
Propiedades: con IMC = M, z = 0 y percentil 50; z crece con el peso a talla fija.

## Límites
- Es una referencia poblacional, no un diagnóstico: el seguimiento lo hace el pediatra.
- No sirve para menores de 2 años (se usa peso para la longitud) ni embarazadas.
- No distingue músculo de grasa.
