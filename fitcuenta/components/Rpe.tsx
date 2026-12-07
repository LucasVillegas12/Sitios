"use client";
import { useState } from "react";
import { fmt } from "@/lib/formulas";
import { RPES, e1rm, pctRpe, redondear, rir } from "@/lib/rpe";
import { BigRing, Num, NumberCell, Picker, Segmented, num } from "./ui";

type Unit = "kg" | "lb";
type Modo = "carga" | "rm";
const PASO = { kg: 2.5, lb: 5 };
const QUEDAN: Record<number, string> = {
  10: "No quedaba ninguna", 9.5: "Quizás una más", 9: "Quedaba 1", 8.5: "Quedaban 1 o 2", 8: "Quedaban 2",
  7.5: "Quedaban 2 o 3", 7: "Quedaban 3", 6.5: "Quedaban 3 o 4", 6: "Quedaban 4",
};
const RESERVA: Record<number, string> = {
  10: "ninguna", 9.5: "quizás una", 9: "una", 8.5: "una o dos", 8: "dos", 7.5: "dos o tres", 7: "tres", 6.5: "tres o cuatro", 6: "cuatro",
};
const f1 =(x: number) => fmt(x, Number.isInteger(x) ? 0 : 1);
const COLS = [10, 9, 8, 7, 6];

export default function Rpe() {
  const [modo, setModo] = useState<Modo>("carga");
  const [unit, setUnit] = useState<Unit>("kg");
  const [w, setW] = useState("100");
  const [reps, setReps] = useState("5");
  const [rpe, setRpe] = useState("8");
  const ww = num(w), rr = Math.round(num(reps)), p = num(rpe);
  const valid = ww > 0 && ww <= 1000 && rr >= 1 && rr <= 12;
  const R = valid ? rr : 5, W = valid ? ww : 100;
  const pct = pctRpe(R, p);
  const rm = modo === "rm" ? e1rm(W, R, p) : W;
  const carga = (rm * pct) / 100;
  const switchUnit = (u: Unit) => {
    if (u === unit) return;
    const k = u === "lb" ? 2.20462 : 1 / 2.20462;
    setW(fmt(Math.round(num(w) * k * 10) / 10, 1).replace(/,0$/, ""));
    setUnit(u);
  };
  return (
    <>
      <div className="tool">
        <form onSubmit={(e) => e.preventDefault()}>
          <p className="hdr">Qué querés saber</p>
          <div className="group">
            <Segmented label="Modo" value={modo} onChange={setModo} options={[{ id: "carga", label: "Cuánto cargar" }, { id: "rm", label: "Estimar mi 1RM" }]} />
            <Segmented label="Unidad" value={unit} onChange={switchUnit} options={[{ id: "kg", label: "Kilos" }, { id: "lb", label: "Libras" }]} />
          </div>
          <p className="hdr">{modo === "carga" ? "Tu máximo y la serie que vas a hacer" : "La serie que hiciste"}</p>
          <div className="group">
            <NumberCell label={modo === "carga" ? "Tu 1RM" : "Peso levantado"} value={w} onChange={setW} unit={unit} decimal />
            <NumberCell label="Repeticiones" value={reps} onChange={setReps} unit="reps" />
            <Picker label="RPE" value={rpe} onChange={setRpe} options={RPES.map((x) => ({ id: String(x), label: `RPE ${f1(x)}`, detail: QUEDAN[x] }))} />
          </div>
          <p className="note" style={{ margin: "10px 16px" }}>RPE {f1(p)}: al terminar la serie, repeticiones en reserva: {RESERVA[p]}.</p>
        </form>
        <div className="res" aria-live="polite">
          <div className="card hero">
            <BigRing arcs={[{ frac: pct / 100, color: "var(--pu)" }]}>
              <b><Num value={pct} digits={1} /></b><span>% del 1RM</span>
            </BigRing>
            <div className="kv">
              {modo === "carga" ? (
                <>
                  <div><span>Carga para {R} × RPE {f1(p)}</span><strong><Num value={redondear(carga, PASO[unit])} digits={1} suffix={` ${unit}`} /></strong></div>
                  <div><span>Sin redondear</span><strong><Num value={carga} digits={1} suffix={` ${unit}`} /></strong></div>
                </>
              ) : (
                <>
                  <div><span>1RM estimado</span><strong><Num value={rm} digits={1} suffix={` ${unit}`} /></strong></div>
                  <div><span>Repeticiones hasta el fallo</span><strong>{f1(R + rir(p))}</strong></div>
                </>
              )}
            </div>
          </div>
          {!valid && <p className="warn">Revisá los datos: un peso mayor que cero y de 1 a 12 repeticiones.</p>}
        </div>
      </div>
      <section className="sec" style={{ marginTop: 28 }}>
        <div className="card">
          <h2>Tabla RPE: % del 1RM</h2>
          <table>
            <thead><tr><th>Reps</th>{COLS.map((c) => <th key={c} className="n">RPE {c}</th>)}</tr></thead>
            <tbody>{Array.from({ length: 12 }, (_, i) => i + 1).map((r) => (
              <tr key={r} className={r === R ? "on" : ""}><td>{r}</td>{COLS.map((c) => <td key={c} className="n">{fmt(pctRpe(r, c), 1)}%</td>)}</tr>
            ))}</tbody>
          </table>
          <p className="note">Para medios puntos (8,5, 9,5…) elegí el RPE arriba y el cálculo lo incluye. Cargas redondeadas a {unit === "kg" ? "2,5 kg" : "5 lb"}; para saber qué discos poner, usá la <a href="/fuerza/calculadora-de-discos/">calculadora de discos</a>.</p>
        </div>
        <div className="card">
          <h2>Cómo se calcula</h2>
          <p>El RPE (esfuerzo percibido) mide qué tan cerca del fallo terminaste la serie. En la escala basada en repeticiones en reserva (RIR), RPE 10 es que no podías hacer ni una más, RPE 9 que quedaba una, RPE 8 que quedaban dos, y así.</p>
          <p className="formula">RIR = 10 − RPE · Reps hasta el fallo = reps + RIR</p>
          <p>Con las repeticiones hasta el fallo, el % del 1RM sale del promedio de las fórmulas de Epley, Brzycki y Lombardi, las mismas que usa la <a href="/fuerza/calculadora-1rm/">calculadora de 1RM</a>. Para saber cuántas series semanales hacés de cada músculo, usá la <a href="/fuerza/volumen-de-entrenamiento/">calculadora de volumen semanal</a>. Por ejemplo, 5 repeticiones a RPE 8 equivalen a 7 hasta el fallo: un 82,2 % del 1RM.</p>
          <p className="note">Escala RPE con repeticiones en reserva: Zourdos y colaboradores, Journal of Strength and Conditioning Research, 2016. Calcular las reservas es menos preciso en series largas y lejos del fallo, y otras tablas difieren en algunos puntos en las series de muchas repeticiones. Tomalo como punto de partida y ajustá según cómo se mueve la barra.</p>
        </div>
      </section>
    </>
  );
}
