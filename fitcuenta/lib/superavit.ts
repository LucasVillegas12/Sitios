import { KCAL_PER_KG } from "./deficit";

export type Nivel = "principiante" | "intermedio" | "avanzado";

/** Ritmo de ganancia en % del peso por semana (Iraki et al., Sports 2019;7(7):154: 0,25–0,5 %). */
export const RITMO: Record<Nivel, number> = { principiante: 0.5, intermedio: 0.375, avanzado: 0.25 };
export const RITMO_MAX_RECOMENDADO = 0.5;

/** Kilos ganados por semana con un ritmo en % del peso. */
export const gananciaSemanal = (pesoKg: number, ritmoPct: number) => (pesoKg * ritmoPct) / 100;

/** Superávit diario (kcal) para ganar `kgSemana` kilos por semana. */
export const superavitDiario = (kgSemana: number) => (kgSemana * KCAL_PER_KG) / 7;

/** Semanas para llegar a la meta; null si la meta no es mayor al peso actual. */
export function semanasAMeta(pesoKg: number, metaKg: number, kgSemana: number): number | null {
  if (metaKg <= pesoKg || kgSemana <= 0) return null;
  return (metaKg - pesoKg) / kgSemana;
}

export const ritmoExcesivo = (ritmoPct: number) => ritmoPct > RITMO_MAX_RECOMENDADO;

export function planSuperavit(pesoKg: number, ritmoPct: number, tdee: number) {
  const kgSemana = gananciaSemanal(pesoKg, ritmoPct);
  const superavit = superavitDiario(kgSemana);
  return { kgSemana, superavit, objetivo: tdee + superavit, pctTdee: (superavit / tdee) * 100 };
}
