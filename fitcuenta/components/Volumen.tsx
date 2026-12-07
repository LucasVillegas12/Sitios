"use client";
import { useState } from "react";
import { nivelVolumen, seriesParaMeta, seriesSemana, type Nivel } from "@/lib/volumen";
import { BigRing, MiniRing, Num, NumberCell, Segmented, num } from "./ui";

type F = "1" | "2" | "3" | "4";
const TXT: Record<Nivel, string> = { bajo: "Volumen bajo", medio: "Volumen medio", alto: "Volumen alto" };
const COL: Record<Nivel, string> = { bajo: "var(--f)", medio: "var(--c)", alto: "var(--gr)" };

export default function Volumen() {
  const [s, setS] = useState("4");
  const [f, setF] = useState<F>("2");
  const ss = num(s), ff = Number(f);
  const valid = ss >= 1 && ss <= 20 && Number.isInteger(ss);
  const S = valid ? ss : 4;
  const total = seriesSemana(S, ff), nv = nivelVolumen(total);
  return (
    <>
      <div className="tool">
        <form onSubmit={(e) => e.preventDefault()}>
          <p className="hdr">Un músculo (por ejemplo, pecho)</p>
          <div className="group">
            <NumberCell label="Series por sesión" value={s} onChange={setS} unit="series" />
            <Segmented label="Sesiones por semana" value={f} onChange={setF} options={[{ id: "1", label: "1" }, { id: "2", label: "2" }, { id: "3", label: "3" }, { id: "4", label: "4" }]} />
          </div>
          <p className="note" style={{ margin: "10px 16px" }}>Contá solo las series efectivas de ese músculo: las de trabajo, cerca del fallo, sin la entrada en calor.</p>
        </form>
        <div className="res" aria-live="polite">
          <div className="card hero">
            <BigRing arcs={[{ frac: Math.min(total / 20, 1), color: COL[nv] }]}>
              <b><Num value={total} /></b><span>Series por semana</span>
            </BigRing>
            <div className="kv">
              <div><span>Nivel</span><strong><MiniRing frac={1} color={COL[nv]} /> {TXT[nv]}</strong></div>
              <div><span>Para llegar a 10 por semana</span><strong>{seriesParaMeta(10, ff)} por sesión</strong></div>
            </div>
          </div>
          {!valid && <p className="warn">Revisá los datos: de 1 a 20 series por sesión, en números enteros.</p>}
          {valid && S > 10 && <p className="note">Más de 10 series del mismo músculo en una sesión suele rendir menos: conviene repartirlas en más días.</p>}
        </div>
      </div>
      <section className="sec" style={{ marginTop: 28 }}>
        <div className="card">
          <h2>Series por sesión según tu frecuencia</h2>
          <table>
            <thead><tr><th>Sesiones por semana</th><th className="n">Para 5 series</th><th className="n">Para 10 series</th></tr></thead>
            <tbody>
              {[1, 2, 3, 4].map((x) => (
                <tr key={x} className={x === ff ? "on" : ""}><td>{x}</td><td className="n">{seriesParaMeta(5, x)}</td><td className="n">{seriesParaMeta(10, x)}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="card">
          <h2>Cómo se calcula</h2>
          <p className="formula">Series por semana = series por sesión × sesiones por semana</p>
          <p>Un metaanálisis encontró que el músculo crece más a medida que sube el volumen semanal: menos de 5 series rinde menos que 5 a 9, y 10 o más rinde más que ambos. Entrenar cada músculo al menos 2 veces por semana dio mejores resultados que una sola vez. Para elegir la carga usá la <a href="/fuerza/calculadora-1rm/">calculadora de 1RM</a> o la <a href="/fuerza/tabla-rpe/">tabla RPE</a>.</p>
          <p className="note">Fuentes: Schoenfeld, Ogborn y Krieger, Journal of Sports Sciences, 2017 (volumen semanal e hipertrofia); Schoenfeld, Ogborn y Krieger, Sports Medicine, 2016 (frecuencia). Los estudios miden crecimiento muscular, no fuerza, y la mayoría se hizo con personas jóvenes y sanas. Más no siempre es mejor: si no te recuperás entre sesiones, bajá el volumen.</p>
        </div>
      </section>
    </>
  );
}
