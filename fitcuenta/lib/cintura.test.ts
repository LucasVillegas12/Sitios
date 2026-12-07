import { describe, expect, it } from "vitest";
import { cinturaMaxIca, ica, icc, riesgoCintura, riesgoIca, riesgoIcc } from "./cintura";

describe("cintura-cadera y cintura-altura", () => {
  it.each([[90, 100, 0.9], [80, 100, 0.8], [85, 100, 0.85], [72, 96, 0.75]])("ICC %s/%s = %s", (c, h, r) => expect(icc(c, h)).toBeCloseTo(r, 9));
  it.each([["m", 0.89, "bajo"], ["m", 0.9, "alto"], ["f", 0.84, "bajo"], ["f", 0.85, "alto"]] as const)("ICC %s %s → %s", (s, v, r) => expect(riesgoIcc(s, v)).toBe(r));
  it.each([["m", 93, "bajo"], ["m", 94, "aumentado"], ["m", 102, "alto"], ["f", 79, "bajo"], ["f", 80, "aumentado"], ["f", 88, "alto"]] as const)("cintura %s %s → %s", (s, v, r) => expect(riesgoCintura(s, v)).toBe(r));
  it.each([[85, 170, 0.5], [70, 175, 0.4], [102, 170, 0.6]])("ICA %s/%s = %s", (c, a, r) => expect(ica(c, a)).toBeCloseTo(r, 9));
  it.each([[0.49, "bajo"], [0.5, "aumentado"], [0.59, "aumentado"], [0.6, "alto"]] as const)("ICA %s → %s", (v, r) => expect(riesgoIca(v)).toBe(r));
  it("cintura máxima a 0,5", () => { expect(cinturaMaxIca(180)).toBe(90); expect(ica(cinturaMaxIca(163), 163)).toBeCloseTo(0.5, 9); });
  it("más cintura nunca baja el índice", () => expect(icc(91, 100)).toBeGreaterThan(icc(90, 100)));
});
