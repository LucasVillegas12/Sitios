import { describe, expect, it } from "vitest";
import { categoria, estado, imcPrevio, rangoSemana, TOTAL } from "./embarazo";

describe("aumento de peso en el embarazo (IOM 2009)", () => {
  it.each([[60, 165, 22.04], [50, 170, 17.3], [80, 160, 31.25], [72, 170, 24.91]])("IMC %s kg %s cm", (k, c, r) => expect(imcPrevio(k, c)).toBeCloseTo(r, 2));
  it.each([[18.4, "bajo"], [18.5, "normal"], [24.9, "normal"], [25, "sobrepeso"], [29.9, "sobrepeso"], [30, "obesidad"]] as const)("categoría %s → %s", (v, c) => expect(categoria(v)).toBe(c));
  it("semana 40 da el total de la tabla", () => {
    for (const c of ["bajo", "normal", "sobrepeso", "obesidad"] as const) expect(rangoSemana(c, 40)).toEqual(TOTAL[c].map((x) => expect.closeTo(x, 9)));
  });
  it("semana 13 da 0,5 a 2 kg", () => expect(rangoSemana("normal", 13)).toEqual([0.5, 2]));
  it("semana 0 da 0", () => expect(rangoSemana("obesidad", 0)).toEqual([0, 0]));
  it("semana 26.5 normal = mitad", () => { const r = rangoSemana("normal", 26.5)!; expect(r[0]).toBeCloseTo(6, 9); expect(r[1]).toBeCloseTo(9, 9); });
  it("gemelos normal a término 17-25", () => expect(rangoSemana("normal", 40, true)).toEqual([17, 25].map((x) => expect.closeTo(x, 9))));
  it("gemelos con bajo peso: sin recomendación", () => expect(rangoSemana("bajo", 30, true)).toBeNull());
  it.each([[3, "debajo"], [7, "dentro"], [10, "encima"]] as const)("estado %s kg", (a, e) => expect(estado(a, [6, 9])).toBe(e));
  it("el rango nunca baja con las semanas", () => {
    for (let w = 1; w <= 40; w++) expect(rangoSemana("sobrepeso", w)![1]).toBeGreaterThanOrEqual(rangoSemana("sobrepeso", w - 1)![1]);
  });
});
