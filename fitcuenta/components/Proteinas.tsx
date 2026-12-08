"use client";
import { useState } from "react";
import { fmt } from "@/lib/formulas";
import { PROFILES, protein, type Profile } from "@/lib/proteinas";
import { BigRing, Num, NumberCell, Picker, Segmented, num } from "./ui";

type Meals = "3" | "4" | "5";
const f1 = (x: number) => x.toFixed(1).replace(".", ",");

export default function Proteinas() {
  const [w, setW] = useState("70");
  const [age, setAge] = useState("30");
  const [prof, setProf] = useState<Profile>("act");
  const [meals, setMeals] = useState<Meals>("4");
  const ww = num(w), a = num(age);
  const valid = ww >= 35 && ww <= 300 && a >= 18 && a <= 100;
  const W = valid ? ww : 70, A = valid ? a : 30;
  const r = protein(W, prof, A, Number(meals));
  return (
    <>
      <div className="tool">
        <form onSubmit={(e) => e.preventDefault()}>
          <p className="hdr">Sobre vos</p>
          <div className="group">
            <NumberCell label="Peso" value={w} onChange={setW} unit="kg" decimal />
            <NumberCell label="Edad" value={age} onChange={setAge} unit="años" />
            <Picker label="Actividad" value={prof} onChange={setProf} options={PROFILES.map((x) => ({ id: x.id, label: x.label, detail: x.detail }))} />
          </div>
          <p className="hdr">Comidas por día</p>
          <div className="group">
            <Segmented label="Comidas por día" value={meals} onChange={setMeals} options={(["3", "4", "5"] as Meals[]).map((x) => ({ id: x, label: x }))} />
          </div>
        </form>
        <div className="res" aria-live="polite">
          <div className="card hero">
            <BigRing arcs={[{ frac: r.target / r.max, color: "var(--bl)" }]}>
              <b><Num value={r.target} /> g</b><span>proteína por día</span>
            </BigRing>
            <div className="kv">
              <div><span>Rango</span><strong>{fmt(r.min)} a {fmt(r.max)} g</strong></div>
              <div><span>Por kg de peso</span><strong>{f1(r.lo)} a {f1(r.hi)} g/kg</strong></div>
              <div><span>Por comida ({meals})</span><strong><Num value={r.perMeal} suffix=" g" /></strong></div>
            </div>
          </div>
          {!valid && <p className="warn">Revisá los datos: peso de 35 a 300 kg y edad de 18 a 100 años.</p>}
          {valid && A >= 65 && <p className="note">Desde los 65 años se recomienda algo más de proteína para cuidar la masa muscular.</p>}
        </div>
      </div>
      <section className="sec" style={{ marginTop: 28 }}>
        <div className="card">
          <h2>Según cuánto te movés ({fmt(W)} kg)</h2>
          <table>
            <thead><tr><th>Actividad</th><th className="n">g/kg</th><th className="n">g por día</th></tr></thead>
            <tbody>
              {PROFILES.map((p) => { const x = protein(W, p.id, A, 1); return <tr key={p.id}><td>{p.label}</td><td className="n">{f1(x.lo)}–{f1(x.hi)}</td><td className="n">{fmt(x.min)}–{fmt(x.max)}</td></tr>; })}
            </tbody>
          </table>
        </div>
        <div className="card">
          <h2>Cómo se calcula</h2>
          <p className="formula">proteína por día = peso × g/kg · por comida = total ÷ comidas</p>
          <p>Para adultos sedentarios la recomendación mínima es 0,8 g/kg (Institute of Medicine, Dietary Reference Intakes, 2005). Si hacés ejercicio, la Sociedad Internacional de Nutrición Deportiva sugiere 1,4 a 2,0 g/kg (Jäger y colaboradores, 2017). Con entrenamiento de fuerza, un metaanálisis encontró que la ganancia muscular deja de mejorar cerca de 1,6 g/kg, con margen hasta 2,2 g/kg (Morton y colaboradores, 2018). Desde los 65 años, el grupo PROT-AGE recomienda 1,0 a 1,2 g/kg, y 1,2 a 1,5 g/kg si sos activo (Bauer y colaboradores, 2013).</p>
          <p>Para repartir el resto de tu dieta, usá la <a href="/nutricion/calculadora-de-macros/">calculadora de macros</a> o la <a href="/nutricion/calculadora-de-calorias/">calculadora de calorías</a>. Y para hidratarte bien, la <a href="/nutricion/calculadora-de-agua/">calculadora de agua</a>. Si tomás creatina, mirá la <a href="/nutricion/dosis-de-creatina/">dosis de creatina por peso</a>.</p>
          <p className="note">Es una guía general. No reemplaza la consulta con un profesional, sobre todo con enfermedad renal, en el embarazo o la lactancia, o antes de los 18 años. Si tenés mucho sobrepeso, calcular con el peso total da de más.</p>
        </div>
      </section>
    </>
  );
}
