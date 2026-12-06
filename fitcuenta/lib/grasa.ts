export type Sex = "m" | "f";
const L = Math.log10;

/** % de grasa corporal, método US Navy (Hodgdon y Beckett, 1984), medidas en cm. */
export function navyBodyFat(sex: Sex, height: number, neck: number, waist: number, hip = 0): number {
  const d = sex === "m"
    ? 1.0324 - 0.19077 * L(waist - neck) + 0.15456 * L(height)
    : 1.29579 - 0.35004 * L(waist + hip - neck) + 0.221 * L(height);
  return 495 / d - 450;
}

/** Categorías del American Council on Exercise (ACE). */
export const CATS: Record<Sex, { label: string; from: number }[]> = {
  m: [{ label: "Grasa esencial", from: 2 }, { label: "Atletas", from: 6 }, { label: "En forma", from: 14 }, { label: "Promedio", from: 18 }, { label: "Obesidad", from: 25 }],
  f: [{ label: "Grasa esencial", from: 10 }, { label: "Atletas", from: 14 }, { label: "En forma", from: 21 }, { label: "Promedio", from: 25 }, { label: "Obesidad", from: 32 }],
};

export function category(sex: Sex, pct: number): string {
  const c = CATS[sex];
  let r = pct < c[0].from ? "Por debajo de la grasa esencial" : c[0].label;
  for (const x of c) if (pct >= x.from) r = x.label;
  return r;
}

export function bodyFat(sex: Sex, height: number, neck: number, waist: number, hip: number, weight: number) {
  const pct = navyBodyFat(sex, height, neck, waist, hip);
  const fatKg = (weight * pct) / 100;
  return { pct, fatKg, leanKg: weight - fatKg, category: category(sex, pct) };
}
