"use client";
import { useState } from "react";
import { ACTIVITY, GOALS, calories, fmt, type Sex } from "@/lib/formulas";
import { CARB_MIN_PCT, FAT_PCT, PROTEIN_PER_KG, macros } from "@/lib/macros";
import { BigRing, Num, NumberCell, Picker, Segmented, num } from "./ui";

type Act = (typeof ACTIVITY)[number]["id"];
type Goal = (typeof GOALS)[number]["id"];
type P = (typeof PROTEIN_PER_KG)[number];
type F = (typeof FAT_PCT)[number];
type Meals = "3" | "4" | "5";

export default function Macros() {
  const [sex, setSex] = useState<Sex>("m");
  const [age, setAge] = useState("30");
  const [h, setH] = useState("175");
  const [w, setW] = useState("75");
  const [act, setAct] = useState<Act>("mod");
  const [goal, setGoal] = useState<Goal>("mantener");
  const [p, setP] = useState<P>("1.6");
  const [f, setF] = useState<F>("25");
  const [meals, setMeals] = useState<Meals>("4");
  const a = num(age), hh = num(h), ww = num(w);
  const valid = a >= 18 && a <= 100 && hh >= 120 && hh <= 230 && ww >= 35 && ww <= 300;
  const factor = ACTIVITY.find((x) => x.id === act)!.factor;
  const delta = GOALS.find((x) => x.id === goal)!.delta;
  const kcal = calories(sex, valid ? ww : 75, valid ? hh : 175, valid ? a : 30, factor, delta).target;
  const m = macros(kcal, valid ? ww : 75, Number(p), Number(f));
  const n = Number(meals);
  const rows = [
    { name: "Proteína", g: m.protein, pct: m.proteinPct, color: "var(--bl)" },
    { name: "Carbohidratos", g: m.carbs, pct: m.carbsPct, color: "var(--c)" },
    { name: "Grasa", g: m.fat, pct: m.fatPct, color: "var(--f)" },
  ];
  return (
    <>
      <div className="tool">
        <form onSubmit={(e) => e.preventDefault()}>
          <p className="hdr">Sobre vos</p>
          <div className="group">
            <Segmented label="Sexo" value={sex} onChange={setSex} options={[{ id: "m", label: "Hombre" }, { id: "f", label: "Mujer" }]} />
            <NumberCell label="Edad" value={age} onChange={setAge} unit="años" />
            <NumberCell label="Altura" value={h} onChange={setH} unit="cm" />
            <NumberCell label="Peso" value={w} onChange={setW} unit="kg" decimal />
            <Picker label="Nivel de actividad" value={act} onChange={setAct} options={ACTIVITY.map((x) => ({ id: x.id, label: x.label, detail: x.detail }))} />
          </div>
          <p className="hdr">Objetivo</p>
          <div className="group">
            <Segmented label="Objetivo" value={goal} onChange={setGoal} options={GOALS.map((x) => ({ id: x.id, label: x.label }))} />
          </div>
          <p className="hdr">Proteína por kg de peso</p>
          <div className="group">
            <Segmented label="Proteína en gramos por kg" value={p} onChange={setP} options={PROTEIN_PER_KG.map((x) => ({ id: x, label: x.replace(".", ",") }))} />
          </div>
          <p className="hdr">Grasa, % de las calorías</p>
          <div className="group">
            <Segmented label="Porcentaje de grasa" value={f} onChange={setF} options={FAT_PCT.map((x) => ({ id: x, label: `${x}%` }))} />
          </div>
          <p className="hdr">Comidas por día</p>
          <div className="group">
            <Segmented label="Comidas por día" value={meals} onChange={setMeals} options={(["3", "4", "5"] as Meals[]).map((x) => ({ id: x, label: x }))} />
          </div>
        </form>
        <div className="res" aria-live="polite">
          <div className="card hero">
            <BigRing arcs={rows.map((r) => ({ frac: r.pct / 100, color: r.color }))}>
              <b><Num value={kcal} /></b><span>kcal por día</span>
            </BigRing>
            <div className="kv">
              {rows.map((r) => (
                <div key={r.name}><span><i className="dot" style={{ background: r.color }} />{r.name}</span><strong><Num value={r.g} suffix=" g" /> · {fmt(r.pct)}%</strong></div>
              ))}
            </div>
          </div>
          {!valid && <p className="warn">Revisá los datos: edad de 18 a 100 años, altura de 120 a 230 cm y peso de 35 a 300 kg.</p>}
          {valid && m.carbs === 0 && <p className="warn">Con estas calorías, la proteína y la grasa ya cubren todo. Bajá la proteína o la grasa.</p>}
          {valid && m.carbs > 0 && m.carbsPct < CARB_MIN_PCT && <p className="note">Los carbohidratos quedan por debajo del {CARB_MIN_PCT}% que se recomienda para la población general. Puede estar bien si entrenás fuerza, pero no hace falta bajarlos tanto.</p>}
        </div>
      </div>
      <section className="sec" style={{ marginTop: 28 }}>
        <div className="card">
          <h2>Por comida ({n} comidas)</h2>
          <table>
            <thead><tr><th>Macro</th><th className="n">Por día</th><th className="n">Por comida</th></tr></thead>
            <tbody>
              {rows.map((r) => <tr key={r.name}><td>{r.name}</td><td className="n">{fmt(r.g)} g</td><td className="n">{fmt(r.g / n)} g</td></tr>)}
              <tr><td>Calorías</td><td className="n">{fmt(kcal)}</td><td className="n">{fmt(kcal / n)}</td></tr>
            </tbody>
          </table>
        </div>
        <div className="card">
          <h2>Cómo se calcula</h2>
          <p>Las calorías salen de la ecuación de Mifflin-St Jeor por tu nivel de actividad y objetivo, igual que en la <a href="/nutricion/calculadora-de-calorias/">calculadora de calorías</a>.</p>
          <p className="formula">proteína = peso × g/kg · grasa = calorías × % ÷ 9 · carbohidratos = resto ÷ 4</p>
          <p>La proteína va por kilo de peso, entre 1,4 y 2,0 g/kg, el rango que sugiere la Sociedad Internacional de Nutrición Deportiva para personas que entrenan (Jäger y colaboradores, 2017). La grasa va entre el 20 y el 35% de las calorías, y los carbohidratos se recomiendan entre el 45 y el 65% (Institute of Medicine, Dietary Reference Intakes, 2005). Cada gramo de proteína o carbohidrato aporta 4 kcal y cada gramo de grasa, 9 kcal.</p>
          <p>Si querés saber en cuánto tiempo llegás a tu peso, probá la <a href="/nutricion/calculadora-deficit-calorico/">calculadora de déficit calórico</a>. Para ver tu proteína según edad y actividad, usá la <a href="/nutricion/calculadora-de-proteinas/">calculadora de proteínas</a>. Para ganar músculo, mirá la <a href="/nutricion/calculadora-superavit-calorico/">calculadora de superávit calórico</a>.</p>
          <p className="note">Es una guía general. No reemplaza la consulta con un profesional, sobre todo en el embarazo, con enfermedad renal u otras enfermedades, o antes de los 18 años.</p>
        </div>
      </section>
    </>
  );
}
