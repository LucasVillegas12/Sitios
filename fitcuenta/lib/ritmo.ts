export const DISTANCIAS = [
  { id: "5", label: "5 km", km: 5 },
  { id: "10", label: "10 km", km: 10 },
  { id: "21", label: "Media maratón", km: 21.0975 },
  { id: "42", label: "Maratón", km: 42.195 },
] as const;

/** Ritmo en segundos por km. */
export const ritmo = (seg: number, km: number) => seg / km;
/** Velocidad en km/h. */
export const velocidad = (seg: number, km: number) => (km * 3600) / seg;
/** Tiempo total a un ritmo dado (s/km). */
export const tiempoConRitmo = (ritmoSeg: number, km: number) => ritmoSeg * km;

/** Predicción de Riegel (American Scientist 1981;69:285-290): t2 = t1 × (d2/d1)^1,06. */
export const riegel = (t1: number, d1: number, d2: number, k = 1.06) => t1 * Math.pow(d2 / d1, k);

/** 3930 → "1:05:30"; 300 → "5:00". */
export function fmtTiempo(seg: number): string {
  const s = Math.round(seg), h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), r = s % 60;
  const mm = h ? String(m).padStart(2, "0") : String(m);
  return (h ? `${h}:` : "") + `${mm}:${String(r).padStart(2, "0")}`;
}

/** Marcas para la tabla de parciales: cada km hasta 10 km, cada 5 km en distancias largas, más la llegada. */
export function marcas(km: number): number[] {
  const paso = km <= 10 ? 1 : 5, out: number[] = [];
  for (let x = paso; x < km - 1e-9; x += paso) out.push(x);
  out.push(km);
  return out;
}
