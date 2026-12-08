import { describe, expect, it } from "vitest";
import { creatine } from "./creatina";

describe("creatina", () => {
  it.each([
    [50, 15, 3.75, 3], [60, 18, 4.5, 3], [70, 21, 5.25, 3], [80, 24, 6, 3], [90, 27, 6.75, 3],
    [100, 30, 7.5, 3], [110, 33, 8.25, 3.3], [120, 36, 9, 3.6], [150, 45, 11.25, 4.5], [40, 12, 3, 3],
  ])("%s kg", (kg, load, dose, maint) => {
    const r = creatine(kg);
    expect(r.load).toBeCloseTo(load, 6);
    expect(r.perDose).toBeCloseTo(dose, 6);
    expect(r.maint).toBeCloseTo(maint, 6);
  });
  it("carga de 7 días", () => expect(creatine(70).loadWeek).toBeCloseTo(147, 6));
  it("más peso, más carga", () => expect(creatine(90).load).toBeGreaterThan(creatine(60).load));
  it("mantenimiento nunca baja de 3 g", () => expect(creatine(0).maint).toBe(3));
});
