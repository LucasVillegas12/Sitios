import { describe, expect, it } from "vitest";
import { protein } from "./proteinas";

describe("proteína", () => {
  it.each([
    [70, "sed", 30, 4, 56, 70, 63, 15.75], [80, "act", 30, 4, 112, 128, 120, 30],
    [75, "fza", 25, 4, 120, 165, 142.5, 35.625], [60, "fza", 40, 3, 96, 132, 114, 38],
    [90, "sed", 50, 3, 72, 90, 81, 27], [70, "sed", 70, 3, 70, 84, 77, 25.67],
    [65, "act", 68, 4, 78, 97.5, 87.75, 21.94], [55, "act", 22, 5, 77, 88, 82.5, 16.5],
    [100, "fza", 35, 5, 160, 220, 190, 38], [50, "sed", 18, 3, 40, 50, 45, 15],
    [80, "fza", 70, 4, 128, 176, 152, 38],
  ] as const)("%s kg, %s, %s años, %s comidas", (w, p, a, n, min, max, t, pm) => {
    const r = protein(w, p, a, n);
    expect(r.min).toBeCloseTo(min, 2);
    expect(r.max).toBeCloseTo(max, 2);
    expect(r.target).toBeCloseTo(t, 2);
    expect(r.perMeal).toBeCloseTo(pm, 2);
  });
  it("más peso, más proteína", () => expect(protein(90, "act", 30, 4).target).toBeGreaterThan(protein(60, "act", 30, 4).target));
  it("a los 65 sube el mínimo del sedentario", () => expect(protein(70, "sed", 65, 4).min).toBeGreaterThan(protein(70, "sed", 64, 4).min));
});
