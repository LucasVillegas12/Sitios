"use client";
import { useState } from "react";
import { ACTIVITY, calories, fmt, type Sex } from "@/lib/formulas";
import { KCAL_PER_KG } from "@/lib/deficit";
import { RITMO, RITMO_MAX_RECOMENDADO, type Nivel, gananciaSemanal, planSuperavit, ritmoExcesivo, semanasAMeta, superavitDiario } from "@/lib/superavit";
import { BigRing, Num, NumberCell, Picker, Segmented, num } from "./ui";

type Act = (typeof ACTIVITY)[number]["id"];
type Modo = "nivel" | "libre";

export default function Superavit() {
  const [sex, setSex] = useState<Sex>("m");
  const [age, setAge] = useState("25");
  const [h, setH] = useState("175");
  const [w, setW] = useState("70");
  const [goal, setGoal] = useState("75");
  const [act, setAct] = useState<Act>("mod");
  const [modo, setModo] = useState<Modo>("nivel");
  const [nivel, setNivel] = useState<Nivel>("principiante");
  const [libre, setLibre] = useState("0,4");
  const a = num(age), hh = num(h), ww = num(w), gg = num(goal), rl = num(libre);
  const metaOk = goal.trim() === "" || (gg > ww && gg <= ww + 30);
  const valid = a >= 18 && a <= 100 && hh >= 120 && hh <= 230 && ww >= 35 && ww <= 250 && metaOk && (modo === "nivel" || (rl >= 0.1 && rl <= 1));
  const ritmo = modo === "nivel" ? RITMO[nivel] : valid ? rl : 0.4;
  const factor = ACTIVITY.find((x) => x.id === act)!.factor;
  const tdee = calories(sex, valid ? ww : 70, valid ? hh : 175, valid ? a : 25, factor, 0).tdee;
  const p = planSuperavit(valid ? ww : 70, ritmo, tdee);
  const sem = valid && goal.trim() !== "" ? semanasAMeta(ww, gg, p.kgSemana) : null;
  const end = sem ? new Date(Date.now() + sem * 7 * 86400000).toLocaleDateString("es", { day: "numeric", month: "long", year: "numeric" }) : "";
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
            <NumberCell label="Peso meta (opcional)" value={goal} onChange={setGoal} unit="kg" decimal />
          </div>
          <p className="hdr">Ritmo</p>
          <div className="group">
            <Segmented label="Elegir por" value={modo} onChange={setModo} options={[{ id: "nivel", label: "Experiencia" }, { id: "libre", label: "% libre" }]} />
            {modo === "nivel"
              ? <Segmented label="Experiencia entrenando" value={nivel} onChange={setNivel} options={[{ id: "principiante", label: "Principiante" }, { id: "intermedio", label: "Intermedio" }, { id: "avanzado", label: "Avanzado" }]} />
              : <NumberCell label="Ritmo" value={libre} onChange={setLibre} unit="% peso/sem" decimal />}
          </div>
        </form>
        <div className="res" aria-live="polite">
          <div className="card hero">
            <BigRing arcs={[{ frac: Math.min(1, p.objetivo / (tdee * 1.25)), color: "var(--gr)" }, { frac: Math.min(1, p.pctTdee / 25), color: "var(--or)" }]}>
              <b><Num value={p.objetivo} /></b><span>kcal por día</span>
            </BigRing>
            <div className="kv">
              <div><span><i className="dot" style={{ background: "var(--gr)" }} />Comer por día</span><strong><Num value={p.objetivo} suffix=" kcal" /></strong></div>
              <div><span><i className="dot" style={{ background: "var(--or)" }} />Superávit diario</span><strong><Num value={p.superavit} suffix=" kcal" /></strong></div>
              <div><span>Mantenimiento</span><strong><Num value={tdee} suffix=" kcal" /></strong></div>
              <div><span>Ganancia</span><strong><Num value={p.kgSemana} digits={2} suffix=" kg/sem" /></strong></div>
            </div>
            <p className="note">El superávit es un {fmt(p.pctTdee, 1)} % de tu mantenimiento.{sem ? ` Llegarías a ${fmt(gg, 1)} kg en unas ${fmt(sem, 1)} semanas, cerca del ${end}.` : ""}</p>
          </div>
          {!valid && <p className="warn">Revisá los datos: edad de 18 a 100 años, altura de 120 a 230 cm, peso de 35 a 250 kg, peso meta mayor al actual y hasta 30 kg más, y ritmo de 0,1 a 1 % por semana.</p>}
          {valid && ritmoExcesivo(ritmo) && <p className="warn">Ese ritmo supera el {fmt(RITMO_MAX_RECOMENDADO, 1)} % de tu peso por semana: lo más probable es que ganes más grasa que músculo.</p>}
        </div>
      </div>
      <section className="sec" style={{ marginTop: 28 }}>
        <div className="card">
          <h2>Según la experiencia</h2>
          <table>
            <thead><tr><th>Nivel</th><th className="n">% por semana</th><th className="n">Kg por semana</th><th className="n">Superávit</th></tr></thead>
            <tbody>{(["principiante", "intermedio", "avanzado"] as Nivel[]).map((n) => {
              const kg = gananciaSemanal(valid ? ww : 70, RITMO[n]);
              return <tr key={n} className={modo === "nivel" && n === nivel ? "on" : ""}><td>{n[0].toUpperCase() + n.slice(1)}</td><td className="n">{fmt(RITMO[n], 3)}</td><td className="n">{fmt(kg, 2)}</td><td className="n">{fmt(superavitDiario(kg))} kcal</td></tr>;
            })}</tbody>
          </table>
        </div>
        <div className="card">
          <h2>Cómo se calcula</h2>
          <p>Para ganar músculo con poca grasa se recomienda subir entre 0,25 y 0,5 % del peso por semana con un superávit leve (Iraki y colaboradores, Sports, 2019). Quien recién empieza puede ir al extremo alto; quien ya entrena hace años, al bajo.</p>
          <p className="formula">superávit diario = peso × ritmo % × {fmt(KCAL_PER_KG)} ÷ 7</p>
          <p>Tu mantenimiento sale de la ecuación de Mifflin-St Jeor por tu nivel de actividad, igual que en la <a href="/nutricion/calculadora-de-calorias/">calculadora de calorías</a>. Para repartir las calorías usá la <a href="/nutricion/calculadora-de-macros/">calculadora de macros</a>, y para la proteína (1,6 a 2,2 g por kg) la <a href="/nutricion/calculadora-de-proteinas/">calculadora de proteínas</a>. Si lo que buscás es bajar, mirá la <a href="/nutricion/calculadora-deficit-calorico/">calculadora de déficit calórico</a>. Si sumás creatina, calculá tu <a href="/nutricion/dosis-de-creatina/">dosis de creatina por peso</a>.</p>
          <p className="note">Es una estimación: las {fmt(KCAL_PER_KG)} kcal por kilo vienen de estudios de pérdida de peso, y el costo de ganar depende de cuánto es músculo y cuánto grasa. Pesate cada semana y ajustá cada 2 o 3 semanas. No reemplaza la consulta con un profesional.</p>
        </div>
      </section>
    </>
  );
}
