"use client";
import { useState } from "react";
import { dots, wilks, type Sexo } from "@/lib/powerlifting";
import { BigRing, Num, NumberCell, Segmented, num } from "./ui";

const r0 = (x: number) => Math.round(x).toString();

export default function Powerlifting() {
  const [t, setT] = useState("500");
  const [b, setB] = useState("80");
  const [s, setS] = useState<Sexo>("h");
  const tt = num(t), bb = num(b);
  const valid = tt >= 20 && tt <= 1500 && bb >= 30 && bb <= 250;
  const tv = valid ? tt : 500, bv = valid ? bb : 80;
  const d = dots(tv, bv, s), w = wilks(tv, bv, s);
  const fuera = valid && (s === "h" ? bv < 40 || bv > 210 : bv < 40 || bv > 150);
  return (
    <>
      <div className="tool">
        <form onSubmit={(e) => e.preventDefault()}>
          <p className="hdr">Tu marca</p>
          <div className="group">
            <Segmented label="Sexo" value={s} onChange={setS} options={[{ id: "h", label: "Hombre" }, { id: "m", label: "Mujer" }]} />
            <NumberCell label="Total (sentadilla + banca + peso muerto)" value={t} onChange={setT} unit="kg" decimal />
            <NumberCell label="Peso corporal" value={b} onChange={setB} unit="kg" decimal />
          </div>
        </form>
        <div className="res" aria-live="polite">
          <div className="card hero">
            <BigRing arcs={[{ frac: Math.min(1, d / 600), color: "var(--bl)" }]}>
              <b><Num value={d} digits={1} /></b><span>puntos DOTS</span>
            </BigRing>
            <div className="kv">
              <div><span>Wilks</span><strong>{w.toFixed(1)}</strong></div>
              <div><span>Total por kilo de peso</span><strong>{(tv / bv).toFixed(2)}</strong></div>
            </div>
          </div>
          {!valid && <p className="warn">Revisá los datos: total de 20 a 1500 kg y peso de 30 a 250 kg.</p>}
          {fuera && <p className="warn">Tu peso está fuera del rango de la fórmula DOTS: se calcula con el límite más cercano.</p>}
          <p className="note">Sirve para comparar levantadores de distinto peso: a más puntos, más fuerte en relación a su peso.</p>
        </div>
      </div>
      <section className="sec" style={{ marginTop: 28 }}>
        <div className="card">
          <h2>Total necesario con tu peso</h2>
          <table>
            <thead><tr><th>Puntos DOTS</th><th className="n">Total</th></tr></thead>
            <tbody>
              {[250, 300, 350, 400, 450, 500].map((p) => <tr key={p}><td>{p}</td><td className="n">{r0((p * tv) / d)} kg</td></tr>)}
            </tbody>
          </table>
        </div>
        <div className="card">
          <h2>Cómo se calcula</h2>
          <p className="formula">puntaje = total × 500 ÷ (polinomio del peso corporal)</p>
          <p>DOTS usa un polinomio de cuarto grado con coeficientes distintos para hombres y mujeres, publicado por OpenPowerlifting en 2019 y adoptado por varias federaciones. El peso se acota entre 40 y 210 kg en hombres y entre 40 y 150 kg en mujeres. Wilks es la fórmula de Robert Wilks, de quinto grado, que la Federación Internacional de Powerlifting (IPF) usó hasta 2019.</p>
          <p>Para estimar tu máximo en cada levantamiento usá la <a href="/fuerza/calculadora-1rm/">calculadora de 1RM</a> o la <a href="/fuerza/tabla-rpe/">tabla RPE</a>. Para armar la barra, la <a href="/fuerza/calculadora-de-discos/">calculadora de discos</a>.</p>
          <p className="note">Compara bien entre pesos, pero no entre competencias con y sin equipo. La IPF hoy usa otra fórmula (IPF GL), que esta página no calcula.</p>
        </div>
      </section>
    </>
  );
}
