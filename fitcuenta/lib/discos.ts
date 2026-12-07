// Calculadora de discos para la barra. Fuente de pesos y colores: IPF Technical Rules Book.
export type Juego = "gimnasio" | "competicion" | "lb";

export const JUEGOS: Record<Juego, number[]> = {
  gimnasio: [20, 15, 10, 5, 2.5, 1.25],
  competicion: [25, 20, 15, 10, 5, 2.5, 1.25, 0.5],
  lb: [45, 35, 25, 10, 5, 2.5],
};

// Colores IPF por peso en kg (los de libras son de hierro, sin color reglamentario).
export const COLOR_KG: Record<number, string> = {
  25: "#e0302b", 20: "#2563eb", 15: "#f2c200", 10: "#22a34a", 5: "#f4f4f4", 2.5: "#1f1f1f", 1.25: "#b8bcc2", 0.5: "#b8bcc2",
};

export type Armado = {
  posible: boolean; // false si el objetivo es menor que barra + trabas
  porLado: number[]; // discos de un lado, del más pesado al más liviano
  cargado: number; // peso total que queda armado
  exacto: boolean;
  siguiente: number; // próximo peso armable por arriba (igual a cargado si es exacto)
};

const C = (x: number) => Math.round(x * 100); // centésimas enteras

export function armarBarra(objetivo: number, barra: number, trabas: number, discos: number[]): Armado {
  const base = barra + trabas;
  if (!(objetivo >= base)) return { posible: false, porLado: [], cargado: base, exacto: false, siguiente: base };
  let resto = Math.floor((C(objetivo) - C(base)) / 2);
  const porLado: number[] = [];
  for (const d of [...discos].sort((a, b) => b - a)) {
    while (resto >= C(d)) { porLado.push(d); resto -= C(d); }
  }
  const suma = porLado.reduce((s, d) => s + C(d), 0);
  const cargado = (C(base) + 2 * suma) / 100;
  const exacto = C(cargado) === C(objetivo);
  const minimo = Math.min(...discos);
  return { posible: true, porLado, cargado, exacto, siguiente: exacto ? cargado : (C(cargado) + 2 * C(minimo)) / 100 };
}

// Agrupa [20,20,1.25] en [[20,2],[1.25,1]].
export function agrupar(discos: number[]): [number, number][] {
  const out: [number, number][] = [];
  for (const d of discos) {
    const last = out[out.length - 1];
    if (last && last[0] === d) last[1]++; else out.push([d, 1]);
  }
  return out;
}
