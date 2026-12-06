/**
 * Rangos de proteína en g por kg de peso.
 * Sedentario: RDA 0,8 g/kg (IOM 2005); 65+ años: 1,0–1,2 g/kg (PROT-AGE, Bauer et al. 2013).
 * Activo: 1,4–2,0 g/kg (ISSN, Jäger et al. 2017). Fuerza: 1,6–2,2 g/kg (Morton et al. 2018).
 */
export const PROFILES = [
  { id: "sed", label: "Sedentario", detail: "Sin ejercicio regular", min: 0.8, max: 1.0, older: [1.0, 1.2] },
  { id: "act", label: "Activo", detail: "Caminar, correr, deportes", min: 1.4, max: 1.6, older: [1.2, 1.5] },
  { id: "fza", label: "Entreno de fuerza", detail: "Pesas o calistenia para ganar o mantener músculo", min: 1.6, max: 2.2, older: [1.6, 2.2] },
] as const;
export type Profile = (typeof PROFILES)[number]["id"];

/** Gramos por día (mínimo, máximo, objetivo = punto medio) y por comida. */
export function protein(weightKg: number, profile: Profile, age: number, meals: number) {
  const p = PROFILES.find((x) => x.id === profile)!;
  const [lo, hi] = age >= 65 ? p.older : [p.min, p.max];
  const min = weightKg * lo, max = weightKg * hi, target = (min + max) / 2;
  return { lo, hi, min, max, target, perMeal: target / meals };
}
