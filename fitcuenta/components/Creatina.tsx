"use client";
import { useState } from "react";
import { creatine } from "@/lib/creatina";
import { BigRing, Num, NumberCell, Segmented, num } from "./ui";

type Mode = "carga" | "sin";
const f1 = (x: number) => (Math.round(x * 10) / 10).toString().replace(".", ",");

export default function Creatina() {
  const [w, setW] = useState("70");
  const [mode, setMode] = useState<Mode>("carga");
  const ww = num(w);
  const valid = ww >= 35 && ww <= 250;
  const W = valid ? ww : 70;
  const r = creatine(W);
  return (
    <>
      <div className="tool">
        <form onSubmit={(e) => e.preventDefault()}>
          <p className="hdr">Sobre vos</p>
          <div className="group">
            <NumberCell label="Peso" value={w} onChange={setW} unit="kg" decimal />
          </div>
          <p className="hdr">Cómo empezar</p>
          <div className="group">
            <Segmented label="Cómo empezar" value={mode} onChange={setMode} options={[{ id: "carga", label: "Con carga" }, { id: "sin", label: "Sin carga" }]} />
          </div>
        </form>
        <div className="res" aria-live="polite">
          <div className="card hero">
            {mode === "carga" ? (
              <BigRing arcs={[{ frac: 1, color: "var(--bl)" }]}>
                <b><Num value={r.load} digits={1} /> g</b><span>por día, 5 a 7 días</span>
              </BigRing>
            ) : (
              <BigRing arcs={[{ frac: 1, color: "var(--bl)" }]}>
                <b><Num value={r.maint} digits={1} /> g</b><span>por día, desde el día 1</span>
              </BigRing>
            )}
            <div className="kv">
              {mode === "carga" && <div><span>En 4 tomas</span><strong>{f1(r.perDose)} g cada una</strong></div>}
              <div><span>Mantenimiento</span><strong>{f1(r.maint)} a {f1(Math.max(5, r.maint))} g por día</strong></div>
              <div><span>Músculo saturado</span><strong>{mode === "carga" ? "en 5 a 7 días" : "en unas 4 semanas"}</strong></div>
            </div>
          </div>
          {!valid && <p className="warn">Revisá el peso: de 35 a 250 kg.</p>}
          <p className="note">Las dos formas llegan al mismo resultado. La carga solo lo adelanta y puede sumar 1 a 2 kg de agua.</p>
        </div>
      </div>
      <section className="sec" style={{ marginTop: 28 }}>
        <div className="card">
          <h2>Dosis según el peso</h2>
          <table>
            <thead><tr><th>Peso</th><th className="n">Carga (g/día)</th><th className="n">Mantenimiento (g/día)</th></tr></thead>
            <tbody>
              {[50, 60, 70, 80, 90, 100, 120].map((k) => { const x = creatine(k); return <tr key={k}><td>{k} kg</td><td className="n">{f1(x.load)}</td><td className="n">{f1(x.maint)}–{f1(Math.max(5, x.maint))}</td></tr>; })}
            </tbody>
          </table>
        </div>
        <div className="card">
          <h2>Cómo se calcula</h2>
          <p className="formula">carga = peso × 0,3 g/kg (5 a 7 días, en 4 tomas) · mantenimiento = peso × 0,03 g/kg, mínimo 3 g</p>
          <p>La Sociedad Internacional de Nutrición Deportiva (ISSN) indica que la forma más rápida de llenar los depósitos del músculo es una carga de 0,3 g por kilo por día durante 5 a 7 días, seguida de 3 a 5 g por día; los deportistas más grandes pueden necesitar algo más (Kreider y colaboradores, 2017). Sin carga, 3 g por día durante unas 4 semanas llegan al mismo nivel (Hultman y colaboradores, 1996). Las dosis valen para creatina monohidrato.</p>
          <p>Si también usás cafeína, mirá la <a href="/nutricion/dosis-de-cafeina/">dosis de cafeína por peso</a>. Para el resto de tu dieta, usá la <a href="/nutricion/calculadora-de-proteinas/">calculadora de proteínas</a> o la <a href="/nutricion/calculadora-superavit-calorico/">calculadora de superávit calórico</a>.</p>
          <p className="note">Es una guía general para adultos sanos. Consultá a un profesional si tenés enfermedad renal, si estás embarazada o en lactancia, o antes de los 18 años.</p>
        </div>
      </section>
    </>
  );
}
