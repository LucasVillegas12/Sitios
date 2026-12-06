// Ingesta adecuada de agua total (EFSA 2010) y extra por ejercicio (ACSM 2007).
export type Sex = "m" | "f";
export type Situation = "none" | "preg" | "lact";
export const BASE: Record<Sex, number> = { m: 2.5, f: 2.0 };
export const EXTRA: Record<Situation, number> = { none: 0, preg: 0.3, lact: 0.7 };
export const FOOD_SHARE = 0.2;
export const SWEAT_L_PER_H = 0.5;
export const GLASS_L = 0.25;

export function water(sex: Sex, situation: Situation, minutes: number) {
  const base = BASE[sex] + (sex === "f" ? EXTRA[situation] : 0);
  const exercise = (Math.max(0, minutes) / 60) * SWEAT_L_PER_H;
  const food = base * FOOD_SHARE;
  const drinks = base - food + exercise;
  return { base, exercise, food, drinks, total: base + exercise, glasses: drinks / GLASS_L };
}
