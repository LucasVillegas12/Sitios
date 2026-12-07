"use client";
import { useState } from "react";
import { ACTIVITY, GOALS, calories, fmt, type Sex } from "@/lib/formulas";
import { BigRing, MiniRing, Num, NumberCell, Picker, Segmented, num } from "./ui";

type Act = (typeof ACTIVITY)[number]["id"];
type Goal = (typeof GOALS)[number]["id"];

export default function Calorias() {
  const [sex, setSex] = useState<Sex>("m");
  const [age, setAge] = useState("30");
  const [h, setH] = useState("175");
  const [w, setW] = useState("78");
  const [act, setAct] = useState<Act>("mod");
  const [goal, setGoal] = useState<Goal>("bajar");
  const a = num(age), hh = num(h), ww = num(w);
  const valid = a >= 18 && a <= 100 && hh >= 120 && hh <= 230 && ww >= 35 && ww <= 250;
  const factor = ACTIVITY.find((x) => x.id === act)!.factor;
  const delta = GOALS.find((x) => x.id === goal)!.delta;
  const r = calories(sex, valid ? ww : 78, valid ? hh : 175, valid ? a : 30, factor, delta);
  const max = r.tdee * 1.15;
  const kcal = r.protein * 4 + r.fat * 9 + r.carbs * 4;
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
          </div>
          <p className="hdr">Actividad</p>
          <div className="group">
            <Picker label="Nivel de actividad" value={act} onChange={setAct} options={ACTIVITY.map((x) => ({ id: x.id, label: x.label, detail: x.detail }))} />
          </div>
          <p className="hdr">Objetivo</p>
          <div className="group"><Segmented label="Objetivo" value={goal} onChange={setGoal} options={GOALS.map((g) => ({ id: g.id, label: g.label }))} /></div>
        </form>
        <div className="res" aria-live="polite">
          <div className="card hero">
            <BigRing arcs={[{ frac: r.tdee / max, color: "var(--or)" }, { frac: r.target / max, color: "var(--gr)" }]}>
              <b><Num value={r.target} /></b><span>kcal por día</span>
            </BigRing>
            <div className="kv">
              <div><span><i className="dot" style={{ background: "var(--gr)" }} />Tu meta</span><strong><Num value={r.target} suffix=" kcal" /></strong></div>
              <div><span><i className="dot" style={{ background: "var(--or)" }} />Mantenimiento</span><strong><Num value={r.tdee} suffix=" kcal" /></strong></div>
              <div><span><i className="dot" style={{ background: "var(--fill)" }} />Metabolismo basal</span><strong><Num value={r.bmr} suffix=" kcal" /></strong></div>
            </div>
          </div>
          <div className="minis">
            {[["Proteínas", r.protein, 4, "var(--bl)"], ["Carbohidratos", r.carbs, 4, "var(--c)"], ["Grasas", r.fat, 9, "var(--f)"]].map(([l, v, k, c]) => (
              <div className="mac" key={l as string}>
                <MiniRing frac={((v as number) * (k as number)) / kcal} color={c as string} />
                <div><strong><Num value={v as number} suffix=" g" /></strong><span>{l}</span></div>
              </div>
            ))}
          </div>
          {!valid && <p className="warn">Revisá los datos: edad de 18 a 100 años, altura de 120 a 230 cm y peso de 35 a 250 kg.</p>}
          {valid && r.belowFloor && <p className="warn">Tu meta queda por debajo de {fmt(r.floor)} kcal. Bajar tan rápido no se recomienda sin seguimiento profesional.</p>}
        </div>
      </div>
      <section className="sec" style={{ marginTop: 28 }}>
        <div className="card">
          <h2>Según tu actividad</h2>
          <table>
            <thead><tr><th>Actividad</th><th className="n">Mantener</th><th className="n">Bajar</th></tr></thead>
            <tbody>{ACTIVITY.map((x) => (
              <tr key={x.id} className={x.id === act ? "on" : ""}><td>{x.label}</td><td className="n">{fmt(r.bmr * x.factor)}</td><td className="n">{fmt(r.bmr * x.factor * 0.8)}</td></tr>
            ))}</tbody>
          </table>
        </div>
        <div className="card">
          <h2>Cómo se calcula</h2>
          <p>El metabolismo basal sale de la ecuación de Mifflin-St Jeor (1990), la más precisa en adultos según la Academia de Nutrición y Dietética de Estados Unidos. Para compararla con otras fórmulas, mirá la <a href="/nutricion/calculadora-tmb/">calculadora de TMB</a>.</p>
          <p className="formula">10 × peso + 6,25 × altura − 5 × edad + 5 (hombres) o − 161 (mujeres)</p>
          <p>Ese valor se multiplica por tu nivel de actividad. Para bajar se resta un 20% y para subir se suma un 10%. Proteínas: 1,8 g por kilo. Grasas: 25% de las calorías. Carbohidratos: el resto.</p>
          <p>¿Querés saber cuánto vas a tardar en llegar a tu peso? Probá la <a href="/nutricion/calculadora-deficit-calorico/">calculadora de déficit calórico</a>. Para ajustar proteína y grasa a tu gusto, usá la <a href="/nutricion/calculadora-de-macros/">calculadora de macros</a>. Y para saber cuánta agua tomar, la <a href="/nutricion/calculadora-de-agua/">calculadora de agua</a>. Para ver cuánto gastás al entrenar, usá la <a href="/nutricion/calorias-quemadas/">calculadora de calorías quemadas</a>.</p>
          <p className="note">Es una estimación para adultos sanos. No reemplaza la consulta con un profesional, sobre todo en el embarazo, con enfermedades o antes de los 18 años.</p>
        </div>
      </section>
    </>
  );
}
