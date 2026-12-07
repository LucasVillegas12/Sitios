import { bmr, type Sex } from "./formulas";

/** Mifflin-St Jeor (Am J Clin Nutr 1990;51:241-247). */
export const mifflin = bmr;

/** Harris-Benedict revisada por Roza y Shizgal (Am J Clin Nutr 1984;40:168-182). */
export function harrisBenedict(sex: Sex, w: number, h: number, age: number): number {
  return sex === "m" ? 88.362 + 13.397 * w + 4.799 * h - 5.677 * age : 447.593 + 9.247 * w + 3.098 * h - 4.33 * age;
}

/** Katch-McArdle: 370 + 21,6 × masa magra (kg). Necesita el % de grasa. */
export function katchMcArdle(w: number, grasaPct: number): number {
  return 370 + 21.6 * w * (1 - grasaPct / 100);
}
