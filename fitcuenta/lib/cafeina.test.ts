import { describe, expect, it } from "vitest";
import { caffeine } from "./cafeina";

describe("cafeína", () => {
  it.each([
    [40, 120, 240], [50, 150, 300], [55, 165, 330], [60, 180, 360], [65.5, 196.5, 393],
    [70, 210, 420], [80, 240, 480], [90, 270, 540], [100, 300, 600], [120, 360, 720],
  ])("%s kg", (kg, min, max) => {
    const r = caffeine(kg);
    expect(r.min).toBeCloseTo(min, 6);
    expect(r.max).toBeCloseTo(max, 6);
  });
  it("tope adulto 400", () => expect(caffeine(70).cap).toBe(400));
  it("tope embarazo 200", () => expect(caffeine(70, "embarazo").cap).toBe(200));
  it("aviso si pasa el tope", () => { expect(caffeine(70).overCap).toBe(true); expect(caffeine(60).overCap).toBe(false); });
  it("recorta al tope", () => { const r = caffeine(80, "embarazo"); expect(r.minOk).toBe(200); expect(r.maxOk).toBe(200); });
  it("más peso, más dosis", () => expect(caffeine(90).min).toBeGreaterThan(caffeine(60).min));
});
