"use client";
import { useState } from "react";
import { BASE, EXTRA, water, type Sex, type Situation } from "@/lib/agua";
import { BigRing, Num, NumberCell, Picker, Segmented, num } from "./ui";

const l = (x: number) => x.toFixed(1).replace(".", ",");

export default function Agua() {
  const [sex, setSex] = useState<Sex>("m");
  const [sit, setSit] = useState<Situation>("none");
  const [min, setMin] = useState("30");
  const m = num(min);
  const valid = m >= 0 && m <= 300;
  const r = water(sex, sit, valid ? m : 0);
  return (
    <>
      <div className="tool">
        <form onSubmit={(e) => e.preventDefault()}>
          <p className="hdr">Sobre vos</p>
          <div className="group">
            <Segmented label="Sexo" value={sex} onChange={setSex} options={[{ id: "m", label: "Hombre" }, { id: "f", label: "Mujer" }]} />
            {sex === "f" && <Picker label="Situación" value={sit} onChange={setSit} options={[{ id: "none", label: "Ninguna" }, { id: "preg", label: "Embarazo", detail: "+0,3 L" }, { id: "lact", label: "Lactancia", detail: "+0,7 L" }]} />}
            <NumberCell label="Ejercicio por día" value={min} onChange={setMin} unit="min" />
          </div>
        </form>
        <div className="res" aria-live="polite">
          <div className="card hero">
            <BigRing arcs={[{ frac: r.drinks / r.total, color: "var(--bl)" }]}>
              <b><Num value={r.drinks} digits={1} /> L</b><span>para tomar por día</span>
            </BigRing>
            <div className="kv">
              <div><span>Vasos de 250 ml</span><strong>{Math.round(r.glasses)}</strong></div>
              <div><span>Agua total (con la comida)</span><strong>{l(r.total)} L</strong></div>
              <div><span>Lo que aporta la comida</span><strong>{l(r.food)} L</strong></div>
              {r.exercise > 0 && <div><span>Extra por el ejercicio</span><strong>{l(r.exercise)} L</strong></div>}
            </div>
          </div>
          {!valid && <p className="warn">Revisá los minutos de ejercicio: de 0 a 300.</p>}
        </div>
      </div>
      <section className="sec" style={{ marginTop: 28 }}>
        <div className="card">
          <h2>Valores de referencia sin ejercicio</h2>
          <table>
            <thead><tr><th>Persona</th><th className="n">Total</th><th className="n">En bebidas</th></tr></thead>
            <tbody>
              {[["Hombre adulto", BASE.m], ["Mujer adulta", BASE.f], ["Embarazo", BASE.f + EXTRA.preg], ["Lactancia", BASE.f + EXTRA.lact]].map(([t, v]) => (
                <tr key={t as string}><td>{t}</td><td className="n">{l(v as number)} L</td><td className="n">{l((v as number) * 0.8)} L</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="card">
          <h2>Cómo se calcula</h2>
          <p className="formula">bebidas = 80 % del valor de referencia + 0,5 L por hora de ejercicio</p>
          <p>Los valores de referencia son la ingesta adecuada de agua total de la Autoridad Europea de Seguridad Alimentaria (EFSA, 2010): 2,5 L para hombres y 2,0 L para mujeres, con 0,3 L más en el embarazo y 0,7 L más en la lactancia. Cerca del 20 % de esa agua llega con la comida, así que el resto es lo que conviene tomar. Al hacer ejercicio se pierden entre 0,4 y 1,8 L de sudor por hora según el Colegio Americano de Medicina del Deporte (ACSM, 2007); acá sumamos 0,5 L por hora como estimación prudente.</p>
          <p>Para saber cuánto sudás vos, pesate antes y después de entrenar: cada kilo perdido es cerca de un litro de agua. Si entrenás para bajar de peso, mirá también la <a href="/nutricion/calculadora-de-calorias/">calculadora de calorías</a> y la <a href="/nutricion/calculadora-de-proteinas/">calculadora de proteínas</a>. Para ver cuánto gastás al entrenar, usá la <a href="/nutricion/calorias-quemadas/">calculadora de calorías quemadas</a>.</p>
          <p className="note">Son valores para adultos sanos en clima templado. El calor, la altura, la fiebre o la diarrea aumentan la necesidad. Si tenés una enfermedad renal o cardíaca, seguí lo que indique tu médico. No sirve para menores de 18 años. Una buena señal práctica es que la orina sea de color amarillo claro. Para descansar bien, mirá la <a href="/salud/calculadora-de-sueno/">calculadora de sueño</a>.</p>
        </div>
      </section>
    </>
  );
}
