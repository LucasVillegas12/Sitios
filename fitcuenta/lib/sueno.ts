/** Ciclo de sueño promedio en minutos (Carskadon y Dement: 70-120 min, ~90 de media). */
export const CICLO = 90;
const DIA = 24 * 60;
const mod = (m: number) => ((Math.round(m) % DIA) + DIA) % DIA;

/** Minutos desde medianoche. */
export const aMin = (h: number, m: number) => mod(h * 60 + m);
export const fmtHora = (min: number) => { const x = mod(min); return `${Math.floor(x / 60)}:${String(x % 60).padStart(2, "0")}`; };

/** Hora de acostarse para despertar a `despertar` con `ciclos` completos. */
export const horaAcostarse = (despertar: number, ciclos: number, latencia = 15) => mod(despertar - latencia - ciclos * CICLO);
/** Hora de despertar si te acostás a `acostarse` y dormís `ciclos` completos. */
export const horaDespertar = (acostarse: number, ciclos: number, latencia = 15) => mod(acostarse + latencia + ciclos * CICLO);
export const horasDeSueno = (ciclos: number) => (ciclos * CICLO) / 60;

export type Edad = "14-17" | "18-25" | "26-64" | "65+";
/** Horas recomendadas, National Sleep Foundation (Hirshkowitz y col., Sleep Health 2015). */
export const RECOMENDADO: Record<Edad, [number, number]> = { "14-17": [8, 10], "18-25": [7, 9], "26-64": [7, 9], "65+": [7, 8] };
export function evaluar(edad: Edad, horas: number): "poco" | "ok" | "mucho" {
  const [a, b] = RECOMENDADO[edad];
  return horas < a ? "poco" : horas > b ? "mucho" : "ok";
}
