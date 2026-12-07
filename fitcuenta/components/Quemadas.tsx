"use client";
import { useState } from "react";
import { ACTIVITIES, burned } from "@/lib/met";
import { fmt } from "@/lib/formulas";
import { BigRing, Num, NumberCell, Picker, Segmented, num } from "./ui";

type Mode = "brutas" | "netas";

export default function Quemadas() {
  const [act, setAct] = useState(ACTIVITIES[0].id);
  const [w, setW] = useState("70");
  const [min, setMin] = useState("30");
  const [mode, setMode] = useState<Mode>("brutas");
  const a = ACTIVITIES.find((x) => x.id === act) ?? ACTIVITIES[0];
  const ww = num(w), mm = num(min);
  const valid = ww >= 30 && ww <= 250 && mm >= 1 && mm <= 600;
  const r = burned(a.met, valid ? ww : 70, valid ? mm : 30);
  const kcal = mode === "netas" ? r.net : r.gross;
  return (
    <>
      <div className="tool">
        <form onSubmit={(e) => e.preventDefault()}>
          <p className="hdr">Tu actividad</p>
          <div className="group">
            <Picker label="Actividad" value={act} onChange={setAct} options={ACTIVITIES.map((x) => ({ id: x.id, label: x.name, detail: `${x.group} · ${fmt(x.met, 1)} MET` }))} />
            <NumberCell label="Tu peso" value={w} onChange={setW} unit="kg" decimal />
            <NumberCell label="Duración" value={min} onChange={setMin} unit="min" />
            <Segmented label="Calorías" value={mode} onChange={setMode} options={[{ id: "brutas", label: "Totales" }, { id: "netas", label: "Netas" }]} />
          </div>
          <p className="note" style={{ margin: "10px 16px" }}>Las netas restan lo que gastarías igual en reposo en ese tiempo.</p>
        </form>
        <div className="res" aria-live="polite">
          <div className="card hero">
            <BigRing arcs={[{ frac: Math.min(1, kcal / 600), color: "var(--pu)" }]}>
              <b><Num value={kcal} /></b><span>kcal {mode === "netas" ? "netas" : "quemadas"}</span>
            </BigRing>
            <div className="kv">
              <div><span>Por hora</span><strong><Num value={(kcal / (valid ? mm : 30)) * 60} suffix=" kcal" /></strong></div>
              <div><span>Intensidad</span><strong>{fmt(a.met, 1)} MET</strong></div>
            </div>
          </div>
          {!valid && <p className="warn">Revisá los datos: peso de 30 a 250 kg y de 1 a 600 minutos.</p>}
        </div>
      </div>
      <section className="sec" style={{ marginTop: 28 }}>
        <div className="card">
          <h2>Calorías en {valid ? fmt(mm, 0) : 30} minutos con tu peso</h2>
          <table>
            <thead><tr><th>Actividad</th><th className="n">MET</th><th className="n">kcal</th></tr></thead>
            <tbody>{ACTIVITIES.map((x) => {
              const b = burned(x.met, valid ? ww : 70, valid ? mm : 30);
              return <tr key={x.id} className={x.id === act ? "on" : ""}><td>{x.name}</td><td className="n">{fmt(x.met, 1)}</td><td className="n">{fmt(Math.round(mode === "netas" ? b.net : b.gross), 0)}</td></tr>;
            })}</tbody>
          </table>
        </div>
        <div className="card">
          <h2>Cómo se calcula</h2>
          <p>Un MET es el gasto de estar sentado en reposo. Cada actividad tiene un valor MET que dice cuántas veces más energía gasta. Con tu peso y el tiempo se pasa a calorías.</p>
          <p className="formula">kcal = MET × 3,5 × peso (kg) ÷ 200 × minutos</p>
          <p className="formula">Netas = (MET − 1) × 3,5 × peso ÷ 200 × minutos</p>
          <p>Para saber cuánto te acerca esto a tu meta, usá la <a href="/nutricion/calculadora-deficit-calorico/">calculadora de déficit calórico</a> o mirá tu gasto diario total en la <a href="/nutricion/calculadora-de-calorias/">calculadora de calorías</a>. Para dosificar la intensidad, calculá tus <a href="/cardio/zonas-frecuencia-cardiaca/">zonas de frecuencia cardíaca</a>. Si contás pasos, pasalos a calorías con la <a href="/cardio/calorias-por-pasos/">calculadora de calorías por pasos</a>.</p>
          <p className="note">Fórmula del ACSM (Guidelines for Exercise Testing and Prescription). Valores MET del Compendium of Physical Activities 2011 (Ainsworth y colaboradores, Med Sci Sports Exerc 2011;43:1575-81). Son promedios de adultos: el gasto real puede variar un 20 % o más según técnica, terreno y estado físico. Los relojes deportivos también estiman. No aplica a menores.</p>
        </div>
      </section>
    </>
  );
}
