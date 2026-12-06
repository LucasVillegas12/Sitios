import { describe, expect, it } from "vitest";
import { ACTIVITIES, burned } from "./met";

describe("calorías quemadas (MET)", () => {
  it.each([
    [4.3, 70, 30, 158.0], [9.8, 70, 30, 360.2], [8.3, 60, 45, 392.2], [11.8, 80, 20, 330.4],
    [6.8, 75, 60, 535.5], [8.0, 90, 60, 756.0], [2.5, 55, 60, 144.4], [3.5, 80, 45, 220.5],
    [6.0, 80, 45, 378.0], [5.8, 65, 30, 197.9], [9.8, 100, 10, 171.5], [1.0, 70, 60, 73.5],
  ])("MET %s · %s kg · %s min", (met, kg, min, kcal) => {
    expect(burned(met, kg, min).gross).toBeCloseTo(kcal, 0);
  });
  it("MET 1 da netas 0", () => expect(burned(1, 70, 60).net).toBe(0));
  it("netas = brutas − 1 MET", () => {
    const r = burned(8.3, 72, 40);
    expect(r.gross - r.net).toBeCloseTo(burned(1, 72, 40).gross, 6);
  });
  it("lineal en peso y minutos", () => {
    expect(burned(6, 140, 30).gross).toBeCloseTo(2 * burned(6, 70, 30).gross, 6);
    expect(burned(6, 70, 60).gross).toBeCloseTo(2 * burned(6, 70, 30).gross, 6);
  });
  it("ids únicos y MET válidos", () => {
    expect(new Set(ACTIVITIES.map((a) => a.id)).size).toBe(ACTIVITIES.length);
    for (const a of ACTIVITIES) expect(a.met).toBeGreaterThan(1);
  });
});
