import { describe, expect, it } from "vitest";
import { mets, metrosParaVo2, ritmoCooper, vo2Cooper } from "./cooper";

describe("test de Cooper", () => {
  it.each([[2400, 42.367], [3000, 55.781], [2000, 33.425], [1600, 24.482], [3200, 60.253]])("%s m = %s ml/kg/min", (m, v) => expect(vo2Cooper(m)).toBeCloseTo(v, 2));
  it("inversa", () => { expect(metrosParaVo2(vo2Cooper(2750))).toBeCloseTo(2750, 9); expect(metrosParaVo2(40)).toBeCloseTo(2294.1, 6); });
  it("ritmo", () => { expect(ritmoCooper(2400)).toBeCloseTo(300, 9); expect(ritmoCooper(3000)).toBeCloseTo(240, 9); });
  it("METs", () => expect(mets(42)).toBeCloseTo(12, 9));
  it("más metros, más VO2", () => expect(vo2Cooper(2600)).toBeGreaterThan(vo2Cooper(2500)));
});
