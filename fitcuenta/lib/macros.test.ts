import { describe, expect, it } from "vitest";
import { macros } from "./macros";

describe("macros", () => {
  it.each([
    [2000, 70, 1.6, 25, 112, 55.56, 263], [2500, 80, 2.0, 30, 160, 83.33, 277.5],
    [1800, 60, 1.8, 25, 108, 50, 229.5], [3000, 90, 1.6, 20, 144, 66.67, 456],
    [1500, 55, 2.0, 35, 110, 58.33, 133.75], [2200, 75, 1.4, 30, 105, 73.33, 280],
    [1200, 100, 2.0, 35, 200, 46.67, 0], [2800, 85, 1.8, 25, 153, 77.78, 372],
    [2000, 50, 1.4, 20, 70, 44.44, 330], [2400, 70, 2.0, 25, 140, 66.67, 310],
  ])("%s kcal, %s kg, %s g/kg, %s%% grasa", (k, w, p, f, P, G, C) => {
    const m = macros(k, w, p, f);
    expect(m.protein).toBeCloseTo(P, 2);
    expect(m.fat).toBeCloseTo(G, 2);
    expect(m.carbs).toBeCloseTo(C, 2);
  });
  it("las calorías cierran", () => {
    const m = macros(2300, 72, 1.8, 30);
    expect(m.protein * 4 + m.fat * 9 + m.carbs * 4).toBeCloseTo(2300, 6);
    expect(m.proteinPct + m.fatPct + m.carbsPct).toBeCloseTo(100, 6);
  });
  it("más proteína, menos carbohidratos", () => expect(macros(2000, 70, 2, 25).carbs).toBeLessThan(macros(2000, 70, 1.4, 25).carbs));
});
