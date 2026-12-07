import { describe, expect, it } from "vitest";
import { fmtTiempo, marcas, riegel, ritmo, tiempoConRitmo, velocidad } from "./ritmo";

describe("ritmo de carrera", () => {
  it.each([
    [3000, 10, 300], [1500, 5, 300], [14400, 42.195, 341.273], [7200, 21.0975, 341.273], [3600, 10, 360],
  ])("%s s en %s km = %s s/km", (s, km, r) => expect(ritmo(s, km)).toBeCloseTo(r, 2));
  it("velocidad", () => { expect(velocidad(3000, 10)).toBeCloseTo(12, 9); expect(velocidad(3600, 10)).toBeCloseTo(10, 9); });
  it("tiempo con ritmo", () => { expect(tiempoConRitmo(330, 10)).toBe(3300); expect(tiempoConRitmo(300, 42.195)).toBeCloseTo(12658.5, 6); });
  it.each([
    [3000, 10, 21.0975, 6619.21], [1500, 5, 10, 3127.4], [3000, 10, 42.195, 13800.6], [3000, 10, 5, 1438.9],
  ])("Riegel %s s en %s km → %s km = %s", (t, d1, d2, t2) => expect(riegel(t, d1, d2)).toBeCloseTo(t2, 1));
  it("Riegel misma distancia = mismo tiempo", () => expect(riegel(2000, 8, 8)).toBe(2000));
  it("más lejos, ritmo más lento", () => expect(ritmo(riegel(3000, 10, 42.195), 42.195)).toBeGreaterThan(ritmo(3000, 10)));
  it.each([[3930, "1:05:30"], [300, "5:00"], [59.6, "1:00"], [3600, "1:00:00"], [6619.21, "1:50:19"]] as const)("formato %s = %s", (s, t) => expect(fmtTiempo(s)).toBe(t));
  it("marcas", () => {
    expect(marcas(5)).toEqual([1, 2, 3, 4, 5]);
    expect(marcas(21.0975)).toEqual([5, 10, 15, 20, 21.0975]);
    expect(marcas(10)).toHaveLength(10);
  });
});
