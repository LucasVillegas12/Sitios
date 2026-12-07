import { describe, expect, it } from "vitest";
import { RPES, e1rm, pctRpe, redondear, rir } from "./rpe";

describe("tabla RPE", () => {
  it.each([
    [1, 10, 100], [2, 10, 94.727], [5, 10, 86.548], [1, 9, 94.727], [3, 8, 86.548],
    [5, 8, 82.234], [8, 8, 76.422], [10, 10, 76.422], [12, 7, 67.455], [4, 6.5, 81.222], [1, 9.5, 96.604],
  ])("%s reps a RPE %s = %s %%", (reps, rpe, pct) => expect(pctRpe(reps, rpe)).toBeCloseTo(pct, 2));
  it("RIR = 10 − RPE", () => { expect(rir(8)).toBe(2); expect(rir(9.5)).toBe(0.5); });
  it("mismo total de reps hasta el fallo, mismo %", () => expect(pctRpe(3, 8)).toBeCloseTo(pctRpe(5, 10), 9));
  it("a más reps o menos RPE, menos %", () => {
    for (let r = 1; r < 12; r++) for (const p of RPES) {
      expect(pctRpe(r + 1, p)).toBeLessThan(pctRpe(r, p));
      if (p > 6) expect(pctRpe(r, p - 0.5)).toBeLessThan(pctRpe(r, p));
    }
  });
  it("1RM estimado con RPE", () => {
    expect(e1rm(100, 5, 8)).toBeCloseTo(121.605, 2);
    expect(e1rm(140, 3, 9)).toBeCloseTo(157.404, 2);
    expect(e1rm(180, 1, 10)).toBe(180);
  });
  it("e1rm y pctRpe son inversos", () => expect((e1rm(100, 6, 7.5) * pctRpe(6, 7.5)) / 100).toBeCloseTo(100, 9));
  it("redondea a discos", () => { expect(redondear(121.6, 2.5)).toBe(122.5); expect(redondear(157.4, 5)).toBe(155); });
});
