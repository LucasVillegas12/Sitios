import { describe, expect, it } from "vitest";
import { water } from "./agua";

describe("agua por día", () => {
  it.each([
    ["m", "none", 0, 2.5, 2.0], ["f", "none", 0, 2.0, 1.6], ["f", "preg", 0, 2.3, 1.84], ["f", "lact", 0, 2.7, 2.16],
    ["m", "none", 60, 3.0, 2.5], ["f", "none", 30, 2.25, 1.85], ["m", "none", 120, 3.5, 3.0], ["f", "lact", 60, 3.2, 2.66],
    ["m", "none", 90, 3.25, 2.75], ["f", "none", 45, 2.375, 1.975],
  ] as const)("%s %s %s min", (s, sit, min, total, drinks) => {
    const r = water(s, sit, min);
    expect(r.total).toBeCloseTo(total, 6);
    expect(r.drinks).toBeCloseTo(drinks, 6);
  });
  it("vasos de 250 ml", () => expect(water("m", "none", 60).glasses).toBeCloseTo(10, 6));
  it("bebidas + comida = total", () => { const r = water("f", "lact", 75); expect(r.drinks + r.food).toBeCloseTo(r.total, 6); });
  it("el embarazo no se aplica a hombres", () => expect(water("m", "preg", 0).total).toBe(2.5));
  it("más ejercicio, más agua", () => expect(water("f", "none", 90).drinks).toBeGreaterThan(water("f", "none", 30).drinks));
  it("minutos negativos cuentan como cero", () => expect(water("m", "none", -20).total).toBe(2.5));
});
