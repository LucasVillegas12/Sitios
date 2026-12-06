# Ficha: Calorías quemadas por actividad (MET)

- Slug: `nutricion/calorias-quemadas`
- Búsqueda principal: "calorías quemadas" / "cuántas calorías quemo caminando" / "calculadora de calorías quemadas".

## Competidores y huecos
- Muchos dan un número por actividad sin decir el peso ni la intensidad, o usan valores MET sin fuente.
- Ventajas nuestras: (1) valores MET del Compendio de Actividades Físicas con su código; (2) intensidad por velocidad concreta (km/h), no "suave/fuerte"; (3) opción de restar el gasto en reposo (calorías netas), que casi nadie ofrece; (4) enlaza con déficit calórico para traducirlo a tiempo.

## Fórmulas
- kcal = MET × 3,5 × peso (kg) / 200 × minutos (ACSM's Guidelines for Exercise Testing and Prescription; 1 MET = 3,5 ml O₂/kg/min y ≈ 5 kcal por litro de O₂).
- Netas = (MET − 1) × 3,5 × peso / 200 × minutos.
- Valores MET: Ainsworth y colaboradores, 2011 Compendium of Physical Activities, Med Sci Sports Exerc 2011;43(8):1575-1581. Antes de codificar, confirmar cada valor y código en la tabla oficial (pacompendium.com) y su versión 2024 (Herrmann y colaboradores, J Sport Health Sci 2024). Si difieren, usar 2024 y citarla.
- Lista inicial (2011): caminar 5,6 km/h 4,3 · correr 8 km/h 8,3 · 9,7 km/h 9,8 · 12 km/h 11,8 · bici 16–19 km/h 6,8 · 19–22 km/h 8,0 · pesas moderado 3,5 · pesas intenso 6,0 · natación crol suave 5,8 · saltar la cuerda moderado 11,8 · yoga hatha 2,5.

## Entradas
Peso 30–250 kg, actividad (Picker por grupo), duración 1–600 min, interruptor "netas".

## Casos de prueba (a mano, kcal brutas)
- 4,3 · 70 kg · 30 min = 158,0 · 9,8 · 70 · 30 = 360,2 · 8,3 · 60 · 45 = 392,2
- 11,8 · 80 · 20 = 330,4 · 6,8 · 75 · 60 = 535,5 · 8,0 · 90 · 60 = 756,0
- 2,5 · 55 · 60 = 144,4 · 3,5 · 80 · 45 = 220,5 · 6,0 · 80 · 45 = 378,0
- 5,8 · 65 · 30 = 197,9 · 9,8 · 100 · 10 = 171,5 · MET 1,0 · 70 · 60 = 73,5 (netas 0)
- Propiedades: lineal en peso y minutos; netas = brutas − 1 MET.

## Límites
Promedios de adultos; el gasto real varía ±20 % o más por eficiencia, técnica, terreno y estado físico. Los relojes también estiman. No sirve para menores ni para personas con amputaciones o enfermedades que cambian el gasto.
