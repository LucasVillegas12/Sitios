/**
 * Fórmulas de peso ideal: kg = base + k × pulgadas por encima de 5 pies (152,4 cm).
 * Devine 1974, Robinson 1983, Miller 1983, Hamwi 1964. Rango saludable: IMC 18,5–24,9 (OMS).
 */
export const FORMULAS = [
  { id: "devine", label: "Devine (1974)", m: [50, 2.3], f: [45.5, 2.3] },
  { id: "robinson", label: "Robinson (1983)", m: [52, 1.9], f: [49, 1.7] },
  { id: "miller", label: "Miller (1983)", m: [56.2, 1.41], f: [53.1, 1.36] },
  { id: "hamwi", label: "Hamwi (1964)", m: [48, 2.7], f: [45.5, 2.2] },
] as const;
export type Sex = "m" | "f";

export function idealWeight(heightCm: number, sex: Sex) {
  const over = Math.max(0, heightCm / 2.54 - 60);
  const byFormula = FORMULAS.map((x) => ({ id: x.id, label: x.label, kg: x[sex][0] + x[sex][1] * over }));
  const kgs = byFormula.map((x) => x.kg);
  const m2 = (heightCm / 100) ** 2;
  return {
    byFormula,
    min: Math.min(...kgs), max: Math.max(...kgs),
    avg: kgs.reduce((a, b) => a + b, 0) / kgs.length,
    bmiMin: 18.5 * m2, bmiMax: 24.9 * m2,
  };
}
