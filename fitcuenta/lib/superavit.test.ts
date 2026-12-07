import { describe, expect, it } from "vitest";
import { RITMO, gananciaSemanal, planSuperavit, ritmoExcesivo, semanasAMeta, superavitDiario } from "./superavit";

describe("superávit calórico", () => {
  it.each([
    [70, 0.25, 0.175, 192.5], [70, 0.5, 0.35, 385], [80, 0.25, 0.2, 220], [80, 0.5, 0.4, 440],
    [60, 0.5, 0.3, 330], [90, 0.25, 0.225, 247.5], [100, 0.5, 0.5, 550], [50, 0.25, 0.125, 137.5],
    [75, 0.375, 0.28125, 309.375], [65, 0.4, 0.26, 286],
  ])("%s kg a %s %% → %s kg/sem, %s kcal", (p, r, kg, kcal) => {
    expect(gananciaSemanal(p, r)).toBeCloseTo(kg, 6);
    expect(superavitDiario(gananciaSemanal(p, r))).toBeCloseTo(kcal, 4);
  });
  it("TDEE 2500 + 385", () => {
    const r = planSuperavit(70, 0.5, 2500);
    expect(r.objetivo).toBeCloseTo(2885, 4);
    expect(r.pctTdee).toBeCloseTo(15.4, 4);
  });
  it("semanas a la meta", () => expect(semanasAMeta(70, 75, 0.35)).toBeCloseTo(14.29, 2));
  it("meta no mayor → null", () => {
    expect(semanasAMeta(70, 70, 0.35)).toBeNull();
    expect(semanasAMeta(70, 65, 0.35)).toBeNull();
  });
  it("aviso de exceso", () => {
    expect(ritmoExcesivo(0.8)).toBe(true);
    expect(ritmoExcesivo(0.5)).toBe(false);
  });
  it("más experiencia, ritmo menor", () => {
    expect(RITMO.principiante).toBeGreaterThan(RITMO.intermedio);
    expect(RITMO.intermedio).toBeGreaterThan(RITMO.avanzado);
  });
});
