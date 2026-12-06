// Calorías por actividad: kcal = MET × 3,5 × kg / 200 × min (ACSM).
// Valores MET: Compendium of Physical Activities 2011 (Ainsworth y col.).
export type Activity = { id: string; group: string; name: string; code: string; met: number };

export const ACTIVITIES: Activity[] = [
  { id: "caminar-5-6", group: "Caminar y correr", name: "Caminar a 5,6 km/h", code: "17231", met: 4.3 },
  { id: "correr-8", group: "Caminar y correr", name: "Correr a 8 km/h", code: "12050", met: 8.3 },
  { id: "correr-9-7", group: "Caminar y correr", name: "Correr a 9,7 km/h", code: "12060", met: 9.8 },
  { id: "correr-12", group: "Caminar y correr", name: "Correr a 12 km/h", code: "12090", met: 11.8 },
  { id: "bici-16", group: "Bicicleta", name: "Bici a 16–19 km/h", code: "01020", met: 6.8 },
  { id: "bici-19", group: "Bicicleta", name: "Bici a 19–22 km/h", code: "01030", met: 8.0 },
  { id: "pesas-mod", group: "Gimnasio", name: "Pesas, esfuerzo moderado", code: "02052", met: 3.5 },
  { id: "pesas-int", group: "Gimnasio", name: "Pesas, esfuerzo intenso", code: "02050", met: 6.0 },
  { id: "cuerda", group: "Gimnasio", name: "Saltar la cuerda, ritmo moderado", code: "15552", met: 11.8 },
  { id: "yoga", group: "Gimnasio", name: "Yoga hatha", code: "02150", met: 2.5 },
  { id: "natacion", group: "Natación", name: "Crol suave o moderado", code: "18240", met: 5.8 },
];

export function burned(met: number, weightKg: number, minutes: number) {
  const k = (3.5 * Math.max(0, weightKg)) / 200 * Math.max(0, minutes);
  return { gross: met * k, net: Math.max(0, met - 1) * k };
}
