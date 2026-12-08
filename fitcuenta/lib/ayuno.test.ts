import { describe, expect, it } from "vitest";
import { AYUNO, aMin, desdePrimera, desdeUltima, finAyuno, fmtHora, ventana, type Protocolo } from "./ayuno";
const f = ([a, b]: [number, number]) => `${fmtHora(a)}-${fmtHora(b)}`;

describe("ayuno intermitente", () => {
  it.each([["12/12", 12], ["14/10", 10], ["16/8", 8], ["18/6", 6], ["20/4", 4]] as const)("%s → ventana de %s h", (p, v) => expect(ventana(p)).toBe(v));
  it.each([["16/8", "12:00-20:00"], ["18/6", "12:00-18:00"], ["20/4", "12:00-16:00"], ["14/10", "12:00-22:00"]] as const)("primera 12:00, %s → %s", (p, r) => expect(f(desdePrimera(aMin(12, 0), p))).toBe(r));
  it("primera 8:30, 16/8 → 8:30-16:30", () => expect(f(desdePrimera(aMin(8, 30), "16/8"))).toBe("8:30-16:30"));
  it("primera 18:00, 12/12 cruza la medianoche → 18:00-6:00", () => expect(f(desdePrimera(aMin(18, 0), "12/12"))).toBe("18:00-6:00"));
  it("última 20:00, 16/8 → 12:00-20:00", () => expect(f(desdeUltima(aMin(20, 0), "16/8"))).toBe("12:00-20:00"));
  it("última 21:00, 18/6 → 15:00-21:00", () => expect(f(desdeUltima(aMin(21, 0), "18/6"))).toBe("15:00-21:00"));
  it("última 2:00, 20/4 → 22:00-2:00", () => expect(f(desdeUltima(aMin(2, 0), "20/4"))).toBe("22:00-2:00"));
  it("fin del ayuno: última 20:00, 16/8 → 12:00; 20/4 → 16:00", () => { expect(fmtHora(finAyuno(aMin(20, 0), "16/8"))).toBe("12:00"); expect(fmtHora(finAyuno(aMin(20, 0), "20/4"))).toBe("16:00"); });
  it("ayuno + ventana = 24 h siempre", () => { for (const p of Object.keys(AYUNO) as Protocolo[]) expect(AYUNO[p] + ventana(p)).toBe(24); });
  it("ida y vuelta: el fin de la ventana más el ayuno vuelve al inicio", () => { for (const p of Object.keys(AYUNO) as Protocolo[]) { const [a, b] = desdePrimera(aMin(9, 15), p); expect(finAyuno(b, p)).toBe(a); } });
});
