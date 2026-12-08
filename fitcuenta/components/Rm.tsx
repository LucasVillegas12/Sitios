"use client";
import { useState } from "react";
import { NSCA_PERCENT, fmt, oneRm } from "@/lib/formulas";
import { BigRing, Num, NumberCell, Segmented, num } from "./ui";

type Unit = "kg" | "lb";
const ROUND = { kg: 2.5, lb: 5 };

export default function Rm() {
  const [unit, setUnit] = useState<Unit>("kg");
  const [w, setW] = useState("100");
  const [reps, setReps] = useState("5");
  const ww = num(w), rr = Math.round(num(reps));
  const valid = ww > 0 && ww <= 1000 && rr >= 1 && rr <= 12;
  const r = oneRm(valid ? ww : 100, valid ? rr : 5);
  const plate = (x: number) => Math.round(x / ROUND[unit]) * ROUND[unit];
  const switchUnit = (u: Unit) => {
    if (u === unit) return;
    const f = u === "lb" ? 2.20462 : 1 / 2.20462;
    setW(fmt(Math.round(num(w) * f * 10) / 10, 1).replace(/,0$/, ""));
    setUnit(u);
  };
  return (
    <>
      <div className="tool">
        <form onSubmit={(e) => e.preventDefault()}>
          <p className="hdr">Tu serie</p>
          <div className="group">
            <Segmented label="Unidad" value={unit} onChange={switchUnit} options={[{ id: "kg", label: "Kilos" }, { id: "lb", label: "Libras" }]} />
            <NumberCell label="Peso levantado" value={w} onChange={setW} unit={unit} decimal />
            <NumberCell label="Repeticiones" value={reps} onChange={setReps} unit="reps" />
          </div>
          <p className="note" style={{ margin: "10px 16px" }}>Usá una serie hecha hasta cerca del fallo, de 1 a 12 repeticiones. Con 10 o menos es más preciso.</p>
        </form>
        <div className="res" aria-live="polite">
          <div className="card hero">
            <BigRing arcs={[{ frac: (valid ? ww : 100) / r.average, color: "var(--pu)" }]}>
              <b><Num value={r.average} digits={1} /></b><span>{unit} de 1RM estimado</span>
            </BigRing>
            <div className="kv">
              <div><span>Epley</span><strong><Num value={r.epley} digits={1} suffix={` ${unit}`} /></strong></div>
              <div><span>Brzycki</span><strong><Num value={r.brzycki} digits={1} suffix={` ${unit}`} /></strong></div>
              <div><span>Lombardi</span><strong><Num value={r.lombardi} digits={1} suffix={` ${unit}`} /></strong></div>
            </div>
          </div>
          {!valid && <p className="warn">Revisá los datos: un peso mayor que cero y de 1 a 12 repeticiones.</p>}
        </div>
      </div>
      <section className="sec" style={{ marginTop: 28 }}>
        <div className="card">
          <h2>Cuánto cargar según las repeticiones</h2>
          <table>
            <thead><tr><th>Repeticiones</th><th className="n">% del 1RM</th><th className="n">Carga</th></tr></thead>
            <tbody>{Object.entries(NSCA_PERCENT).map(([k, p]) => (
              <tr key={k} className={+k === rr ? "on" : ""}><td>{k}</td><td className="n">{p}%</td><td className="n">{fmt(plate((r.average * p) / 100), 1)} {unit}</td></tr>
            ))}</tbody>
          </table>
          <p className="note">Cargas redondeadas a {unit === "kg" ? "2,5 kg" : "5 lb"}, el salto más común entre discos. Para saber qué discos poner, usá la <a href="/fuerza/calculadora-de-discos/">calculadora de discos</a>.</p>
        </div>
        <div className="card">
          <h2>Cómo se calcula</h2>
          <p>El 1RM es el peso máximo que podés levantar una sola vez. Estimarlo evita probar un máximo real, que es más riesgoso. Mostramos tres fórmulas validadas y usamos su promedio.</p>
          <p className="formula">Epley: peso × (1 + reps ÷ 30)</p>
          <p className="formula">Brzycki: peso × 36 ÷ (37 − reps)</p>
          <p className="formula">Lombardi: peso × reps<sup>0,1</sup></p>
          <p>Si no llegaste al fallo, sumá las repeticiones que te quedaban o usá la <a href="/fuerza/tabla-rpe/">tabla RPE</a>, que estima el 1RM con el esfuerzo de la serie. Para comparar tu total con otros levantadores, mirá el <a href="/fuerza/puntaje-dots-wilks/">puntaje DOTS y Wilks</a>. Para planificar cuántas series semanales hacer, usá la <a href="/fuerza/volumen-de-entrenamiento/">calculadora de volumen semanal</a>.</p>
          <p>Para acompañar el entrenamiento con la alimentación, mirá cuánta proteína necesitás en la <a href="/nutricion/calculadora-de-proteinas/">calculadora de proteínas</a>.</p>
          <p className="note">Las fórmulas pierden precisión por encima de 10 repeticiones y varían según el ejercicio y la persona. La tabla de porcentajes sigue la referencia de la NSCA (Baechle y Earle, Essentials of Strength Training and Conditioning).</p>
        </div>
      </section>
    </>
  );
}
