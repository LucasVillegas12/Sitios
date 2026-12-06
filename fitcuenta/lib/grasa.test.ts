import { describe, expect, it } from "vitest";
import { bodyFat, category, navyBodyFat } from "./grasa";

describe("grasa corporal US Navy", () => {
  it.each([
    [178, 38, 85, 16.44], [180, 40, 95, 21.89], [170, 37, 80, 14.56], [185, 42, 100, 23.05], [175, 39, 75, 7.41],
  ])("hombre %s/%s/%s", (h, n, w, r) => expect(navyBodyFat("m", h, n, w)).toBeCloseTo(r, 1));
  it.each([
    [165, 32, 72, 98, 27.43], [160, 31, 80, 105, 36.64], [170, 33, 68, 94, 21.46], [158, 34, 90, 110, 42.75], [168, 30, 65, 90, 19.83],
  ])("mujer %s/%s/%s/%s", (h, n, w, hp, r) => expect(navyBodyFat("f", h, n, w, hp)).toBeCloseTo(r, 1));
  it("más cintura, más grasa", () => expect(navyBodyFat("m", 178, 38, 95)).toBeGreaterThan(navyBodyFat("m", 178, 38, 85)));
  it("grasa + magra = peso", () => { const x = bodyFat("m", 178, 38, 85, 0, 80); expect(x.fatKg + x.leanKg).toBeCloseTo(80, 6); });
  it("categorías", () => {
    expect(category("m", 16.4)).toBe("En forma");
    expect(category("f", 27.4)).toBe("Promedio");
    expect(category("m", 1)).toBe("Por debajo de la grasa esencial");
    expect(category("f", 40)).toBe("Obesidad");
  });
});
