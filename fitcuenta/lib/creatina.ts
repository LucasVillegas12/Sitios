// Dosis de creatina monohidrato según la ISSN (Kreider y colaboradores, JISSN 2017;14:18).
export const LOAD_G_PER_KG = 0.3;
export const MAINT_G_PER_KG = 0.03;
export const MAINT_MIN_G = 3;
export const LOAD_DOSES = 4;

export function creatine(kg: number) {
  const w = Math.max(0, kg);
  const load = w * LOAD_G_PER_KG;
  const maint = Math.max(MAINT_MIN_G, w * MAINT_G_PER_KG);
  return { load, perDose: load / LOAD_DOSES, maint, loadWeek: load * 7 };
}
