"use client";
import { useState } from "react";
import { fmt, type Sex } from "@/lib/formulas";
import { cinturaMaxIca, ica, icc, riesgoCintura, riesgoIca, riesgoIcc, type Riesgo } from "@/lib/cintura";
import { BigRing, MiniRing, Num, NumberCell, Segmented, num } from "./ui";

const TXT: Record<Riesgo, string> = { bajo: "Riesgo bajo", aumentado: "Riesgo aumentado", alto: "Riesgo alto" };
const COL: Record<Riesgo, string> = { bajo: "var(--gr)", aumentado: "var(--c)", alto: "var(--f)" };

export default function Cintura() {
  const [sex, setSex] = useState<Sex>("m");
  const [h, setH] = useState("175");
  const [c, setC] = useState("88");
  const [k, setK] = useState("100");
  const hh = num(h), cc = num(c), kk = num(k);
  const valid = hh >= 120 && hh <= 230 && cc >= 40 && cc <= 200 && kk >= 50 && kk <= 220;
  const H = valid ? hh : 175, C = valid ? cc : 88, K = valid ? kk : 100;
  const vIca = ica(C, H), vIcc = icc(C, K);
  const rIca = riesgoIca(vIca), rIcc = riesgoIcc(sex, vIcc), rCin = riesgoCintura(sex, C);
  const cortes = sex === "m" ? { icc: "0,90", a: 94, b: 102 } : { icc: "0,85", a: 80, b: 88 };
  return (
    <>
      <div className="tool">
        <form onSubmit={(e) => e.preventDefault()}>
          <p className="hdr">Sobre vos</p>
          <div className="group">
            <Segmented label="Sexo" value={sex} onChange={setSex} options={[{ id: "m", label: "Hombre" }, { id: "f", label: "Mujer" }]} />
            <NumberCell label="Altura" value={h} onChange={setH} unit="cm" />
          </div>
          <p className="hdr">Medidas</p>
          <div className="group">
            <NumberCell label="Cintura" value={c} onChange={setC} unit="cm" decimal />
            <NumberCell label="Cadera" value={k} onChange={setK} unit="cm" decimal />
          </div>
          <p className="note" style={{ margin: "10px 16px" }}>Medí la cintura a mitad de camino entre la última costilla y el hueso de la cadera, al final de una exhalación normal. La cadera, en la parte más ancha de los glúteos.</p>
        </form>
        <div className="res" aria-live="polite">
          <div className="card hero">
            <BigRing arcs={[{ frac: Math.min(vIca / 0.8, 1), color: COL[rIca] }]}>
              <b><Num value={vIca} digits={2} /></b><span>Cintura-altura</span>
            </BigRing>
            <div className="kv">
              <div><span>Cintura-altura</span><strong><MiniRing frac={1} color={COL[rIca]} /> {TXT[rIca]}</strong></div>
              <div><span>Cintura-cadera {fmt(vIcc, 2)}</span><strong><MiniRing frac={1} color={COL[rIcc]} /> {TXT[rIcc]}</strong></div>
              <div><span>Cintura {fmt(C, 0)} cm</span><strong><MiniRing frac={1} color={COL[rCin]} /> {TXT[rCin]}</strong></div>
            </div>
          </div>
          {!valid && <p className="warn">Revisá los datos: altura de 120 a 230 cm, cintura de 40 a 200 cm y cadera de 50 a 220 cm.</p>}
          {valid && <p className="note">Para quedar por debajo de 0,5 a tu altura, tu cintura tendría que medir menos de {fmt(cinturaMaxIca(H), 0)} cm.</p>}
        </div>
      </div>
      <section className="sec" style={{ marginTop: 28 }}>
        <div className="card">
          <h2>Los cortes de cada indicador</h2>
          <table>
            <thead><tr><th>Indicador</th><th className="n">Aumentado</th><th className="n">Alto</th></tr></thead>
            <tbody>
              <tr className={rIca !== "bajo" ? "on" : ""}><td>Cintura-altura</td><td className="n">0,50</td><td className="n">0,60</td></tr>
              <tr className={rIcc !== "bajo" ? "on" : ""}><td>Cintura-cadera ({sex === "m" ? "hombres" : "mujeres"})</td><td className="n">—</td><td className="n">{cortes.icc}</td></tr>
              <tr className={rCin !== "bajo" ? "on" : ""}><td>Cintura ({sex === "m" ? "hombres" : "mujeres"})</td><td className="n">{cortes.a} cm</td><td className="n">{cortes.b} cm</td></tr>
            </tbody>
          </table>
          <p className="note">La OMS da un solo corte para el índice cintura-cadera; por encima de él el riesgo ya se considera sustancialmente aumentado.</p>
        </div>
        <div className="card">
          <h2>Cómo se calcula</h2>
          <p>Estos índices miden dónde se acumula la grasa. La grasa en el abdomen se asocia más con diabetes tipo 2 y enfermedad cardiovascular que la de otras zonas, y el IMC no la distingue.</p>
          <p className="formula">Cintura-altura = cintura ÷ altura · Cintura-cadera = cintura ÷ cadera</p>
          <p>La regla práctica es que la cintura mida menos de la mitad de tu altura. Para ver tu peso en relación con tu altura usá la <a href="/nutricion/calculadora-de-imc/">calculadora de IMC</a>, y para estimar tu porcentaje de grasa con cinta métrica, la <a href="/nutricion/calculadora-grasa-corporal/">calculadora de grasa corporal</a>.</p>
          <p className="note">Fuentes: Organización Mundial de la Salud, <i>Waist circumference and waist–hip ratio: report of a WHO expert consultation</i>, 2008 (cortes de cintura y cintura-cadera); NICE, guía de sobrepeso y obesidad, 2022 (cortes de cintura-altura); Ashwell y Hsieh, International Journal of Food Sciences and Nutrition, 2005. Son indicadores de riesgo, no un diagnóstico. Los cortes de cintura son para adultos de origen europeo; en personas de origen asiático se usan valores más bajos. No sirven durante el embarazo ni en menores de 18 años.</p>
        </div>
      </section>
    </>
  );
}
