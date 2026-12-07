"use client";
import { useState } from "react";
import { fmt, type Sex } from "@/lib/formulas";
import { ffmi, magraParaFfmi, masaMagra, masaMagraBoer } from "@/lib/ffmi";
import { BigRing, Num, NumberCell, Segmented, num } from "./ui";

const OBJ = [18, 19, 20, 21, 22, 23, 24, 25];

export default function Ffmi() {
  const [sex, setSex] = useState<Sex>("m");
  const [h, setH] = useState("175");
  const [w, setW] = useState("78");
  const [conGrasa, setConGrasa] = useState<"si" | "no">("si");
  const [grasa, setGrasa] = useState("18");
  const hh = num(h), ww = num(w), g = num(grasa);
  const grasaOk = conGrasa === "no" || (g >= 3 && g <= 60);
  const valid = hh >= 120 && hh <= 230 && ww >= 35 && ww <= 250 && grasaOk;
  const H = valid ? hh : 175, W = valid ? ww : 78;
  const magra = Math.min(W, conGrasa === "si" ? masaMagra(W, grasaOk ? g : 18) : masaMagraBoer(sex, W, H));
  const r = ffmi(magra, H);
  return (
    <>
      <div className="tool">
        <form onSubmit={(e) => e.preventDefault()}>
          <p className="hdr">Sobre vos</p>
          <div className="group">
            <Segmented label="Sexo" value={sex} onChange={setSex} options={[{ id: "m", label: "Hombre" }, { id: "f", label: "Mujer" }]} />
            <NumberCell label="Altura" value={h} onChange={setH} unit="cm" />
            <NumberCell label="Peso" value={w} onChange={setW} unit="kg" decimal />
          </div>
          <p className="hdr">Grasa corporal</p>
          <div className="group">
            <Segmented label="Porcentaje de grasa" value={conGrasa} onChange={setConGrasa} options={[{ id: "si", label: "Lo sé" }, { id: "no", label: "Estimar sin él" }]} />
            {conGrasa === "si" && <NumberCell label="Grasa corporal" value={grasa} onChange={setGrasa} unit="%" decimal />}
          </div>
          <p className="note" style={{ margin: "10px 16px" }}>{conGrasa === "si" ? <>Podés medirlo con una cinta en la <a href="/nutricion/calculadora-grasa-corporal/">calculadora de grasa corporal</a>.</> : "Sin el porcentaje usamos la fórmula de Boer, que es menos precisa en personas muy musculosas."}</p>
        </form>
        <div className="res" aria-live="polite">
          <div className="card hero">
            <BigRing arcs={[{ frac: r.normalizado / 30, color: "var(--pu)" }]}>
              <b><Num value={r.normalizado} digits={1} /></b><span>FFMI normalizado</span>
            </BigRing>
            <div className="kv">
              <div><span>Masa magra</span><strong><Num value={magra} digits={1} suffix=" kg" /></strong></div>
              <div><span>Masa grasa</span><strong><Num value={W - magra} digits={1} suffix=" kg" /></strong></div>
              <div><span>FFMI sin normalizar</span><strong><Num value={r.bruto} digits={1} /></strong></div>
            </div>
          </div>
          {!valid && <p className="warn">Revisá los datos: altura de 120 a 230 cm, peso de 35 a 250 kg y grasa de 3 a 60 %.</p>}
          {valid && sex === "m" && r.normalizado > 25 && <p className="warn">Un FFMI mayor que 25 es poco común sin esteroides según el estudio de Kouri. Revisá que tu porcentaje de grasa no esté subestimado.</p>}
        </div>
      </div>
      <section className="sec" style={{ marginTop: 28 }}>
        <div className="card">
          <h2>Masa magra para cada FFMI a tu altura</h2>
          <table>
            <thead><tr><th className="n">FFMI</th><th className="n">Masa magra</th><th className="n">Diferencia</th></tr></thead>
            <tbody>{OBJ.map((o) => {
              const mg = magraParaFfmi(o, H), d = mg - magra;
              return <tr key={o} className={r.normalizado >= o && r.normalizado < o + 1 ? "on" : ""}><td className="n">{o}</td><td className="n">{fmt(mg, 1)} kg</td><td className="n">{d >= 0 ? "+" : "−"}{fmt(Math.abs(d), 1)} kg</td></tr>;
            })}</tbody>
          </table>
          <p className="note">Útil para ponerte una meta de músculo y no solo de peso.</p>
        </div>
        <div className="card">
          <h2>Cómo se calcula</h2>
          <p>La masa magra es todo lo que no es grasa: músculo, huesos, órganos y agua. El FFMI (índice de masa libre de grasa) es como el IMC pero solo con esa masa, así que separa a quien pesa mucho por músculo de quien pesa mucho por grasa.</p>
          <p className="formula">Masa magra = peso × (1 − grasa %)</p>
          <p className="formula">FFMI = masa magra ÷ altura² · Normalizado = FFMI + 6,1 × (1,8 − altura)</p>
          <p>La versión normalizada corrige la altura para comparar personas altas y bajas. Con tu masa magra también podés calcular tu metabolismo basal con Katch-McArdle en la <a href="/nutricion/calculadora-tmb/">calculadora de TMB</a>, y ver tu IMC en la <a href="/nutricion/calculadora-de-imc/">calculadora de IMC</a>.</p>
          <p className="note">Fuentes: Kouri, Pope, Katz y Oliva, Clinical Journal of Sport Medicine, 1995 (FFMI y su normalización; en ese estudio, los hombres que no usaban esteroides no superaron un FFMI de alrededor de 25); Boer, American Journal of Physiology, 1984 (masa magra sin % de grasa). El estudio de Kouri fue en hombres; en mujeres los valores son más bajos y no hay un límite equivalente establecido. El resultado depende de qué tan bien medido esté tu porcentaje de grasa.</p>
        </div>
      </section>
    </>
  );
}
