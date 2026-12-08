import { describe, expect, it } from "vitest";
import { dots, wilks } from "./powerlifting";

describe("DOTS y Wilks", () => {
  it.each([
    [500, 80, "h", 344.77, 341.35], [600, 90, "h", 387.96, 383.04], [700, 100, "h", 430.86, 426.01],
    [400, 60, "h", 337.62, 341.15], [800, 120, "h", 459.44, 459.94], [300, 60, "m", 332.56, 334.47],
    [400, 70, "m", 404.5, 397.94], [250, 50, "m", 313.25, 321.16], [350, 57, "m", 400.99, 406.14],
    [450, 84, "m", 414.07, 401.28],
  ] as const)("%s kg con %s kg (%s)", (t, b, s, d, w) => {
    expect(dots(t, b, s)).toBeCloseTo(d, 1);
    expect(wilks(t, b, s)).toBeCloseTo(w, 1);
  });
  it("proporcional al total", () => expect(dots(600, 80, "h")).toBeCloseTo(dots(300, 80, "h") * 2, 6));
  it("mismo total, más peso corporal da menos puntos", () => expect(dots(500, 100, "h")).toBeLessThan(dots(500, 70, "h")));
  it("acota el peso fuera de rango", () => { expect(dots(500, 250, "h")).toBeCloseTo(dots(500, 210, "h"), 6); expect(dots(300, 30, "m")).toBeCloseTo(dots(300, 40, "m"), 6); });
});
