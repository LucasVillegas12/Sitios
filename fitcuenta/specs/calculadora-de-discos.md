# Ficha: Calculadora de discos para la barra

- Slug: `fuerza/calculadora-de-discos`
- Búsqueda principal: "calculadora de discos" / "cuántos discos poner en la barra" / "calculadora de barra olímpica".

## Competidores y huecos
- Las calculadoras en español suelen ser solo en libras (copias de apps de EE. UU.), sin trabas y sin avisar cuando el peso no se puede armar exacto.
- Ventajas nuestras: (1) kilos y libras, con barras de 20, 15 y 10 kg; (2) opción de trabas de competición de 2,5 kg; (3) dibujo de la barra con los colores reglamentarios; (4) si el peso no sale exacto, muestra el más cercano por debajo y por arriba; (5) tabla con las cargas vecinas para series de aproximación.

## Reglas y fuentes
- Barra de hombres 20 kg, de mujeres 15 kg; trabas de 2,5 kg cada una (IPF Technical Rules Book, sección "Bar and discs"; IWF Technical and Competition Rules & Regulations).
- Discos IPF: 25 rojo, 20 azul, 15 amarillo, 10 verde, 5 blanco, 2,5 negro, 1,25 cromado, 0,5 cromado (y 50 y 0,25, que no usamos por ser poco comunes en gimnasios).
- Juego "gimnasio" (kg): 20, 15, 10, 5, 2,5, 1,25. Juego "competición" (kg): 25, 20, 15, 10, 5, 2,5, 1,25, 0,5. Libras: barra de 45 lb (también 35 y 15), discos 45, 35, 25, 10, 5, 2,5.
- Cálculo: por lado = (objetivo − barra − trabas) ÷ 2. Se reparte del disco más pesado al más liviano (todos los discos son múltiplos del más chico, así que si el peso existe, sale exacto). Lo que sobra no se puede armar: cargado = barra + trabas + 2·suma; siguiente = cargado + 2·disco más chico.
- Se calcula en centésimas enteras para evitar errores de redondeo.

## Entradas
Unidad (kg/lb), peso objetivo (hasta 500 kg / 1100 lb), barra, juego de discos (solo kg), trabas (solo kg).

## Casos de prueba (a mano)
1. kg, barra 20, gimnasio, 100 → por lado 20+20.
2. 60 → 20.
3. 20 → nada, cargado 20.
4. 142,5 → 20+20+20+1,25.
5. 101 → 20+20, cargado 100, siguiente 102,5.
6. competición, trabas, 100 → 25+10+2,5.
7. competición, trabas, 250 → 25×4 + 10 + 2,5.
8. lb, barra 45, 225 → 45+45.
9. lb 135 → 45. 10. lb 315 → 45×3. 11. lb 185 → 45+25.
12. kg barra 15, 50 → 15+2,5.
13. objetivo 10 con barra 20 → no se puede (menos que la barra).
14. competición sin trabas, 100,5 → 25+15, cargado 100, siguiente 101.

## Límites
Supone discos ilimitados de cada peso y barra y trabas con su peso nominal. Los discos de hierro baratos pueden pesar distinto de lo que dicen.
