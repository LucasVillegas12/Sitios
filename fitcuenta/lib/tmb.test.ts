import { describe, expect, it } from "vitest";
import { harrisBenedict, katchMcArdle, mifflin } from "./tmb";

describe("TMB", () => {
  it.each([
    ["m", 80, 180, 30, 1780], ["f", 60, 165, 30, 1320.25], ["m", 100, 175, 50, 1848.75], ["f", 70, 160, 45, 1314],
  ] as const)("Mifflin %s %s kg %s cm %s años = %s", (s, w, h, a, v) => expect(mifflin(s, w, h, a)).toBeCloseTo(v, 6));
  it.each([
    ["m", 80, 180, 30, 1853.632], ["f", 60, 165, 30, 1383.683], ["m", 100, 175, 50, 1984.037],
  ] as const)("Harris-Benedict %s %s kg %s cm %s años = %s", (s, w, h, a, v) => expect(harrisBenedict(s, w, h, a)).toBeCloseTo(v, 3));
  it.each([[80, 20, 1752.4], [60, 30, 1277.2], [70, 0, 1882]])("Katch-McArdle %s kg %s %% = %s", (w, g, v) => expect(katchMcArdle(w, g)).toBeCloseTo(v, 6));
  it("más peso, más TMB", () => expect(harrisBenedict("f", 70, 165, 30)).toBeGreaterThan(harrisBenedict("f", 60, 165, 30)));
  it("más edad, menos TMB", () => expect(mifflin("m", 80, 180, 60)).toBeLessThan(mifflin("m", 80, 180, 30)));
});
