/** Regla clásica: ~7700 kcal por kg de peso perdido (Wishnofsky, Am J Clin Nutr 1958). */
export const KCAL_PER_KG = 7700;
export const DEFICIT_MIN = 100;
export const DEFICIT_MAX = 1500;

export const clampDeficit = (d: number) => Math.min(DEFICIT_MAX, Math.max(DEFICIT_MIN, d));

/** Días para bajar `kg` con un déficit diario dado. */
export function daysToLose(kg: number, deficit: number): number {
  return (kg * KCAL_PER_KG) / clampDeficit(deficit);
}

/** Déficit diario necesario para bajar `kg` en `days` días. */
export function deficitFor(kg: number, days: number): number {
  return (kg * KCAL_PER_KG) / days;
}

/** Kilos por semana con un déficit diario. */
export function weeklyLoss(deficit: number): number {
  return (deficit * 7) / KCAL_PER_KG;
}

/** Aviso si se pierde más del 1 % del peso actual por semana. */
export function tooFast(weightKg: number, deficit: number): boolean {
  return weeklyLoss(deficit) > weightKg * 0.01;
}
