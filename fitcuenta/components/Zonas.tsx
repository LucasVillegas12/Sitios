"use client";
import { useState } from "react";
import { fmt } from "@/lib/formulas";
import { fcMaxFox, fcMaxTanaka, zonas } from "@/lib/cardio";
import { BigRing, Num, NumberCell, Segmented, num } from "./ui";

const COLOR = ["var(--soft)", "var(--bl)", "var(--gr)", "var(--c)", "var(--f)"];

export default function Zonas() {
  const [edad, setEdad] = useState("30");
  const [rep, setRep] = useState("60");
  const [usarRep, setUsarRep] = useState<"si" | "no">("si");
  const [maxModo, setMaxModo] = useState<"est" | "med">("est");
  const [max, setMax] = useState("187");
  const e = Math.round(num(edad)), r = num(rep), m = num(max);
  const edadOk = e >= 15 && e <= 90;
  const repOk = usarRep === "no" || (r >= 30 && r <= 110);
  const maxOk = maxModo === "est" || (m >= 120 && m <= 220);
  const fcMax = maxModo === "med" && maxOk ? m : fcMaxTanaka(edadOk ? e : 30);
  const fcRep = usarRep === "si" && repOk && r < fcMax ? r : null;
  const z = zonas(fcMax, fcRep);
  const valid = edadOk && repOk && maxOk;
  const lpm = (x: number) => fmt(Math.round(x));
  return (
    <>
      <div className="tool">
        <form onSubmit={(ev) => ev.preventDefault()}>
          <p className="hdr">Tus datos</p>
          <div className="group">
            <NumberCell label="Edad" value={edad} onChange={setEdad} unit="años" />
            <Segmented label="FC máxima" value={maxModo} onChange={setMaxModo} options={[{ id: "est", label: "Estimarla" }, { id: "med", label: "La medí" }]} />
            {maxModo === "med" && <NumberCell label="FC máxima medida" value={max} onChange={setMax} unit="lpm" />}
          </div>
          <p className="hdr">Frecuencia de reposo</p>
          <div className="group">
            <Segmented label="Usar FC de reposo" value={usarRep} onChange={setUsarRep} options={[{ id: "si", label: "Karvonen" }, { id: "no", label: "Solo % de la máxima" }]} />
            {usarRep === "si" && <NumberCell label="FC en reposo" value={rep} onChange={setRep} unit="lpm" />}
          </div>
          <p className="note" style={{ margin: "10px 16px" }}>La FC de reposo se mide al despertar, todavía acostado, contando los latidos de un minuto. Promediá tres mañanas; para saber a qué hora acostarte, usá la <a href="/salud/calculadora-de-sueno/">calculadora de sueño</a>.</p>
        </form>
        <div className="res" aria-live="polite">
          <div className="card hero">
            <BigRing arcs={[{ frac: fcMax / 220, color: "var(--f)" }]}>
              <b><Num value={Math.round(fcMax)} /></b><span>lpm de FC máxima</span>
            </BigRing>
            <div className="kv">
              <div><span>{maxModo === "med" ? "Estimada (Tanaka)" : "Tanaka: 208 − 0,7 × edad"}</span><strong><Num value={Math.round(fcMaxTanaka(edadOk ? e : 30))} suffix=" lpm" /></strong></div>
              <div><span>220 − edad</span><strong><Num value={fcMaxFox(edadOk ? e : 30)} suffix=" lpm" /></strong></div>
              {fcRep != null && <div><span>Reserva cardíaca</span><strong><Num value={Math.round(fcMax - fcRep)} suffix=" lpm" /></strong></div>}
            </div>
          </div>
          {!valid && <p className="warn">Revisá los datos: edad de 15 a 90 años, FC de reposo de 30 a 110 y FC máxima de 120 a 220.</p>}
        </div>
      </div>
      <section className="sec" style={{ marginTop: 28 }}>
        <div className="card">
          <h2>Tus zonas de entrenamiento</h2>
          <table>
            <thead><tr><th>Zona</th><th>Para qué</th><th className="n">Latidos por minuto</th></tr></thead>
            <tbody>{z.map((x, i) => (
              <tr key={x.n}><td><i className="dot" style={{ background: COLOR[i] }} />{x.n} · {x.nombre}<br /><small className="note">{fmt(x.de * 100)}–{fmt(x.a * 100)} %</small></td><td>{x.uso}</td><td className="n">{lpm(x.min)}–{lpm(x.max)}</td></tr>
            ))}</tbody>
          </table>
          <p className="note">{fcRep != null ? "Porcentajes de la reserva cardíaca (método de Karvonen)." : "Porcentajes de la frecuencia cardíaca máxima."} La prueba del habla sirve para confirmar: si en zona 2 no podés hablar cómodo, bajá el ritmo.</p>
        </div>
        <div className="card">
          <h2>Cómo se calcula</h2>
          <p>La FC máxima se estima con la fórmula de Tanaka, que en su estudio se ajustó mejor que la clásica 220 − edad, la cual subestima la máxima en personas mayores. Si la mediste en una prueba de esfuerzo o con un pulsómetro en un esfuerzo máximo, usá ese valor.</p>
          <p className="formula">FC máx = 208 − 0,7 × edad</p>
          <p>Con la FC de reposo usamos el método de Karvonen, que reparte las zonas sobre la reserva cardíaca (máxima menos reposo) y se ajusta mejor a tu estado físico.</p>
          <p className="formula">FC objetivo = reposo + (máx − reposo) × intensidad</p>
          <p>Como referencia, el Colegio Americano de Medicina del Deporte (ACSM) considera moderado trabajar entre el 40 y el 59 % de la reserva y vigoroso entre el 60 y el 89 %. Para sumar el gasto de cada sesión, mirá las <a href="/nutricion/calorias-quemadas/">calorías quemadas</a>; si corrés, sacá tus parciales con la <a href="/cardio/calculadora-ritmo-carrera/">calculadora de ritmo</a> y medí tu VO2 máx. con el <a href="/cardio/test-de-cooper/">test de Cooper</a>.</p>
          <p className="note">Fuentes: Tanaka, Monahan y Seals, Journal of the American College of Cardiology, 2001; Karvonen, Kentala y Mustala, 1957; Garber y colaboradores, posición del ACSM, Medicine &amp; Science in Sports &amp; Exercise, 2011. Las fórmulas por edad pueden errar en 10 latidos o más. Betabloqueantes y otros medicamentos bajan la frecuencia cardíaca: en ese caso las zonas por porcentaje no sirven. Si tenés una enfermedad cardíaca, pedí indicación a tu médico.</p>
        </div>
      </section>
    </>
  );
}
