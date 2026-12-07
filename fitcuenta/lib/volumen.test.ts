import { describe, expect, it } from "vitest";
import { nivelVolumen, seriesParaMeta, seriesSemana } from "./volumen";
describe("volumen", () => {
  it("series semanales", () => {
    expect(seriesSemana(3, 2)).toBe(6);
    expect(seriesSemana(5, 2)).toBe(10);
    expect(seriesSemana(4, 3)).toBe(12);
    expect(seriesSemana(1, 1)).toBe(1);
  });
  it("niveles", () => {
    expect(nivelVolumen(4)).toBe("bajo");
    expect(nivelVolumen(5)).toBe("medio");
    expect(nivelVolumen(9)).toBe("medio");
    expect(nivelVolumen(10)).toBe("alto");
    expect(nivelVolumen(20)).toBe("alto");
    expect(nivelVolumen(0)).toBe("bajo");
  });
  it("series para meta", () => {
    expect(seriesParaMeta(10, 2)).toBe(5);
    expect(seriesParaMeta(10, 3)).toBe(4);
    expect(seriesParaMeta(10, 4)).toBe(3);
    expect(seriesParaMeta(5, 1)).toBe(5);
  });
  it("más sesiones nunca pide más series por sesión", () => {
    for (let f = 1; f < 7; f++) expect(seriesParaMeta(10, f + 1)).toBeLessThanOrEqual(seriesParaMeta(10, f));
  });
});
