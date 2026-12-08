import { describe, expect, it } from "vitest";
import { clasificar, imc, imcParaZ, lms, percentil, puntajeZ } from "./imcInfantil";

describe("IMC infantil OMS", () => {
  it.each([
    ["m", 24, 12, 86, 16.22, 0.39, 65.2], ["f", 36, 14, 95, 15.51, 0.09, 53.5], ["m", 48, 16, 103, 15.08, -0.2, 42.0],
    ["f", 60, 18, 110, 14.88, -0.27, 39.3], ["m", 72, 20, 116, 14.86, -0.34, 36.6], ["f", 96, 25, 128, 15.26, -0.25, 40.3],
    ["m", 120, 40, 140, 20.41, 1.7, 95.6], ["f", 144, 35, 151, 15.35, -1.36, 8.7], ["m", 168, 70, 168, 24.8, 1.77, 96.2],
    ["f", 180, 48, 160, 18.75, -0.56, 28.6], ["m", 204, 60, 175, 19.59, -0.63, 26.5], ["f", 228, 90, 165, 33.06, 2.56, 99.5],
  ] as const)("%s %s meses %s kg %s cm", (s, m, kg, cm, b, z, p) => {
    const v = imc(kg, cm);
    expect(v).toBeCloseTo(b, 2);
    const zz = puntajeZ(s, m, v)!;
    expect(zz).toBeCloseTo(z, 1);
    expect(Math.abs(zz - z)).toBeLessThan(0.006);
    expect(Math.abs(percentil(zz) - p)).toBeLessThan(0.11);
  });
  it("fuera de rango", () => { expect(lms("m", 23)).toBeNull(); expect(lms("f", 229)).toBeNull(); });
  it("IMC = M da z 0 y percentil 50", () => { const { M } = lms("f", 100)!; expect(puntajeZ("f", 100, M)).toBeCloseTo(0, 9); expect(percentil(0)).toBeCloseTo(50, 6); });
  it("z crece con el peso", () => expect(puntajeZ("m", 130, imc(41, 140))!).toBeGreaterThan(puntajeZ("m", 130, imc(40, 140))!));
  it("imcParaZ invierte puntajeZ", () => expect(puntajeZ("m", 90, imcParaZ("m", 90, 1.5)!)).toBeCloseTo(1.5, 6));
  it("corrección SD23 es continua en z=3", () => { const v = imcParaZ("f", 150, 3)!; expect(puntajeZ("f", 150, v + 1e-6)).toBeCloseTo(3, 4); });
  it.each([[30, 2.5, "sobrepeso"], [30, 1.5, "riesgo de sobrepeso"], [30, -2.5, "emaciación"], [120, 2.5, "obesidad"], [120, 1.5, "sobrepeso"], [120, -3.5, "delgadez grave"], [120, 0, "normal"]] as const)(
    "%s meses z %s → %s", (m, z, c) => expect(clasificar(m, z)).toBe(c));
});
