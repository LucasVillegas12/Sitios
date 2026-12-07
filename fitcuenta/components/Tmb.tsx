"use client";
import { useState } from "react";
import { ACTIVITY, fmt, type Sex } from "@/lib/formulas";
import { harrisBenedict, katchMcArdle, mifflin } from "@/lib/tmb";
import { BigRing, Num, NumberCell, Segmented, num } from "./ui";

export default function Tmb() {
  const [sex, setSex] = useState<Sex>("m");
  const [age, setAge] = useState("30");
  const [h, setH] = useState("175");
  const [w, setW] = useState("78");
  const [conGrasa, setConGrasa] = useState<"no" | "si">("no");
  const [grasa, setGrasa] = useState("20");
  const a = num(age), hh = num(h), ww = num(w), g = num(grasa);
  const grasaOk = conGrasa === "no" || (g >= 3 && g <= 60);
  const valid = a >= 18 && a <= 100 && hh >= 120 && hh <= 230 && ww >= 35 && ww <= 250 && grasaOk;
  const W = valid ? ww : 78, H = valid ? hh : 175, A = valid ? a : 30;
  const mi = mifflin(sex, W, H, A), hb = harrisBenedict(sex, W, H, A);
  const km = conGrasa === "si" ? katchMcArdle(W, grasaOk ? g : 20) : null;
  const max = Math.max(mi, hb, km ?? 0) * 1.1;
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
          <p className="hdr">Grasa corporal (opcional)</p>
          <div className="group">
            <Segmented label="Porcentaje de grasa" value={conGrasa} onChange={setConGrasa} options={[{ id: "no", label: "No lo sé" }, { id: "si", label: "Lo sé" }]} />
            {conGrasa === "si" && <NumberCell label="Grasa corporal" value={grasa} onChange={setGrasa} unit="%" decimal />}
          </div>
          <p className="note" style={{ margin: "10px 16px" }}>Si no lo sabés, podés estimarlo con una cinta métrica en la <a href="/nutricion/calculadora-grasa-corporal/">calculadora de grasa corporal</a>.</p>
        </form>
        <div className="res" aria-live="polite">
          <div className="card hero">
            <BigRing arcs={[{ frac: mi / max, color: "var(--or)" }]}>
              <b><Num value={mi} /></b><span>kcal por día en reposo</span>
            </BigRing>
            <div className="kv">
              <div><span><i className="dot" style={{ background: "var(--or)" }} />Mifflin-St Jeor</span><strong><Num value={mi} suffix=" kcal" /></strong></div>
              <div><span>Harris-Benedict</span><strong><Num value={hb} suffix=" kcal" /></strong></div>
              {km != null && <div><span>Katch-McArdle</span><strong><Num value={km} suffix=" kcal" /></strong></div>}
            </div>
          </div>
          {!valid && <p className="warn">Revisá los datos: edad de 18 a 100 años, altura de 120 a 230 cm, peso de 35 a 250 kg y grasa de 3 a 60 %.</p>}
        </div>
      </div>
      <section className="sec" style={{ marginTop: 28 }}>
        <div className="card">
          <h2>Tu gasto diario según la actividad</h2>
          <table>
            <thead><tr><th>Actividad</th><th className="n">Factor</th><th className="n">kcal por día</th></tr></thead>
            <tbody>{ACTIVITY.map((x) => (
              <tr key={x.id}><td>{x.label}<br /><small className="note">{x.detail}</small></td><td className="n">{fmt(x.factor, 3).replace(/0+$/, "").replace(/,$/, "")}</td><td className="n">{fmt(mi * x.factor)}</td></tr>
            ))}</tbody>
          </table>
          <p className="note">Calculado con Mifflin-St Jeor. Para armar tu meta para bajar o subir de peso, usá la <a href="/nutricion/calculadora-de-calorias/">calculadora de calorías</a>.</p>
        </div>
        <div className="card">
          <h2>Cómo se calcula</h2>
          <p>La tasa metabólica basal (TMB) es lo que gasta tu cuerpo en reposo total para mantenerse vivo: respirar, bombear sangre, regular la temperatura. Suele ser la mayor parte del gasto del día.</p>
          <p className="formula">Mifflin-St Jeor: 10 × peso + 6,25 × altura − 5 × edad + 5 (hombres) o − 161 (mujeres)</p>
          <p className="formula">Harris-Benedict revisada: 88,362 + 13,397 × peso + 4,799 × altura − 5,677 × edad (hombres); 447,593 + 9,247 × peso + 3,098 × altura − 4,330 × edad (mujeres)</p>
          <p className="formula">Katch-McArdle: 370 + 21,6 × masa magra (kg)</p>
          <p>Mostramos Mifflin-St Jeor como principal porque fue la más precisa en adultos en la revisión de Frankenfield y colaboradores (2005). Katch-McArdle usa tu masa magra, así que conviene si tenés mucho músculo y conocés tu porcentaje de grasa.</p>
          <p className="note">Fuentes: Mifflin y col., American Journal of Clinical Nutrition, 1990; Roza y Shizgal, American Journal of Clinical Nutrition, 1984; Frankenfield y col., Journal of the American Dietetic Association, 2005. Son estimaciones para adultos: en una persona concreta pueden errar un 10 % o más. No sirven en el embarazo, con enfermedades ni antes de los 18 años.</p>
        </div>
      </section>
    </>
  );
}
