"use client";
import { useState } from "react";
import { ACTIVITY, calories, fmt, type Sex } from "@/lib/formulas";
import { DEFICIT_MAX, KCAL_PER_KG, clampDeficit, daysToLose, deficitFor, tooFast, weeklyLoss } from "@/lib/deficit";
import { BigRing, Num, NumberCell, Picker, Segmented, num } from "./ui";

type Act = (typeof ACTIVITY)[number]["id"];
type Mode = "deficit" | "fecha";
type D = "250" | "500" | "750" | "1000";

export default function Deficit() {
  const [sex, setSex] = useState<Sex>("m");
  const [age, setAge] = useState("30");
  const [h, setH] = useState("175");
  const [w, setW] = useState("85");
  const [goal, setGoal] = useState("78");
  const [act, setAct] = useState<Act>("mod");
  const [mode, setMode] = useState<Mode>("deficit");
  const [d, setD] = useState<D>("500");
  const [weeks, setWeeks] = useState("12");
  const a = num(age), hh = num(h), ww = num(w), gg = num(goal), wk = num(weeks);
  const valid = a >= 18 && a <= 100 && hh >= 120 && hh <= 230 && ww >= 35 && ww <= 300 && gg >= 30 && gg < ww && (mode === "deficit" || (wk >= 1 && wk <= 104));
  const kg = valid ? ww - gg : 0;
  const factor = ACTIVITY.find((x) => x.id === act)!.factor;
  const tdee = calories(sex, valid ? ww : 85, valid ? hh : 175, valid ? a : 30, factor, 0).tdee;
  const rawDeficit = mode === "deficit" ? Number(d) : valid ? deficitFor(kg, wk * 7) : 500;
  const deficit = clampDeficit(rawDeficit);
  const days = valid ? daysToLose(kg, deficit) : 0;
  const intake = tdee - deficit;
  const floor = sex === "m" ? 1500 : 1200;
  const end = new Date(Date.now() + days * 86400000).toLocaleDateString("es", { day: "numeric", month: "long", year: "numeric" });
  return (
    <>
      <div className="tool">
        <form onSubmit={(e) => e.preventDefault()}>
          <p className="hdr">Sobre vos</p>
          <div className="group">
            <Segmented label="Sexo" value={sex} onChange={setSex} options={[{ id: "m", label: "Hombre" }, { id: "f", label: "Mujer" }]} />
            <NumberCell label="Edad" value={age} onChange={setAge} unit="años" />
            <NumberCell label="Altura" value={h} onChange={setH} unit="cm" />
            <Picker label="Nivel de actividad" value={act} onChange={setAct} options={ACTIVITY.map((x) => ({ id: x.id, label: x.label, detail: x.detail }))} />
          </div>
          <p className="hdr">Peso</p>
          <div className="group">
            <NumberCell label="Peso actual" value={w} onChange={setW} unit="kg" decimal />
            <NumberCell label="Peso meta" value={goal} onChange={setGoal} unit="kg" decimal />
          </div>
          <p className="hdr">Plan</p>
          <div className="group">
            <Segmented label="Calcular" value={mode} onChange={setMode} options={[{ id: "deficit", label: "Por déficit" }, { id: "fecha", label: "Por plazo" }]} />
            {mode === "deficit"
              ? <Segmented label="Déficit diario (kcal)" value={d} onChange={setD} options={(["250", "500", "750", "1000"] as D[]).map((x) => ({ id: x, label: x }))} />
              : <NumberCell label="Plazo" value={weeks} onChange={setWeeks} unit="semanas" />}
          </div>
        </form>
        <div className="res" aria-live="polite">
          <div className="card hero">
            <BigRing arcs={[{ frac: deficit / DEFICIT_MAX, color: "var(--or)" }, { frac: Math.min(1, intake / tdee), color: "var(--gr)" }]}>
              {mode === "deficit" ? <><b><Num value={days / 7} digits={1} /></b><span>semanas</span></> : <><b><Num value={deficit} /></b><span>kcal de déficit</span></>}
            </BigRing>
            <div className="kv">
              <div><span><i className="dot" style={{ background: "var(--gr)" }} />Comer por día</span><strong><Num value={intake} suffix=" kcal" /></strong></div>
              <div><span><i className="dot" style={{ background: "var(--or)" }} />Déficit diario</span><strong><Num value={deficit} suffix=" kcal" /></strong></div>
              <div><span><i className="dot" style={{ background: "var(--fill)" }} />Mantenimiento</span><strong><Num value={tdee} suffix=" kcal" /></strong></div>
              <div><span>Ritmo</span><strong><Num value={weeklyLoss(deficit)} digits={2} suffix=" kg/sem" /></strong></div>
            </div>
            {valid && <p className="note">Llegarías a {fmt(gg, 1)} kg cerca del {end}, como mínimo.</p>}
          </div>
          {!valid && <p className="warn">Revisá los datos: edad de 18 a 100 años, altura de 120 a 230 cm, peso de 35 a 300 kg, peso meta menor al actual (mínimo 30 kg) y plazo de 1 a 104 semanas.</p>}
          {valid && rawDeficit > DEFICIT_MAX && <p className="warn">Para llegar en ese plazo harían falta {fmt(rawDeficit)} kcal por día. Se muestra el máximo de {fmt(DEFICIT_MAX)}; conviene alargar el plazo.</p>}
          {valid && tooFast(ww, deficit) && <p className="warn">Ese ritmo supera el 1% de tu peso por semana. Es mejor ir más despacio.</p>}
          {valid && intake < floor && <p className="warn">Comerías menos de {fmt(floor)} kcal por día. Bajar así no se recomienda sin seguimiento profesional.</p>}
        </div>
      </div>
      <section className="sec" style={{ marginTop: 28 }}>
        <div className="card">
          <h2>Según el déficit</h2>
          <table>
            <thead><tr><th>Déficit</th><th className="n">Kg por semana</th><th className="n">Semanas</th></tr></thead>
            <tbody>{[250, 500, 750, 1000].map((x) => (
              <tr key={x} className={x === deficit ? "on" : ""}><td>{x} kcal</td><td className="n">{fmt(weeklyLoss(x), 2)}</td><td className="n">{valid ? fmt(daysToLose(kg, x) / 7, 1) : "–"}</td></tr>
            ))}</tbody>
          </table>
        </div>
        <div className="card">
          <h2>Cómo se calcula</h2>
          <p>Se usa la regla clásica de que bajar 1 kg de peso equivale a un déficit de unas {fmt(KCAL_PER_KG)} kcal (Wishnofsky, American Journal of Clinical Nutrition, 1958).</p>
          <p className="formula">días = kg a bajar × 7700 ÷ déficit diario</p>
          <p>Tu mantenimiento sale de la ecuación de Mifflin-St Jeor por tu nivel de actividad, igual que en la <a href="/nutricion/calculadora-de-calorias/">calculadora de calorías</a>. Lo que comés por día es ese mantenimiento menos el déficit. Para repartirlo en proteína, grasa y carbohidratos, usá la <a href="/nutricion/calculadora-de-macros/">calculadora de macros</a>. Si no sabés qué peso meta poner, mirá la <a href="/nutricion/calculadora-peso-ideal/">calculadora de peso ideal</a>. Para ver cuánto gastás al entrenar, usá la <a href="/nutricion/calorias-quemadas/">calculadora de calorías quemadas</a> o, si caminás, la de <a href="/cardio/calorias-por-pasos/">calorías por pasos</a>. Si querés subir de peso, usá la <a href="/nutricion/calculadora-superavit-calorico/">calculadora de superávit calórico</a>. Si te sirve ordenar los horarios, probá el <a href="/nutricion/ayuno-intermitente/">ayuno intermitente</a>.</p>
          <p className="note">Es una estimación mínima: al bajar de peso el gasto también baja y la pérdida se frena (Hall y colaboradores, The Lancet, 2011). No reemplaza la consulta con un profesional, sobre todo en el embarazo, con enfermedades o antes de los 18 años.</p>
        </div>
      </section>
    </>
  );
}
