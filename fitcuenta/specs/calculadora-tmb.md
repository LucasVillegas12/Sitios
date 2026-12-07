# Ficha: Calculadora de TMB (metabolismo basal)

- Slug: `nutricion/calculadora-tmb`
- Búsqueda principal: "calculadora TMB" / "tasa metabólica basal" / "metabolismo basal calculadora".

## Competidores y huecos
- miniwebtool, Omni, enfaf, apps. Suelen usar una sola fórmula (a menudo la Harris-Benedict original de 1919) sin decir cuál ni comparar.
- Ventajas nuestras: (1) tres fórmulas lado a lado y cuál conviene; (2) Katch-McArdle si sabés tu % de grasa (enlace a la calculadora de grasa); (3) tabla de gasto diario por nivel de actividad; (4) mismos números que la calculadora de calorías.

## Fórmulas
- Mifflin-St Jeor: 10P + 6,25A − 5E + 5 (hombre) / −161 (mujer) (Mifflin MD y col., Am J Clin Nutr 1990;51:241-247). Recomendada: fue la más precisa en la revisión de Frankenfield y col., J Am Diet Assoc 2005;105:775-789.
- Harris-Benedict revisada (Roza y Shizgal, Am J Clin Nutr 1984;40:168-182): H 88,362 + 13,397P + 4,799A − 5,677E; M 447,593 + 9,247P + 3,098A − 4,330E.
- Katch-McArdle: 370 + 21,6 × masa magra.
- Gasto diario = TMB × factor de actividad (los mismos de la calculadora de calorías).

## Casos de prueba (a mano)
Mifflin: H 80/180/30 → 1780; M 60/165/30 → 1320,25; H 100/175/50 → 1848,75; M 70/160/45 → 1314.
Harris-Benedict: H 80/180/30 → 1853,632; M 60/165/30 → 1383,683; H 100/175/50 → 1984,037.
Katch-McArdle: 80 kg 20 % → 1752,4; 60 kg 30 % → 1277,2; 70 kg 0 % → 1882.

## Límites
Estimaciones para adultos; error individual de ±10 % o más. No válidas en embarazo, enfermedad, menores o atletas muy musculosos (ahí Katch-McArdle es mejor).
