/** FC máxima estimada. Tanaka, Monahan y Seals, J Am Coll Cardiol 2001;37:153-156. */
export const fcMaxTanaka = (edad: number) => 208 - 0.7 * edad;
/** Fórmula clásica 220 − edad (Fox y Haskell, 1971), solo para comparar. */
export const fcMaxFox = (edad: number) => 220 - edad;

export const ZONAS = [
  { n: 1, nombre: "Muy suave", uso: "Entrada en calor y recuperación", de: 0.5, a: 0.6 },
  { n: 2, nombre: "Suave", uso: "Base aeróbica, podés hablar con frases largas", de: 0.6, a: 0.7 },
  { n: 3, nombre: "Moderada", uso: "Ritmo sostenido, hablás con frases cortas", de: 0.7, a: 0.8 },
  { n: 4, nombre: "Intensa", uso: "Cerca del umbral, cuesta hablar", de: 0.8, a: 0.9 },
  { n: 5, nombre: "Máxima", uso: "Intervalos cortos, no podés hablar", de: 0.9, a: 1 },
] as const;

/**
 * Latidos por minuto para una intensidad.
 * Con FC de reposo: método de Karvonen (Karvonen, Kentala y Mustala, 1957): reposo + (máx − reposo) × %.
 * Sin ella: % de la FC máxima.
 */
export function fcObjetivo(fcMax: number, intensidad: number, fcReposo?: number | null): number {
  return fcReposo == null ? fcMax * intensidad : fcReposo + (fcMax - fcReposo) * intensidad;
}

export function zonas(fcMax: number, fcReposo?: number | null) {
  return ZONAS.map((z) => ({ ...z, min: fcObjetivo(fcMax, z.de, fcReposo), max: fcObjetivo(fcMax, z.a, fcReposo) }));
}
