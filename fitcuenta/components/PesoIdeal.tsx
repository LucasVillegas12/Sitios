"use client";
import { useState } from "react";
import { fmt } from "@/lib/formulas";
import { idealWeight, type Sex } from "@/lib/pesoIdeal";
import { BigRing, Num, NumberCell, Segmented, num } from "./ui";

export default function PesoIdeal() {
  const [h, setH] = useState("170");
  const [sex, setSex] = useState<Sex>("m");
  const hh = num(h);
  const valid = hh >= 152 && hh <= 220;
  const H = valid ? hh : 170;
  const r = idealWeight(H, sex);
  return (
    <>
      <div className="tool">
        <form onSubmit={(e) => e.preventDefault()}>
          <p className="hdr">Sobre vos</p>
          <div className="group">
            <Segmented label="Sexo" value={sex} onChange={setSex} options={[{ id: "m", label: "Hombre" }, { id: "f", label: "Mujer" }]} />
            <NumberCell label="Altura" value={h} onChange={setH} unit="cm" decimal />
          </div>
        </form>
        <div className="res" aria-live="polite">
          <div className="card hero">
            <BigRing arcs={[{ frac: (r.avg - r.bmiMin) / (r.bmiMax - r.bmiMin), color: "var(--bl)" }]}>
              <b><Num value={r.avg} /> kg</b><span>peso ideal promedio</span>
            </BigRing>
            <div className="kv">
              <div><span>Según las fórmulas</span><strong>{fmt(r.min)} a {fmt(r.max)} kg</strong></div>
              <div><span>Rango saludable por IMC</span><strong>{fmt(r.bmiMin)} a {fmt(r.bmiMax)} kg</strong></div>
            </div>
          </div>
          {!valid && <p className="warn">Revisá la altura: de 152 a 220 cm.</p>}
        </div>
      </div>
      <section className="sec" style={{ marginTop: 28 }}>
        <div className="card">
          <h2>Resultado por fórmula ({fmt(H)} cm)</h2>
          <table>
            <thead><tr><th>Fórmula</th><th className="n">kg</th></tr></thead>
            <tbody>{r.byFormula.map((x) => <tr key={x.id}><td>{x.label}</td><td className="n">{x.kg.toFixed(1).replace(".", ",")}</td></tr>)}</tbody>
          </table>
        </div>
        <div className="card">
          <h2>Cómo se calcula</h2>
          <p className="formula">peso ideal = base + factor × pulgadas por encima de 152,4 cm</p>
          <p>Las cuatro fórmulas parten de un peso base para 1,52 m y suman un valor fijo por cada pulgada (2,54 cm) de más. Hombres: Devine 50 + 2,3; Robinson 52 + 1,9; Miller 56,2 + 1,41; Hamwi 48 + 2,7. Mujeres: Devine 45,5 + 2,3; Robinson 49 + 1,7; Miller 53,1 + 1,36; Hamwi 45,5 + 2,2. Fuentes: Devine (Drug Intelligence and Clinical Pharmacy, 1974), Robinson y colaboradores (American Journal of Hospital Pharmacy, 1983), Miller y colaboradores (American Journal of Hospital Pharmacy, 1983) y Hamwi (Diabetes Mellitus: Diagnosis and Treatment, 1964). El rango saludable usa un IMC de 18,5 a 24,9, según la Organización Mundial de la Salud.</p>
          <p>Para ver tu IMC actual usá la <a href="/nutricion/calculadora-de-imc/">calculadora de IMC</a>, y para saber cuánto tardarías en llegar, la <a href="/nutricion/calculadora-deficit-calorico/">calculadora de déficit calórico</a>.</p>
          <p className="note">Son fórmulas pensadas para dosificar medicamentos, no metas estéticas. No tienen en cuenta la masa muscular ni la contextura, y no sirven para menores de 18 años ni durante el embarazo (para eso está la <a href="/nutricion/aumento-de-peso-embarazo/">calculadora de aumento de peso en el embarazo</a>). Cualquier peso dentro del rango saludable puede ser el adecuado para vos. Si entrenás fuerza, mirá también tu <a href="/nutricion/calculadora-grasa-corporal/">porcentaje de grasa corporal</a>.</p>
        </div>
      </section>
    </>
  );
}
