import { describe, expect, it } from "vitest";
import { fcMaxFox, fcMaxTanaka, fcObjetivo, zonas } from "./cardio";

describe("frecuencia cardíaca", () => {
  it.each([[30, 187], [40, 180], [50, 173], [20, 194], [65, 162.5]])("Tanaka %s años = %s", (e, fc) => expect(fcMaxTanaka(e)).toBeCloseTo(fc, 9));
  it("220 − edad", () => expect(fcMaxFox(30)).toBe(190));
  it.each([
    [180, 0.7, 60, 144], [180, 0.5, 60, 120], [180, 0.9, 60, 168], [180, 1, 60, 180], [190, 0.8, 50, 162],
    [180, 0.6, null, 108], [200, 0.85, null, 170],
  ] as const)("FC máx %s al %s con reposo %s = %s", (max, p, rep, fc) => expect(fcObjetivo(max, p, rep)).toBeCloseTo(fc, 9));
  it("cinco zonas contiguas que terminan en la FC máxima", () => {
    const z = zonas(180, 60);
    expect(z).toHaveLength(5);
    for (let i = 1; i < 5; i++) expect(z[i].min).toBeCloseTo(z[i - 1].max, 9);
    expect(z[4].max).toBe(180);
  });
  it("Karvonen da zonas más altas que el % de FC máx", () => expect(zonas(180, 60)[1].min).toBeGreaterThan(zonas(180)[1].min));
  it("a más edad, menor FC máxima", () => expect(fcMaxTanaka(60)).toBeLessThan(fcMaxTanaka(30)));
});
