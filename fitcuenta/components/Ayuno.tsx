"use client";
import { useState } from "react";
import { AYUNO, aMin, desdePrimera, desdeUltima, finAyuno, fmtHora, ventana, type Protocolo } from "@/lib/ayuno";
import { BigRing, NumberCell, Picker, Segmented, num } from "./ui";

type Modo = "primera" | "ultima";
const PROTOS: { id: Protocolo; label: string; detail: string }[] = [
  { id: "12/12", label: "12/12", detail: "Para empezar" },
  { id: "14/10", label: "14/10", detail: "Intermedio" },
  { id: "16/8", label: "16/8", detail: "El más estudiado" },
  { id: "18/6", label: "18/6", detail: "Exigente" },
  { id: "20/4", label: "20/4", detail: "Muy exigente" },
];

export default function Ayuno() {
  const [modo, setModo] = useState<Modo>("primera");
  const [p, setP] = useState<Protocolo>("16/8");
  const [h, setH] = useState("12");
  const [m, setM] = useState("0");
  const hh = num(h), mm = num(m);
  const valid = Number.isInteger(hh) && Number.isInteger(mm) && hh >= 0 && hh <= 23 && mm >= 0 && mm <= 59;
  const base = valid ? aMin(hh, mm) : aMin(12, 0);
  const calc = (x: Protocolo) => (modo === "primera" ? desdePrimera(base, x) : desdeUltima(base, x));
  const [ini, fin] = calc(p);
  return (
    <>
      <div className="tool">
        <form onSubmit={(e) => e.preventDefault()}>
          <Segmented label="Qué hora sabés" options={[{ id: "primera", label: "Primera comida" }, { id: "ultima", label: "Última comida" }]} value={modo} onChange={setModo} />
          <p className="hdr">{modo === "primera" ? "Hora de tu primera comida" : "Hora de tu última comida"}</p>
          <div className="group">
            <NumberCell label="Hora" value={h} onChange={setH} unit="h" />
            <NumberCell label="Minutos" value={m} onChange={setM} unit="min" />
          </div>
          <p className="hdr">Protocolo (horas de ayuno / horas para comer)</p>
          <div className="group"><Picker label="Protocolo" options={PROTOS} value={p} onChange={setP} /></div>
        </form>
        <div className="res" aria-live="polite">
          <div className="card hero">
            <BigRing arcs={[{ frac: ventana(p) / 24, color: "var(--gr)" }]}>
              <b>{ventana(p)} h</b><span>para comer</span>
            </BigRing>
            <div className="kv">
              <div><span>Primera comida</span><strong>{fmtHora(ini)}</strong></div>
              <div><span>Última comida</span><strong>{fmtHora(fin)}</strong></div>
              <div><span>Ayuno hasta</span><strong>{fmtHora(finAyuno(fin, p))}</strong></div>
            </div>
          </div>
          {!valid && <p className="warn">Revisá los datos: hora de 0 a 23 y minutos de 0 a 59.</p>}
        </div>
      </div>
      <section className="sec" style={{ marginTop: 28 }}>
        <div className="card">
          <h2>Tus horarios con cada protocolo</h2>
          <table>
            <thead><tr><th>Protocolo</th><th className="n">Ayuno</th><th>Ventana para comer</th></tr></thead>
            <tbody>{PROTOS.map((x) => { const [a, b] = calc(x.id); return <tr key={x.id} className={x.id === p ? "on" : ""}><td>{x.label}</td><td className="n">{AYUNO[x.id]} h</td><td>{fmtHora(a)} a {fmtHora(b)}</td></tr>; })}</tbody>
          </table>
          <p className="note">El ayuno ordena cuándo comés, no cuánto. Para bajar de peso lo que manda es el total del día: revisá tus <a href="/nutricion/calculadora-de-calorias/">calorías diarias</a>, tu <a href="/nutricion/calculadora-deficit-calorico/">déficit calórico</a> y tus <a href="/nutricion/calculadora-de-proteinas/">proteínas</a>.</p>
        </div>
        <div className="card">
          <h2>Cómo se calcula</h2>
          <p>Cada protocolo reparte las 24 horas del día entre horas de ayuno y una ventana para comer. En el 16/8 ayunás 16 horas y comés dentro de 8.</p>
          <p className="formula">Fin de la ventana = primera comida + (24 − horas de ayuno)</p>
          <p>Si partís de la última comida se resta en lugar de sumar. Durante el ayuno se suelen permitir agua, café y té sin azúcar.</p>
          <p className="note">Fuentes: de Cabo y Mattson, «Effects of intermittent fasting on health, aging, and disease», New England Journal of Medicine, 2019. Patterson y Sears, «Metabolic effects of intermittent fasting», Annual Review of Nutrition, 2017. En ensayos que igualan las calorías, comer en una ventana horaria no hizo bajar más peso que una dieta común (Lowe y col., JAMA Internal Medicine, 2020; Liu y col., New England Journal of Medicine, 2022). No se recomienda sin control médico en el embarazo o la lactancia, en menores de 18 años, con diabetes tratada con insulina u otros medicamentos, ni si tuviste trastornos de la conducta alimentaria.</p>
        </div>
      </section>
    </>
  );
}
