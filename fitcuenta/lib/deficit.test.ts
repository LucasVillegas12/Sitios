import { describe, expect, it } from "vitest";
import { clampDeficit, daysToLose, deficitFor, tooFast, weeklyLoss } from "./deficit";

describe("déficit calórico", () => {
  it.each([
    [5, 500, 77], [1, 500, 15.4], [10, 750, 102.67], [2, 1000, 15.4], [3, 300, 77],
    [8, 400, 154], [15, 600, 192.5], [0.5, 250, 15.4], [20, 1000, 154], [4, 550, 56],
  ])("%s kg con %s kcal → %s días", (kg, d, days) => {
    expect(daysToLose(kg, d)).toBeCloseTo(days, 2);
  });
  it("inverso: 6 kg en 84 días → 550 kcal", () => expect(deficitFor(6, 84)).toBeCloseTo(550, 6));
  it("ritmo semanal", () => expect(weeklyLoss(500)).toBeCloseTo(0.4545, 4));
  it("aviso por ritmo", () => {
    expect(tooFast(40, 1000)).toBe(true);
    expect(tooFast(80, 500)).toBe(false);
  });
  it("recorta el déficit", () => {
    expect(clampDeficit(50)).toBe(100);
    expect(clampDeficit(3000)).toBe(1500);
  });
  it("ida y vuelta", () => expect(deficitFor(7, daysToLose(7, 640))).toBeCloseTo(640, 6));
  it("más déficit, menos días", () => expect(daysToLose(5, 800)).toBeLessThan(daysToLose(5, 400)));
});
