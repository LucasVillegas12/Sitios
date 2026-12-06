import { describe, expect, it } from "vitest";
import { idealWeight } from "./pesoIdeal";

describe("peso ideal", () => {
  it.each([
    [180, "m", 74.99, 72.65, 71.52, 77.34, 59.94, 80.68], [165, "f", 56.91, 57.43, 59.85, 56.41, 50.37, 67.79],
    [170, "m", 65.94, 65.17, 65.97, 66.71, 53.46, 71.96], [160, "f", 52.38, 54.09, 57.17, 52.08, 47.36, 63.74],
    [152.4, "m", 50, 52, 56.2, 48, 42.97, 57.83], [152.4, "f", 45.5, 49, 53.1, 45.5, 42.97, 57.83],
    [190, "m", 84.05, 80.13, 77.07, 87.97, 66.78, 89.89], [175, "f", 65.96, 64.13, 65.2, 65.07, 56.66, 76.26],
    [200, "m", 93.1, 87.61, 82.62, 98.6, 74, 99.6], [155, "f", 47.85, 50.74, 54.49, 47.75, 44.45, 59.82],
  ] as const)("%s cm, %s", (h, s, d, r, mi, ha, lo, hi) => {
    const x = idealWeight(h, s);
    [d, r, mi, ha].forEach((v, i) => expect(x.byFormula[i].kg).toBeCloseTo(v, 1));
    expect(x.bmiMin).toBeCloseTo(lo, 1);
    expect(x.bmiMax).toBeCloseTo(hi, 1);
  });
  it("más alto, más peso", () => expect(idealWeight(185, "m").avg).toBeGreaterThan(idealWeight(175, "m").avg));
  it("hombre mayor que mujer a igual altura", () => expect(idealWeight(170, "m").avg).toBeGreaterThan(idealWeight(170, "f").avg));
  it("promedio entre mínimo y máximo", () => { const x = idealWeight(172, "f"); expect(x.avg).toBeGreaterThanOrEqual(x.min); expect(x.avg).toBeLessThanOrEqual(x.max); });
});
