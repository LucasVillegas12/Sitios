import type { Sex } from "./formulas";

export type Riesgo = "bajo" | "aumentado" | "alto";

/** Índice cintura-cadera. Cortes OMS 2008: riesgo sustancialmente aumentado H ≥ 0,90, M ≥ 0,85. */
export const icc = (cintura: number, cadera: number) => cintura / cadera;
export const riesgoIcc = (sex: Sex, v: number): Riesgo => (v >= (sex === "m" ? 0.9 : 0.85) ? "alto" : "bajo");

/** Perímetro de cintura. OMS 2008: H ≥ 94 aumentado, ≥ 102 alto; M ≥ 80 aumentado, ≥ 88 alto. */
export function riesgoCintura(sex: Sex, cm: number): Riesgo {
  const [a, b] = sex === "m" ? [94, 102] : [80, 88];
  return cm >= b ? "alto" : cm >= a ? "aumentado" : "bajo";
}

/** Índice cintura-altura. NICE 2022 (NG246/CG189): < 0,5 sano, 0,5 a < 0,6 aumentado, ≥ 0,6 alto. */
export const ica = (cintura: number, altura: number) => cintura / altura;
export const riesgoIca = (v: number): Riesgo => (v >= 0.6 ? "alto" : v >= 0.5 ? "aumentado" : "bajo");

/** Cintura máxima (cm) para quedar por debajo de 0,5 de índice cintura-altura. */
export const cinturaMaxIca = (altura: number) => altura * 0.5;
