"use client";
import { useState } from "react";
import { fmt } from "@/lib/formulas";
import { categoria, estado, imcPrevio, rangoSemana, SEMANAL, TOTAL, TOTAL_GEMELOS, type Cat, type Estado } from "@/lib/embarazo";
import { BigRing, MiniRing, NumberCell, Segmented, num } from "./ui";

const CAT: Record<Cat, string> = { bajo: "Bajo peso", normal: "Peso normal", sobrepeso: "Sobrepeso", obesidad: "Obesidad" };
const IMC: Record<Cat, string> = { bajo: "menos de 18,5", normal: "18,5 a 24,9", sobrepeso: "25 a 29,9", obesidad: "30 o más" };
const EST: Record<Estado, string> = { debajo: "Por debajo del rango", dentro: "Dentro del rango", encima: "Por encima del rango" };
const COL: Record<Estado, string> = { debajo: "var(--c)", dentro: "var(--gr)", encima: "var(--f)" };
const r1 = (r: [number, number]) => `${fmt(r[0], 1)} a ${fmt(r[1], 1)} kg`;

export default function Embarazo() {
  const [h, setH] = useState("165");
  const [p0, setP0] = useState("60");
  const [p, setP] = useState("66");
  const [s, setS] = useState("24");
  const [g, setG] = useState<"1" | "2">("1");
  const hh = num(h), a = num(p0), b = num(p), w = num(s);
  const valid = hh >= 130 && hh <= 210 && a >= 35 && a <= 200 && b >= 35 && b <= 230 && w >= 1 && w <= 42;
  const H = valid ? hh : 165, A = valid ? a : 60, B = valid ? b : 66, W = valid ? w : 24;
  const gem = g === "2";
  const imc = imcPrevio(A, H), cat = categoria(imc);
  const tot = gem ? TOTAL_GEMELOS[cat] : TOTAL[cat];
  const rango = rangoSemana(cat, W, gem);
  const aum = B - A;
  const est = rango ? estado(aum, rango) : null;
  const max = tot ? tot[1] : 18;
  return (
    <>
      <div className="tool">
        <form onSubmit={(e) => e.preventDefault()}>
          <p className="hdr">Antes del embarazo</p>
          <div className="group">
            <NumberCell label="Altura" value={h} onChange={setH} unit="cm" />
            <NumberCell label="Peso previo" value={p0} onChange={setP0} unit="kg" decimal />
          </div>
          <p className="hdr">Hoy</p>
          <div className="group">
            <NumberCell label="Peso actual" value={p} onChange={setP} unit="kg" decimal />
            <NumberCell label="Semana de embarazo" value={s} onChange={setS} unit="sem" />
            <Segmented label="Bebés" value={g} onChange={setG} options={[{ id: "1", label: "Uno" }, { id: "2", label: "Gemelos" }]} />
          </div>
        </form>
        <div className="res" aria-live="polite">
          <div className="card hero">
            <BigRing arcs={[{ frac: Math.max(0, Math.min(aum / max, 1)), color: est ? COL[est] : "var(--c)" }]}>
              <b>{fmt(aum, 1)}</b><span>kg aumentados</span>
            </BigRing>
            <div className="kv">
              <div><span>IMC previo {fmt(imc, 1)}</span><strong>{CAT[cat]}</strong></div>
              <div><span>Total recomendado</span><strong>{tot ? r1(tot) : "Sin pauta"}</strong></div>
              <div><span>Esperado a la semana {fmt(W, 0)}</span><strong>{rango ? r1(rango) : "Sin pauta"}</strong></div>
              {est && <div><span>Tu aumento</span><strong><MiniRing frac={1} color={COL[est]} /> {EST[est]}</strong></div>}
            </div>
          </div>
          {!valid && <p className="warn">Revisá los datos: altura de 130 a 210 cm, pesos de 35 a 230 kg y semana de 1 a 42.</p>}
          {valid && !tot && <p className="warn">Para gemelos con bajo peso previo no hay una pauta del IOM: la meta la tiene que fijar tu equipo de salud.</p>}
          {valid && tot && !gem && W > 13 && <p className="note">Desde la semana 14 se recomienda aumentar entre {fmt(SEMANAL[cat][0], 2)} y {fmt(SEMANAL[cat][1], 2)} kg por semana.</p>}
        </div>
      </div>
      <section className="sec" style={{ marginTop: 28 }}>
        <div className="card">
          <h2>Cuánto aumentar según el IMC previo</h2>
          <table>
            <thead><tr><th>IMC antes del embarazo</th><th className="n">Total</th><th className="n">Por semana*</th><th className="n">Gemelos</th></tr></thead>
            <tbody>
              {(["bajo", "normal", "sobrepeso", "obesidad"] as const).map((c) => (
                <tr key={c} className={c === cat ? "on" : ""}><td>{CAT[c]} ({IMC[c]})</td><td className="n">{fmt(TOTAL[c][0], 1)}–{fmt(TOTAL[c][1], 1)} kg</td><td className="n">{fmt(SEMANAL[c][0], 2)}–{fmt(SEMANAL[c][1], 2)} kg</td><td className="n">{TOTAL_GEMELOS[c] ? `${TOTAL_GEMELOS[c]![0]}–${TOTAL_GEMELOS[c]![1]} kg` : "—"}</td></tr>
              ))}
            </tbody>
          </table>
          <p className="note">* En el segundo y tercer trimestre. En el primero se esperan entre 0,5 y 2 kg en total.</p>
        </div>
        <div className="card">
          <h2>Cómo se calcula</h2>
          <p>Primero se calcula el IMC con tu peso antes del embarazo. Ese IMC define el rango total recomendado para llegar al término (semana 40).</p>
          <p className="formula">IMC = peso previo (kg) ÷ altura (m)² · Aumento = peso actual − peso previo</p>
          <p>Para tu semana, el rango esperado sube en línea recta hasta 0,5 a 2 kg en la semana 13 y desde ahí hasta el total de la tabla en la semana 40. Es una aproximación: el aumento real no es parejo semana a semana. Para ver tu IMC fuera del embarazo usá la <a href="/nutricion/calculadora-de-imc/">calculadora de IMC</a>.</p>
          <p className="note">Fuente: Institute of Medicine y National Research Council, <i>Weight Gain During Pregnancy: Reexamining the Guidelines</i>, 2009. Es una referencia general, no reemplaza el control prenatal. Si tu aumento queda fuera del rango, hablalo con tu obstetra o nutricionista; no hagas dietas para bajar de peso durante el embarazo sin indicación profesional. No sirve para menores de 18 años.</p>
        </div>
      </section>
    </>
  );
}
