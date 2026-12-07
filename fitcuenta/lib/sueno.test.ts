import { describe, expect, it } from "vitest";
import { aMin, evaluar, fmtHora, horaAcostarse, horaDespertar, horasDeSueno } from "./sueno";

describe("calculadora de sueño", () => {
  it.each([[6, "21:45"], [5, "23:15"], [4, "0:45"], [3, "2:15"]])("despertar 7:00, %s ciclos → %s", (c, r) => expect(fmtHora(horaAcostarse(aMin(7, 0), c))).toBe(r));
  it("despertar 6:30 sin latencia, 6 ciclos", () => expect(fmtHora(horaAcostarse(aMin(6, 30), 6, 0))).toBe("21:30"));
  it.each([[5, "6:45"], [6, "8:15"], [4, "5:15"]])("acostarse 23:00, %s ciclos → %s", (c, r) => expect(fmtHora(horaDespertar(aMin(23, 0), c))).toBe(r));
  it("acostarse 0:00, 1 ciclo", () => expect(fmtHora(horaDespertar(0, 1))).toBe("1:45"));
  it("horas", () => { expect(horasDeSueno(6)).toBe(9); expect(horasDeSueno(5)).toBe(7.5); });
  it("evaluación NSF", () => { expect(evaluar("18-25", 7.5)).toBe("ok"); expect(evaluar("26-64", 6)).toBe("poco"); expect(evaluar("65+", 9)).toBe("mucho"); expect(evaluar("14-17", 7.5)).toBe("poco"); });
  it("ida y vuelta da la misma hora", () => { for (const c of [3, 4, 5, 6]) expect(horaDespertar(horaAcostarse(aMin(7, 10), c), c)).toBe(aMin(7, 10)); });
  it("siempre dentro del día", () => { for (let h = 0; h < 24; h++) { const v = horaAcostarse(aMin(h, 0), 6); expect(v).toBeGreaterThanOrEqual(0); expect(v).toBeLessThan(1440); } });
});
