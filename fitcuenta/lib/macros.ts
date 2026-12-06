/** Proteína por kg (ISSN, Jäger et al. 2017) y grasa por % de calorías (AMDR, IOM 2005). */
export const PROTEIN_PER_KG = ["1.4", "1.6", "1.8", "2.0"] as const;
export const FAT_PCT = ["20", "25", "30", "35"] as const;
export const CARB_MIN_PCT = 45;

/** Gramos de cada macro. Carbohidratos = resto de calorías (Atwater 4/9/4), mínimo 0. */
export function macros(kcal: number, weightKg: number, proteinPerKg: number, fatPct: number) {
  const protein = weightKg * proteinPerKg;
  const fat = (kcal * fatPct) / 100 / 9;
  const carbs = Math.max(0, (kcal - protein * 4 - fat * 9) / 4);
  const pct = (g: number, f: number) => (kcal > 0 ? (g * f * 100) / kcal : 0);
  return { protein, fat, carbs, proteinPct: pct(protein, 4), fatPct: pct(fat, 9), carbsPct: pct(carbs, 4) };
}
