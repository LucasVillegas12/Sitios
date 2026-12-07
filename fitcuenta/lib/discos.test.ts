import { describe, expect, it } from "vitest";
import { JUEGOS, agrupar, armarBarra } from "./discos";

const G = JUEGOS.gimnasio, K = JUEGOS.competicion, L = JUEGOS.lb;

describe("discos para la barra", () => {
  it.each([
    [100, 20, 0, G, [20, 20], 100],
    [60, 20, 0, G, [20], 60],
    [20, 20, 0, G, [], 20],
    [142.5, 20, 0, G, [20, 20, 20, 1.25], 142.5],
    [101, 20, 0, G, [20, 20], 100],
    [100, 20, 5, K, [25, 10, 2.5], 100],
    [250, 20, 5, K, [25, 25, 25, 25, 10, 2.5], 250],
    [225, 45, 0, L, [45, 45], 225],
    [135, 45, 0, L, [45], 135],
    [315, 45, 0, L, [45, 45, 45], 315],
    [185, 45, 0, L, [45, 25], 185],
    [50, 15, 0, G, [15, 2.5], 50],
    [100.5, 20, 0, K, [25, 15], 100],
  ] as const)("%s con barra %s y trabas %s", (obj, barra, trabas, juego, lado, cargado) => {
    const r = armarBarra(obj, barra, trabas, [...juego]);
    expect(r.posible).toBe(true);
    expect(r.porLado).toEqual(lado);
    expect(r.cargado).toBeCloseTo(cargado, 6);
  });
  it("menos que la barra no se puede", () => expect(armarBarra(10, 20, 0, [...G]).posible).toBe(false));
  it("peso no exacto: muestra el siguiente", () => {
    const r = armarBarra(101, 20, 0, [...G]);
    expect(r.exacto).toBe(false);
    expect(r.siguiente).toBeCloseTo(102.5, 6);
    expect(armarBarra(100.5, 20, 0, [...K]).siguiente).toBeCloseTo(101, 6);
  });
  it("exacto: siguiente = cargado", () => { const r = armarBarra(100, 20, 0, [...G]); expect(r.exacto).toBe(true); expect(r.siguiente).toBe(100); });
  it("nunca carga más que el objetivo", () => {
    for (let o = 20; o <= 300; o += 0.75) expect(armarBarra(o, 20, 0, [...G]).cargado).toBeLessThanOrEqual(o + 1e-9);
  });
  it("la diferencia con el objetivo es menor que dos discos chicos", () => {
    for (let o = 20; o <= 300; o += 0.75) expect(o - armarBarra(o, 20, 0, [...G]).cargado).toBeLessThan(2.5);
  });
  it("agrupa discos iguales", () => expect(agrupar([20, 20, 1.25])).toEqual([[20, 2], [1.25, 1]]));
});
