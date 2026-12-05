export type Sex = "m" | "f";

/** Mifflin-St Jeor (1990). Peso en kg, altura en cm, edad en años. */
export function bmr(sex: Sex, weightKg: number, heightCm: number, age: number): number {
  return 10 * weightKg + 6.25 * heightCm - 5 * age + (sex === "m" ? 5 : -161);
}

export const ACTIVITY = [
  { id: "sed", label: "Sedentaria", detail: "Poco o nada de ejercicio", factor: 1.2 },
  { id: "lig", label: "Ligera", detail: "1 a 3 días por semana", factor: 1.375 },
  { id: "mod", label: "Moderada", detail: "3 a 5 días por semana", factor: 1.55 },
  { id: "alt", label: "Alta", detail: "6 a 7 días por semana", factor: 1.725 },
  { id: "mal", label: "Muy alta", detail: "Trabajo físico o doble turno", factor: 1.9 },
] as const;

export const GOALS = [
  { id: "bajar", label: "Bajar", delta: -0.2 },
  { id: "mantener", label: "Mantener", delta: 0 },
  { id: "subir", label: "Subir", delta: 0.1 },
] as const;

export function calories(sex: Sex, w: number, h: number, age: number, factor: number, delta: number) {
  const b = bmr(sex, w, h, age);
  const tdee = b * factor;
  const target = tdee * (1 + delta);
  const protein = 1.8 * w;
  const fat = (target * 0.25) / 9;
  const carbs = Math.max(0, (target - protein * 4 - fat * 9) / 4);
  const floor = sex === "m" ? 1500 : 1200;
  return { bmr: b, tdee, target, protein, fat, carbs, belowFloor: target < floor, floor };
}

/** IMC = peso / altura² (OMS). */
export function bmi(weightKg: number, heightCm: number): number {
  const m = heightCm / 100;
  return weightKg / (m * m);
}

export const BMI_CLASSES = [
  { max: 18.5, label: "Bajo peso" },
  { max: 25, label: "Peso normal" },
  { max: 30, label: "Sobrepeso" },
  { max: 35, label: "Obesidad grado I" },
  { max: 40, label: "Obesidad grado II" },
  { max: Infinity, label: "Obesidad grado III" },
] as const;

export function bmiClass(value: number): string {
  return BMI_CLASSES.find((c) => value < c.max)!.label;
}

/** Rango de peso con IMC entre 18,5 y 24,9 para una altura. */
export function healthyRange(heightCm: number): [number, number] {
  const m2 = (heightCm / 100) ** 2;
  return [18.5 * m2, 24.9 * m2];
}

/** 1RM estimado. Epley (1985), Brzycki (1993), Lombardi (1989). */
export function oneRm(weight: number, reps: number) {
  if (reps <= 1) return { epley: weight, brzycki: weight, lombardi: weight, average: weight };
  const epley = weight * (1 + reps / 30);
  const brzycki = (weight * 36) / (37 - reps);
  const lombardi = weight * reps ** 0.1;
  return { epley, brzycki, lombardi, average: (epley + brzycki + lombardi) / 3 };
}

/** Porcentaje del 1RM por repeticiones (tabla de la NSCA, Baechle y Earle). */
export const NSCA_PERCENT: Record<number, number> = {
  1: 100, 2: 95, 3: 93, 4: 90, 5: 87, 6: 85, 7: 83, 8: 80, 9: 77, 10: 75, 12: 67, 15: 65,
};

export function fmt(n: number, digits = 0): string {
  return n.toLocaleString("es", { minimumFractionDigits: digits, maximumFractionDigits: digits });
}
