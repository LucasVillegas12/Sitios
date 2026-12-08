// Puntajes de powerlifting para comparar levantadores de distinto peso corporal.
// DOTS: coeficientes publicados por OpenPowerlifting (Tim Konertz, 2019) y adoptados
// por la BVDK; peso acotado a 40-210 kg (hombres) y 40-150 kg (mujeres).
// Wilks: Robert Wilks (1994), coeficientes originales usados por la IPF hasta 2019.
export type Sexo = "h" | "m";

const DOTS = {
  h: [-0.000001093, 0.0007391293, -0.1918759221, 24.0900756, -307.75076],
  m: [-0.0000010706, 0.0005158568, -0.1126655495, 13.6175032, -57.96288],
};
const DOTS_RANGE = { h: [40, 210], m: [40, 150] };
const WILKS = {
  h: [-216.0475144, 16.2606339, -0.002388645, -0.00113732, 7.01863e-6, -1.291e-8],
  m: [594.31747775582, -27.23842536447, 0.82112226871, -0.00930733913, 4.731582e-5, -9.054e-8],
};
const WILKS_RANGE = { h: [40, 201.9], m: [26.51, 154.53] };

const clamp = (x: number, [lo, hi]: number[]) => Math.min(hi, Math.max(lo, x));

export function dots(total: number, bw: number, s: Sexo) {
  const x = clamp(bw, DOTS_RANGE[s]);
  const [a, b, c, d, e] = DOTS[s];
  return (total * 500) / (a * x ** 4 + b * x ** 3 + c * x ** 2 + d * x + e);
}

export function wilks(total: number, bw: number, s: Sexo) {
  const x = clamp(bw, WILKS_RANGE[s]);
  const k = WILKS[s];
  const den = k.reduce((acc, c, i) => acc + c * x ** i, 0);
  return (total * 500) / den;
}
