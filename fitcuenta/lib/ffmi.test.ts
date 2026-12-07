import { describe, expect, it } from "vitest";
import { ffmi, magraParaFfmi, masaMagra, masaMagraBoer } from "./ffmi";

describe("masa magra y FFMI", () => {
  it.each([[80, 15, 68], [90, 10, 81], [60, 25, 45]])("%s kg con %s %% = %s kg magros", (p, g, m) => expect(masaMagra(p, g)).toBeCloseTo(m, 9));
  it.each([
    [68, 180, 20.988, 20.988], [81, 175, 26.449, 26.754], [45, 165, 16.529, 17.444],
  ])("FFMI %s kg %s cm = %s / %s", (mg, h, b, n) => {
    const r = ffmi(mg, h);
    expect(r.bruto).toBeCloseTo(b, 3);
    expect(r.normalizado).toBeCloseTo(n, 3);
  });
  it("Boer", () => { expect(masaMagraBoer("m", 80, 180)).toBeCloseTo(61.42, 6); expect(masaMagraBoer("f", 60, 165)).toBeCloseTo(44.865, 6); });
  it("magraParaFfmi es la inversa", () => expect(ffmi(magraParaFfmi(22, 172), 172).normalizado).toBeCloseTo(22, 9));
  it("a 1,80 m no cambia al normalizar", () => { const r = ffmi(70, 180); expect(r.normalizado).toBeCloseTo(r.bruto, 9); });
});
