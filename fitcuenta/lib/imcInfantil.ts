import tabla from "./imcInfantilLms.json";

// IMC para la edad, OMS 2006 (24-60 meses) y OMS 2007 (61-228 meses). Método LMS (Cole 1990).
export type Sexo = "m" | "f";
type Fila = [number, number, number, number, number];
const filas = tabla as Fila[];

export const EDAD_MIN = 24;
export const EDAD_MAX = 228;

export function lms(sexo: Sexo, meses: number): { L: number; M: number; S: number } | null {
  if (meses < EDAD_MIN || meses > EDAD_MAX) return null;
  const s = sexo === "m" ? 1 : 2;
  const f = filas.find((r) => r[0] === s && r[1] === Math.round(meses));
  return f ? { L: f[2], M: f[3], S: f[4] } : null;
}

export const imc = (kg: number, cm: number) => kg / (cm / 100) ** 2;

const valor = (L: number, M: number, S: number, z: number) => M * (1 + L * S * z) ** (1 / L);

export function puntajeZ(sexo: Sexo, meses: number, v: number): number | null {
  const p = lms(sexo, meses);
  if (!p) return null;
  const { L, M, S } = p;
  const z = ((v / M) ** L - 1) / (L * S);
  if (meses <= 60 || Math.abs(z) <= 3) return z;
  // Corrección OMS (anthroplus) para |z| > 3 en 5-19 años.
  if (z > 3) {
    const sd3 = valor(L, M, S, 3), sd23 = sd3 - valor(L, M, S, 2);
    return 3 + (v - sd3) / sd23;
  }
  const sdm3 = valor(L, M, S, -3), sd23 = valor(L, M, S, -2) - sdm3;
  return -3 + (v - sdm3) / sd23;
}

// Φ(z) con la aproximación de Abramowitz y Stegun 26.2.17 (error < 7,5e-8).
export function percentil(z: number): number {
  const t = 1 / (1 + 0.2316419 * Math.abs(z));
  const d = 0.3989422804014327 * Math.exp((-z * z) / 2);
  const p = d * t * (0.31938153 + t * (-0.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429))));
  return (z > 0 ? 1 - p : p) * 100;
}

export function imcParaZ(sexo: Sexo, meses: number, z: number): number | null {
  const p = lms(sexo, meses);
  return p ? valor(p.L, p.M, p.S, z) : null;
}

export type Clase = "delgadez grave" | "delgadez" | "emaciación grave" | "emaciación" | "normal" | "riesgo de sobrepeso" | "sobrepeso" | "obesidad";

export function clasificar(meses: number, z: number): Clase {
  if (meses < 60) {
    if (z > 3) return "obesidad";
    if (z > 2) return "sobrepeso";
    if (z > 1) return "riesgo de sobrepeso";
    if (z < -3) return "emaciación grave";
    if (z < -2) return "emaciación";
    return "normal";
  }
  if (z > 2) return "obesidad";
  if (z > 1) return "sobrepeso";
  if (z < -3) return "delgadez grave";
  if (z < -2) return "delgadez";
  return "normal";
}
