import { describe, expect, it } from "vitest";
import { steps, stepsPerKm } from "./pasos";

describe("calorías por pasos (ACSM)", () => {
  it.each([
    [10000, 70, 70, 5, 7, 84, 245, 347.9], [10000, 70, 70, 4, 7, 105, 245, 373.6], [10000, 70, 70, 6, 7, 70, 245, 330.75],
    [5000, 70, 70, 5, 3.5, 42, 122.5, 173.95], [8000, 75, 80, 5, 6, 72, 240, 340.8], [10000, 65, 60, 5, 6.5, 78, 195, 276.9],
    [20000, 70, 70, 5, 14, 168, 490, 695.8], [12000, 80, 100, 6, 9.6, 96, 480, 648], [0, 70, 70, 5, 0, 0, 0, 0],
  ])("%s pasos · %s cm · %s kg · %s km/h", (p, s, kg, v, km, min, net, gross) => {
    const r = steps(p, s, kg, v);
    expect(r.km).toBeCloseTo(km, 6); expect(r.min).toBeCloseTo(min, 6);
    expect(r.net).toBeCloseTo(net, 6); expect(r.gross).toBeCloseTo(gross, 1);
  });
  it("pasos por km", () => expect(stepsPerKm(70)).toBeCloseTo(1428.6, 1));
  it("totales ≥ netas y más lento gasta más en total", () => {
    expect(steps(9000, 72, 75, 5).gross).toBeGreaterThan(steps(9000, 72, 75, 5).net);
    expect(steps(9000, 72, 75, 4).gross).toBeGreaterThan(steps(9000, 72, 75, 6).gross);
  });
  it("lineal en pasos", () => expect(steps(16000, 70, 70, 5).gross).toBeCloseTo(2 * steps(8000, 70, 70, 5).gross, 6));
});
