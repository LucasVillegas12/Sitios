"use client";
import { useState } from "react";
import { fmt } from "@/lib/formulas";
import { CATS, bodyFat, type Sex } from "@/lib/grasa";
import { BigRing, Num, NumberCell, Segmented, num } from "./ui";

export default function Grasa() {
  const [sex, setSex] = useState<Sex>("m");
  const [h, setH] = useState("175");
  const [w, setW] = useState("78");
  const [neck, setNeck] = useState("38");
  const [waist, setWaist] = useState("85");
  const [hip, setHip] = useState("98");
  const v = { h: num(h), w: num(w), n: num(neck), wa: num(waist), hp: num(hip) };
  const f = sex === "f";
  const valid = v.h >= 140 && v.h <= 220 && v.w >= 35 && v.w <= 250 && v.n >= 25 && v.n <= 60 && v.wa >= 50 && v.wa <= 170 &&
    (!f || (v.hp >= 60 && v.hp <= 180)) && (f ? v.wa + v.hp > v.n : v.wa > v.n);
  const r = valid ? bodyFat(sex, v.h, v.n, v.wa, v.hp, v.w) : bodyFat(sex, 175, 38, 85, 98, 78);
  const pct = Math.max(0, r.pct);
  return (
    <>
      <div className="tool">
        <form onSubmit={(e) => e.preventDefault()}>
          <p className="hdr">Sobre vos</p>
          <div className="group">
            <Segmented label="Sexo" value={sex} onChange={setSex} options={[{ id: "m", label: "Hombre" }, { id: "f", label: "Mujer" }]} />
            <NumberCell label="Altura" value={h} onChange={setH} unit="cm" decimal />
            <NumberCell label="Peso" value={w} onChange={setW} unit="kg" decimal />
          </div>
          <p className="hdr">Contornos</p>
          <div className="group">
            <NumberCell label="Cuello" value={neck} onChange={setNeck} unit="cm" decimal />
            <NumberCell label="Cintura" value={waist} onChange={setWaist} unit="cm" decimal />
            {f && <NumberCell label="Cadera" value={hip} onChange={setHip} unit="cm" decimal />}
          </div>
        </form>
        <div className="res" aria-live="polite">
          <div className="card hero">
            <BigRing arcs={[{ frac: Math.min(pct, 50) / 50, color: "var(--bl)" }]}>
              <b><Num value={pct} digits={1} /> %</b><span>{r.category}</span>
            </BigRing>
            <div className="kv">
              <div><span>Grasa</span><strong>{fmt(r.fatKg, 1)} kg</strong></div>
              <div><span>Masa magra</span><strong>{fmt(r.leanKg, 1)} kg</strong></div>
            </div>
          </div>
          {!valid && <p className="warn">Revisá los datos: altura 140 a 220 cm, peso 35 a 250 kg, cuello 25 a 60 cm, cintura 50 a 170 cm{f ? ", cadera 60 a 180 cm" : ""}. La cintura tiene que ser mayor que el cuello.</p>}
        </div>
      </div>
      <section className="sec" style={{ marginTop: 28 }}>
        <div className="card">
          <h2>Categorías ({f ? "mujeres" : "hombres"})</h2>
          <table>
            <thead><tr><th>Categoría</th><th className="n">% de grasa</th></tr></thead>
            <tbody>{CATS[sex].map((c, i, a) => <tr key={c.label}><td>{c.label}</td><td className="n">{a[i + 1] ? `${c.from} a ${a[i + 1].from - 1}` : `${c.from} o más`}</td></tr>)}</tbody>
          </table>
        </div>
        <div className="card">
          <h2>Cómo medir</h2>
          <p>Usá una cinta métrica flexible, sin apretar la piel, de pie y relajado. Cuello: justo debajo de la nuez, con la cinta apenas inclinada hacia abajo. Cintura: {f ? "en la parte más angosta del abdomen" : "a la altura del ombligo"}, al final de una exhalación normal.{f ? " Cadera: en la parte más ancha de los glúteos." : ""} Medí dos veces y usá el promedio.</p>
        </div>
        <div className="card">
          <h2>Cómo se calcula</h2>
          <p className="formula">{f ? "% grasa = 495 / (1,29579 − 0,35004 × log10(cintura + cadera − cuello) + 0,22100 × log10(altura)) − 450" : "% grasa = 495 / (1,0324 − 0,19077 × log10(cintura − cuello) + 0,15456 × log10(altura)) − 450"}</p>
          <p>Es el método de la Marina de Estados Unidos, publicado por Hodgdon y Beckett (Naval Health Research Center, 1984), con medidas en centímetros. Los kilos de grasa son el peso por ese porcentaje y el resto es masa magra. Las categorías son las del American Council on Exercise (ACE).</p>
          <p>Para comparar con tu IMC usá la <a href="/nutricion/calculadora-de-imc/">calculadora de IMC</a>, y para ver cuánta proteína necesitás según tu peso, la <a href="/nutricion/calculadora-de-proteinas/">calculadora de proteínas</a>. Con tu porcentaje podés sacar tu masa magra y tu índice de músculo en la <a href="/nutricion/calculadora-ffmi/">calculadora de FFMI</a>. Con la misma cinta podés ver tu <a href="/nutricion/indice-cintura-cadera/">índice cintura-cadera</a>.</p>
          <p className="note">Es una estimación: frente a métodos de laboratorio suele errar por unos 3 a 4 puntos, y un centímetro mal medido en la cintura cambia el resultado. No sirve durante el embarazo ni para menores de 18 años.</p>
        </div>
      </section>
    </>
  );
}
