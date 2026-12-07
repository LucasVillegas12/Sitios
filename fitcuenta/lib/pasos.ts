// Calorías por pasos: ecuación de caminata del ACSM (VO2 = 3,5 + 0,1 × m/min), 1 L O2 ≈ 5 kcal.
export const SPEEDS = [4, 5, 6] as const; // km/h, dentro del rango válido (50–100 m/min)

export function steps(pasos: number, strideCm: number, kg: number, kmh: number) {
  const km = (Math.max(0, pasos) * Math.max(0, strideCm)) / 100000;
  const min = kmh > 0 ? (km / kmh) * 60 : 0;
  const net = 0.5 * Math.max(0, kg) * km;
  return { km, min, net, gross: net + 0.0175 * Math.max(0, kg) * min };
}

export const stepsPerKm = (strideCm: number) => (strideCm > 0 ? 100000 / strideCm : 0);
