# Ficha: Calculadora de ayuno intermitente

- Slug: `nutricion/ayuno-intermitente`
- Búsqueda principal: "ayuno intermitente 16/8 horarios" / "calculadora ayuno intermitente".

## Competidores y huecos
- Blogs y apps en español: dan un horario fijo de ejemplo, sin adaptarlo a la persona, y prometen más pérdida de peso que una dieta común.
- Ventajas nuestras: (1) parte de tu primera o tu última comida y muestra todos los protocolos a la vez; (2) honestidad con la evidencia (ensayos que igualan calorías no muestran ventaja) y contraindicaciones claras.

## Fórmulas y fuente
- Ventana = 24 − horas de ayuno. Fin = primera + ventana; inicio = última − ventana; fin del ayuno = última + horas de ayuno (mod 24 h).
- de Cabo y Mattson, NEJM 2019; Patterson y Sears, Annu Rev Nutr 2017; Lowe y col., JAMA Intern Med 2020; Liu y col., NEJM 2022.

## Entradas
Modo (primera / última comida); hora 0-23; minutos 0-59; protocolo 12/12, 14/10, 16/8, 18/6, 20/4.

## Casos de prueba (a mano)
Ventanas 12, 10, 8, 6, 4 h. Primera 12:00: 16/8 → 12-20; 18/6 → 12-18; 20/4 → 12-16; 14/10 → 12-22. Primera 8:30, 16/8 → 8:30-16:30. Primera 18:00, 12/12 → 18:00-6:00. Última 20:00, 16/8 → 12-20. Última 21:00, 18/6 → 15-21. Última 2:00, 20/4 → 22:00-2:00. Fin de ayuno desde 20:00: 16/8 → 12:00; 20/4 → 16:00.

## Límites
Ordena horarios, no calorías. No recomendado sin control médico en embarazo/lactancia, menores, diabetes con medicación o antecedentes de TCA.
