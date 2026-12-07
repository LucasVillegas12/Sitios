import { oneRm } from "./formulas";

// RPE basado en repeticiones en reserva (Zourdos y colaboradores, 2016): RIR = 10 − RPE.
export const RPES = [10, 9.5, 9, 8.5, 8, 7.5, 7, 6.5, 6] as const;

export const rir = (rpe: number) => 10 - rpe;

/**
 * % del 1RM para hacer `reps` repeticiones a un RPE dado.
 * Repeticiones hasta el fallo = reps + RIR; el % sale del promedio de Epley, Brzycki y Lombardi
 * (las mismas fórmulas de la calculadora de 1RM), así que es independiente del peso.
 */
export function pctRpe(reps: number, rpe: number): number {
  const n = reps + rir(rpe);
  return 100 / oneRm(1, n).average;
}

/** 1RM estimado a partir de una serie con RPE. */
export function e1rm(weight: number, reps: number, rpe: number): number {
  return (weight * 100) / pctRpe(reps, rpe);
}

export const redondear = (x: number, paso: number) => Math.round(x / paso) * paso;
