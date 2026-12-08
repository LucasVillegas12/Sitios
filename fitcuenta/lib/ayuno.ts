import { aMin, fmtHora } from "./sueno";
export { aMin, fmtHora };
const DIA = 24 * 60;
const mod = (m: number) => ((Math.round(m) % DIA) + DIA) % DIA;

export type Protocolo = "12/12" | "14/10" | "16/8" | "18/6" | "20/4";
/** Horas de ayuno de cada protocolo de alimentación con restricción horaria. */
export const AYUNO: Record<Protocolo, number> = { "12/12": 12, "14/10": 14, "16/8": 16, "18/6": 18, "20/4": 20 };
export const ventana = (p: Protocolo) => 24 - AYUNO[p];

/** Desde la hora de la primera comida: [inicio, fin] de la ventana de comidas, en minutos desde medianoche. */
export const desdePrimera = (primera: number, p: Protocolo): [number, number] => [mod(primera), mod(primera + ventana(p) * 60)];
/** Desde la hora de la última comida: [inicio, fin] de la ventana para que el ayuno sea completo. */
export const desdeUltima = (ultima: number, p: Protocolo): [number, number] => [mod(ultima - ventana(p) * 60), mod(ultima)];
/** Hora en que termina el ayuno si la última comida fue a `ultima`. */
export const finAyuno = (ultima: number, p: Protocolo) => mod(ultima + AYUNO[p] * 60);
