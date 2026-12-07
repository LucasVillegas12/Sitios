"use client";
import { useState } from "react";
import { fmt } from "@/lib/formulas";
import { mets, metrosParaVo2, ritmoCooper, vo2Cooper } from "@/lib/cooper";
import { fmtTiempo } from "@/lib/ritmo";
import { BigRing, Num, NumberCell, num } from "./ui";

const METAS = [30, 35, 40, 45, 50, 55, 60];

export default function Cooper() {
  const [m, setM] = useState("2400");
  const mm = num(m);
  const valid = mm >= 800 && mm <= 5000;
  const M = valid ? mm : 2400;
  const vo2 = vo2Cooper(M);
  return (
    <>
      <div className="tool">
        <form onSubmit={(e) => e.preventDefault()}>
          <p className="hdr">Tu resultado</p>
          <div className="group">
            <NumberCell label="Distancia en 12 minutos" value={m} onChange={setM} unit="metros" />
          </div>
          <p className="note" style={{ margin: "10px 16px" }}>Corré o caminá lo más lejos que puedas durante 12 minutos, en pista o terreno plano, después de entrar en calor.</p>
        </form>
        <div className="res" aria-live="polite">
          <div className="card hero">
            <BigRing arcs={[{ frac: vo2 / 70, color: "var(--gr)" }]}>
              <b><Num value={vo2} digits={1} /></b><span>ml/kg/min de VO2 máx.</span>
            </BigRing>
            <div className="kv">
              <div><span>Ritmo medio</span><strong>{fmtTiempo(ritmoCooper(M))} /km</strong></div>
              <div><span>Velocidad</span><strong><Num value={M / 200} digits={1} suffix=" km/h" /></strong></div>
              <div><span>Capacidad máxima</span><strong><Num value={mets(vo2)} digits={1} suffix=" METs" /></strong></div>
            </div>
          </div>
          {!valid && <p className="warn">Revisá los datos: una distancia entre 800 y 5000 metros.</p>}
        </div>
      </div>
      <section className="sec" style={{ marginTop: 28 }}>
        <div className="card">
          <h2>Cuánto correr para cada VO2 máx.</h2>
          <table>
            <thead><tr><th className="n">VO2 máx.</th><th className="n">Metros en 12 min</th><th className="n">Ritmo</th></tr></thead>
            <tbody>{METAS.map((v) => {
              const d = metrosParaVo2(v);
              return <tr key={v} className={valid && vo2 >= v && vo2 < v + 5 ? "on" : ""}><td className="n">{v}</td><td className="n">{fmt(Math.round(d))}</td><td className="n">{fmtTiempo(ritmoCooper(d))} /km</td></tr>;
            })}</tbody>
          </table>
          <p className="note">Sirve para ponerte una meta para la próxima vez. Para planificar el ritmo de tus carreras, usá la <a href="/cardio/calculadora-ritmo-carrera/">calculadora de ritmo</a>.</p>
        </div>
        <div className="card">
          <h2>Cómo se calcula</h2>
          <p>El VO2 máx. es la cantidad máxima de oxígeno que tu cuerpo puede usar por minuto y por kilo de peso. Es una de las mejores medidas de la capacidad aeróbica. Kenneth Cooper encontró en 1968 que la distancia recorrida en 12 minutos se relaciona muy de cerca con el VO2 medido en laboratorio.</p>
          <p className="formula">VO2 máx. = (metros − 504,9) ÷ 44,73</p>
          <p>Para hacerlo bien: entrá en calor 10 minutos, buscá un ritmo que puedas sostener y apretá en los últimos minutos. Un reloj con GPS o una pista de 400 m ayudan a medir la distancia. Con tus <a href="/cardio/zonas-frecuencia-cardiaca/">zonas de frecuencia cardíaca</a> podés entrenar para mejorarlo.</p>
          <p className="note">Fuente: Cooper, «A means of assessing maximal oxygen intake», JAMA, 1968. La fórmula se validó en hombres jóvenes y activos; en personas sedentarias o mayores es menos precisa. Si tenés una enfermedad cardíaca o hace mucho que no hacés ejercicio, consultá a tu médico antes de hacer un esfuerzo máximo.</p>
        </div>
      </section>
    </>
  );
}
