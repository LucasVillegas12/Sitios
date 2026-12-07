/** Aumento de peso en el embarazo. Fuente: Institute of Medicine (IOM) y National Research Council,
 *  "Weight Gain During Pregnancy: Reexamining the Guidelines", 2009 (tabla S-1 y recomendaciones para gemelos). */
export type Cat = "bajo" | "normal" | "sobrepeso" | "obesidad";

export const imcPrevio = (kg: number, cm: number) => kg / (cm / 100) ** 2;
export const categoria = (imc: number): Cat => (imc < 18.5 ? "bajo" : imc < 25 ? "normal" : imc < 30 ? "sobrepeso" : "obesidad");

/** Aumento total recomendado (kg) a término. Gemelos: sin recomendación para bajo peso (null). */
export const TOTAL: Record<Cat, [number, number]> = { bajo: [12.5, 18], normal: [11.5, 16], sobrepeso: [7, 11.5], obesidad: [5, 9] };
export const TOTAL_GEMELOS: Record<Cat, [number, number] | null> = { bajo: null, normal: [17, 25], sobrepeso: [14, 23], obesidad: [11, 19] };
/** Ritmo semanal en el 2.º y 3.er trimestre (kg/semana), rango IOM. */
export const SEMANAL: Record<Cat, [number, number]> = { bajo: [0.44, 0.58], normal: [0.35, 0.5], sobrepeso: [0.23, 0.33], obesidad: [0.17, 0.27] };
/** Aumento del primer trimestre supuesto por el IOM: 0,5 a 2 kg. */
export const PRIMER: [number, number] = [0.5, 2];

/** Rango esperado (kg) a la semana dada: lineal hasta la semana 13 y luego hacia el total de la semana 40. */
export function rangoSemana(cat: Cat, semana: number, gemelos = false): [number, number] | null {
  const tot = gemelos ? TOTAL_GEMELOS[cat] : TOTAL[cat];
  if (!tot) return null;
  const w = Math.min(Math.max(semana, 0), 40);
  if (w <= 13) return [PRIMER[0] * w / 13, PRIMER[1] * w / 13];
  const f = (w - 13) / 27;
  return [PRIMER[0] + f * (tot[0] - PRIMER[0]), PRIMER[1] + f * (tot[1] - PRIMER[1])];
}

export type Estado = "debajo" | "dentro" | "encima";
export function estado(aumento: number, r: [number, number]): Estado {
  return aumento < r[0] ? "debajo" : aumento > r[1] ? "encima" : "dentro";
}
