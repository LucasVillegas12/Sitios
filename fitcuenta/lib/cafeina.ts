// Cafeína: dosis de rendimiento según la ISSN (Guest y colaboradores, JISSN 2021;18:1)
// y tope diario según EFSA (EFSA Journal 2015;13(5):4102).
export const MIN_MG_PER_KG = 3;
export const MAX_MG_PER_KG = 6;
export const DAILY_CAP = { adulto: 400, embarazo: 200 } as const;
export const SINGLE_CAP = 200;
export type Situacion = keyof typeof DAILY_CAP;

export function caffeine(kg: number, s: Situacion = "adulto") {
  const w = Math.max(0, kg);
  const min = w * MIN_MG_PER_KG;
  const max = w * MAX_MG_PER_KG;
  const cap = DAILY_CAP[s];
  return { min, max, cap, minOk: Math.min(min, cap), maxOk: Math.min(max, cap), overCap: max > cap };
}
