"use client";
import { useState } from "react";
import { steps, stepsPerKm } from "@/lib/pasos";
import { fmt } from "@/lib/formulas";
import { BigRing, Num, NumberCell, Segmented, num } from "./ui";

type Speed = "4" | "5" | "6";
type Mode = "brutas" | "netas";
const ROWS = [2000, 4000, 6000, 8000, 10000, 12000, 15000, 20000];

export default function Pasos() {
  const [p, setP] = useState("10000");
  const [s, setS] = useState("70");
  const [w, setW] = useState("70");
  const [v, setV] = useState<Speed>("5");
  const [mode, setMode] = useState<Mode>("brutas");
  const pp = num(p), ss = num(s), ww = num(w), vv = Number(v);
  const valid = pp >= 0 && pp <= 100000 && ss >= 30 && ss <= 130 && ww >= 30 && ww <= 250;
  const r = steps(valid ? pp : 10000, valid ? ss : 70, valid ? ww : 70, vv);
  const kcal = mode === "netas" ? r.net : r.gross;
  return (
    <>
      <div className="tool">
        <form onSubmit={(e) => e.preventDefault()}>
          <p className="hdr">Tus pasos</p>
          <div className="group">
            <NumberCell label="Pasos" value={p} onChange={setP} unit="pasos" />
            <NumberCell label="Largo del paso" value={s} onChange={setS} unit="cm" />
            <NumberCell label="Tu peso" value={w} onChange={setW} unit="kg" decimal />
            <Segmented label="Ritmo" value={v} onChange={setV} options={[{ id: "4", label: "Lento" }, { id: "5", label: "Normal" }, { id: "6", label: "Rápido" }]} />
            <Segmented label="Calorías" value={mode} onChange={setMode} options={[{ id: "brutas", label: "Totales" }, { id: "netas", label: "Netas" }]} />
          </div>
          <p className="note" style={{ margin: "10px 16px" }}>Para medir tu paso, caminá 10 metros normal y contá los pasos: 1.000 ÷ pasos = cm por paso. Lento es 4 km/h, normal 5 y rápido 6.</p>
        </form>
        <div className="res" aria-live="polite">
          <div className="card hero">
            <BigRing arcs={[{ frac: Math.min(1, kcal / 500), color: "var(--pu)" }]}>
              <b><Num value={kcal} /></b><span>kcal {mode === "netas" ? "netas" : "quemadas"}</span>
            </BigRing>
            <div className="kv">
              <div><span>Distancia</span><strong><Num value={r.km} digits={2} suffix=" km" /></strong></div>
              <div><span>Tiempo</span><strong><Num value={r.min} suffix=" min" /></strong></div>
              <div><span>Pasos por km</span><strong><Num value={stepsPerKm(valid ? ss : 70)} /></strong></div>
            </div>
          </div>
          {!valid && <p className="warn">Revisá los datos: hasta 100.000 pasos, paso de 30 a 130 cm y peso de 30 a 250 kg.</p>}
        </div>
      </div>
      <section className="sec" style={{ marginTop: 28 }}>
        <div className="card">
          <h2>Calorías según los pasos, con tu peso</h2>
          <table>
            <thead><tr><th>Pasos</th><th className="n">km</th><th className="n">kcal</th></tr></thead>
            <tbody>{ROWS.map((n) => {
              const b = steps(n, valid ? ss : 70, valid ? ww : 70, vv);
              return <tr key={n} className={n === pp ? "on" : ""}><td>{fmt(n, 0)}</td><td className="n">{fmt(b.km, 1)}</td><td className="n">{fmt(Math.round(mode === "netas" ? b.net : b.gross), 0)}</td></tr>;
            })}</tbody>
          </table>
        </div>
        <div className="card">
          <h2>Cómo se calcula</h2>
          <p>Los pasos por el largo de tu paso dan la distancia. Caminar en llano gasta casi lo mismo por kilómetro a cualquier ritmo normal: cerca de medio kilocaloría por kilo de peso. Las totales suman además lo que gastarías en reposo durante ese tiempo, por eso caminar más lento da un poco más en total.</p>
          <p className="formula">km = pasos × paso (cm) ÷ 100.000</p>
          <p className="formula">Netas = 0,5 × peso (kg) × km</p>
          <p className="formula">Totales = netas + 0,0175 × peso × minutos</p>
          <p>Para otras actividades, usá la <a href="/nutricion/calorias-quemadas/">calculadora de calorías quemadas</a>. Para ver cuánto te acerca a tu meta, mirá la <a href="/nutricion/calculadora-deficit-calorico/">calculadora de déficit calórico</a>. Si pasás a correr, sacá tu ritmo con la <a href="/cardio/calculadora-ritmo-carrera/">calculadora de ritmo</a>.</p>
          <p className="note">Ecuación metabólica de caminata del ACSM (Guidelines for Exercise Testing and Prescription): VO2 = 3,5 + 0,1 × velocidad en m/min, con 5 kcal por litro de oxígeno. Vale para caminar en llano entre 3 y 6 km/h, en adultos. Subidas, mochila o arena gastan más. Los contadores de pasos del celular o el reloj también tienen error.</p>
        </div>
      </section>
    </>
  );
}
