"use client";
import { useState } from "react";
import { caffeine, type Situacion } from "@/lib/cafeina";
import { BigRing, Num, NumberCell, Segmented, num } from "./ui";

const r0 = (x: number) => Math.round(x).toString();

export default function Cafeina() {
  const [w, setW] = useState("70");
  const [s, setS] = useState<Situacion>("adulto");
  const ww = num(w);
  const valid = ww >= 35 && ww <= 250;
  const r = caffeine(valid ? ww : 70, s);
  return (
    <>
      <div className="tool">
        <form onSubmit={(e) => e.preventDefault()}>
          <p className="hdr">Sobre vos</p>
          <div className="group">
            <NumberCell label="Peso" value={w} onChange={setW} unit="kg" decimal />
            <Segmented label="Situación" value={s} onChange={setS} options={[{ id: "adulto", label: "Adulto" }, { id: "embarazo", label: "Embarazo o lactancia" }]} />
          </div>
        </form>
        <div className="res" aria-live="polite">
          <div className="card hero">
            <BigRing arcs={[{ frac: Math.min(1, r.maxOk / r.cap), color: "var(--bl)" }]}>
              <b><Num value={r.minOk} digits={0} />–<Num value={r.maxOk} digits={0} /> mg</b><span>unos 60 min antes</span>
            </BigRing>
            <div className="kv">
              <div><span>Por kilo</span><strong>3 a 6 mg</strong></div>
              <div><span>Tope por día</span><strong>{r.cap} mg</strong></div>
              {s === "adulto" && <div><span>Tope por toma</span><strong>200 mg</strong></div>}
            </div>
          </div>
          {!valid && <p className="warn">Revisá el peso: de 35 a 250 kg.</p>}
          {valid && r.overCap && <p className="warn">Con tu peso, la dosis alta ({r0(r.max)} mg) pasa el tope diario de {r.cap} mg. Quedate en el tope y contá el café, el mate y las bebidas del resto del día.</p>}
          <p className="note">Empezá por la dosis baja: rinde casi lo mismo con menos nervios y mejor sueño.</p>
        </div>
      </div>
      <section className="sec" style={{ marginTop: 28 }}>
        <div className="card">
          <h2>Dosis según el peso</h2>
          <table>
            <thead><tr><th>Peso</th><th className="n">3 mg/kg</th><th className="n">6 mg/kg</th></tr></thead>
            <tbody>
              {[50, 60, 70, 80, 90, 100].map((k) => { const x = caffeine(k); return <tr key={k}><td>{k} kg</td><td className="n">{r0(x.min)} mg</td><td className="n">{r0(x.max)} mg{x.overCap ? " *" : ""}</td></tr>; })}
            </tbody>
          </table>
          <p className="note">* Pasa los 400 mg por día que EFSA considera seguros para adultos.</p>
        </div>
        <div className="card">
          <h2>Cómo se calcula</h2>
          <p className="formula">dosis = peso × 3 a 6 mg/kg · tope diario = 400 mg (adultos) o 200 mg (embarazo y lactancia)</p>
          <p>La Sociedad Internacional de Nutrición Deportiva (ISSN) indica que la cafeína mejora el rendimiento con 3 a 6 mg por kilo tomados unos 60 minutos antes del ejercicio, y que dosis más altas, como 9 mg por kilo, no suman beneficio y aumentan los efectos adversos (Guest y colaboradores, 2021). La Autoridad Europea de Seguridad Alimentaria (EFSA) considera seguras para adultos sanos tomas de hasta 200 mg y hasta 400 mg en el día; en embarazo y lactancia, hasta 200 mg por día (EFSA, 2015).</p>
          <p>La cafeína de cada café, mate o bebida cambia mucho según la preparación y la marca: mirá la etiqueta. Si entrenás de noche, mirá también la <a href="/salud/calculadora-de-sueno/">calculadora de sueño</a>. Para otros suplementos, la <a href="/nutricion/dosis-de-creatina/">dosis de creatina por peso</a>.</p>
          <p className="note">Es una guía general para adultos sanos. Consultá a un profesional antes de los 18 años o si tenés presión alta, problemas del corazón, ansiedad o insomnio.</p>
        </div>
      </section>
    </>
  );
}
