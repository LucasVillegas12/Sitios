import { describe, it, expect } from "vitest";
import { bmr, calories, bmi, bmiClass, healthyRange, oneRm } from "./formulas";

describe("Mifflin-St Jeor", () => {
  it("hombre 30 años, 78 kg, 175 cm", () => expect(bmr("m", 78, 175, 30)).toBeCloseTo(1728.75, 2));
  it("mujer 25 años, 60 kg, 165 cm", () => expect(bmr("f", 60, 165, 25)).toBeCloseTo(1345.25, 2));
  it("más peso, más gasto", () => expect(bmr("m", 90, 175, 30)).toBeGreaterThan(bmr("m", 80, 175, 30)));
  it("más edad, menos gasto", () => expect(bmr("f", 60, 165, 50)).toBeLessThan(bmr("f", 60, 165, 30)));
});

describe("calorías", () => {
  const r = calories("m", 78, 175, 30, 1.55, -0.2);
  it("mantenimiento", () => expect(r.tdee).toBeCloseTo(2679.56, 1));
  it("meta -20%", () => expect(r.target).toBeCloseTo(2143.65, 1));
  it("macros suman la meta", () => expect(r.protein * 4 + r.fat * 9 + r.carbs * 4).toBeCloseTo(r.target, 6));
  it("alerta por debajo del piso", () => expect(calories("f", 45, 150, 60, 1.2, -0.2).belowFloor).toBe(true));
});

describe("IMC", () => {
  it("70 kg, 175 cm", () => expect(bmi(70, 175)).toBeCloseTo(22.857, 3));
  it("bordes OMS", () => {
    expect(bmiClass(18.49)).toBe("Bajo peso");
    expect(bmiClass(18.5)).toBe("Peso normal");
    expect(bmiClass(25)).toBe("Sobrepeso");
    expect(bmiClass(30)).toBe("Obesidad grado I");
    expect(bmiClass(40)).toBe("Obesidad grado III");
  });
  it("rango saludable 175 cm", () => {
    const [a, b] = healthyRange(175);
    expect(a).toBeCloseTo(56.66, 2);
    expect(b).toBeCloseTo(76.26, 2);
  });
});

describe("1RM", () => {
  it("100 kg x 5", () => {
    const r = oneRm(100, 5);
    expect(r.epley).toBeCloseTo(116.67, 2);
    expect(r.brzycki).toBeCloseTo(112.5, 2);
    expect(r.lombardi).toBeCloseTo(117.46, 2);
  });
  it("1 repetición = el mismo peso", () => expect(oneRm(140, 1).average).toBe(140));
  it("más repeticiones, mayor 1RM", () => expect(oneRm(80, 8).average).toBeGreaterThan(oneRm(80, 6).average));
});
