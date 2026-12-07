"use client";
import { useState } from "react";
import { BMI_CLASSES, bmi, bmiClass, fmt, healthyRange } from "@/lib/formulas";
import { BigRing, Num, NumberCell, num } from "./ui";

const SEG = [
  { from: 15, to: 18.5, color: "var(--bl)" }, { from: 18.5, to: 25, color: "var(--gr)" },
  { from: 25, to: 30, color: "var(--c)" }, { from: 30, to: 40, color: "var(--or)" }, { from: 40, to: 45, color: "var(--f)" },
];
const colorFor = (v: number) => (SEG.find((s) => v < s.to) ?? SEG[SEG.length - 1]).color;

export default function Imc() {
  const [h, setH] = useState("175");
  const [w, setW] = useState("78");
  const hh = num(h), ww = num(w);
  const valid = hh >= 120 && hh <= 230 && ww >= 30 && ww <= 300;
  const v = valid ? bmi(ww, hh) : bmi(78, 175);
  const [lo, hi] = healthyRange(valid ? hh : 175);
  const pos = Math.min(100, Math.max(0, ((v - 15) / 30) * 100));
  const diff = ww < lo ? lo - ww : ww > hi ? ww - hi : 0;
  return (
    <>
      <div className="tool">
        <form onSubmit={(e) => e.preventDefault()}>
          <p className="hdr">Tus datos</p>
          <div className="group">
            <NumberCell label="Altura" value={h} onChange={setH} unit="cm" />
            <NumberCell label="Peso" value={w} onChange={setW} unit="kg" decimal />
          </div>
          <p className="note" style={{ margin: "10px 16px" }}>Para adultos de 18 años o más. En chicos se usan tablas por edad.</p>
        </form>
        <div className="res" aria-live="polite">
          <div className="card hero">
            <BigRing arcs={[{ frac: pos / 100, color: colorFor(v) }]}>
              <b><Num value={v} digits={1} /></b><span>{bmiClass(v)}</span>
            </BigRing>
            <div className="kv">
              <div><span>Peso saludable para tu altura</span><strong>{fmt(lo)} a {fmt(hi)} kg</strong></div>
              <div><span>{diff === 0 ? "Estás dentro del rango" : ww < lo ? "Para llegar al rango" : "Por encima del rango"}</span><strong>{diff === 0 ? "En rango" : <Num value={diff} digits={1} suffix=" kg" />}</strong></div>
            </div>
          </div>
          <div className="card" style={{ marginTop: 14 }}>
            <div className="scale" aria-hidden="true">
              <div className="bar">{SEG.map((s) => <div key={s.from} style={{ flex: s.to - s.from, background: s.color }} />)}</div>
              <span className="mark" style={{ left: `calc(${pos}% - 2px)` }} />
              <div className="lbl">{[15, 18.5, 25, 30, 40, 45].map((x) => <span key={x} style={{ left: `${((x - 15) / 30) * 100}%` }}>{fmt(x, x % 1 ? 1 : 0)}</span>)}</div>
            </div>
          </div>
          {!valid && <p className="warn">Revisá los datos: altura de 120 a 230 cm y peso de 30 a 300 kg.</p>}
        </div>
      </div>
      <section className="sec" style={{ marginTop: 28 }}>
        <div className="card">
          <h2>Clasificación de la OMS</h2>
          <table>
            <thead><tr><th>Categoría</th><th className="n">IMC</th></tr></thead>
            <tbody>{BMI_CLASSES.map((c, i) => {
              const min = i === 0 ? 0 : BMI_CLASSES[i - 1].max;
              const range = i === 0 ? "menos de 18,5" : c.max === Infinity ? "40 o más" : `${fmt(min, 1)} a ${fmt(c.max - 0.1, 1)}`;
              return <tr key={c.label} className={bmiClass(v) === c.label ? "on" : ""}><td>{c.label}</td><td className="n">{range}</td></tr>;
            })}</tbody>
          </table>
        </div>
        <div className="card">
          <h2>Cómo se calcula</h2>
          <p>El índice de masa corporal es el peso dividido por la altura al cuadrado, con la altura en metros. Es el indicador que usa la Organización Mundial de la Salud para clasificar el peso en adultos.</p>
          <p className="formula">IMC = peso (kg) ÷ altura (m)²</p>
          <p>Ejemplo: 78 kg y 1,75 m dan 78 ÷ 3,06 = 25,5, en el límite del sobrepeso.</p>
          <p>Si querés bajar hasta un peso saludable, la <a href="/nutricion/calculadora-deficit-calorico/">calculadora de déficit calórico</a> te dice cuánto comer y cuánto vas a tardar. Para comparar con otras fórmulas, probá la <a href="/nutricion/calculadora-peso-ideal/">calculadora de peso ideal</a>. El IMC no distingue músculo de grasa: para eso está la <a href="/nutricion/calculadora-grasa-corporal/">calculadora de grasa corporal</a>, y para ver la grasa del abdomen, el <a href="/nutricion/indice-cintura-cadera/">índice cintura-cadera</a>. Si estás embarazada, mirá cuánto se recomienda aumentar con la <a href="/nutricion/aumento-de-peso-embarazo/">calculadora de aumento de peso en el embarazo</a>.</p>
          <p className="note">El IMC no distingue músculo de grasa. Una persona musculosa puede dar sobrepeso sin tener exceso de grasa. Tomalo como una referencia y consultá a un profesional para una evaluación completa.</p>
        </div>
      </section>
    </>
  );
}
