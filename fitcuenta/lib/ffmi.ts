import type { Sex } from "./formulas";

/** Masa magra (kg) a partir del % de grasa. */
export const masaMagra = (peso: number, grasaPct: number) => peso * (1 - grasaPct / 100);

/** Masa magra estimada sin % de grasa. Boer P, Am J Physiol 1984;247:F632-F636. */
export function masaMagraBoer(sex: Sex, peso: number, alturaCm: number): number {
  return sex === "m" ? 0.407 * peso + 0.267 * alturaCm - 19.2 : 0.252 * peso + 0.473 * alturaCm - 48.3;
}

/** FFMI = masa magra ÷ altura²; normalizado a 1,80 m (Kouri y col., Clin J Sport Med 1995;5:223-228). */
export function ffmi(magra: number, alturaCm: number) {
  const m = alturaCm / 100, bruto = magra / (m * m);
  return { bruto, normalizado: bruto + 6.1 * (1.8 - m) };
}

/** Masa magra necesaria para un FFMI normalizado dado. */
export const magraParaFfmi = (objetivo: number, alturaCm: number) => {
  const m = alturaCm / 100;
  return (objetivo - 6.1 * (1.8 - m)) * m * m;
};
