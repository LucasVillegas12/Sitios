"use client";
import { useState } from "react";
import { fmt } from "@/lib/formulas";
import { COLOR_KG, JUEGOS, agrupar, armarBarra, type Juego } from "@/lib/discos";
import { NumberCell, Picker, Segmented, num } from "./ui";

type Unit = "kg" | "lb";
const BARRAS = {
  kg: [{ id: "20", label: "20 kg", detail: "Olímpica de hombres" }, { id: "15", label: "15 kg", detail: "Olímpica de mujeres" }, { id: "10", label: "10 kg", detail: "Técnica o liviana" }],
  lb: [{ id: "45", label: "45 lb", detail: "Olímpica estándar" }, { id: "35", label: "35 lb", detail: "Olímpica de mujeres" }, { id: "15", label: "15 lb", detail: "Técnica o liviana" }],
};
const ALTO: Record<Unit, Record<number, number>> = {
  kg: { 25: 120, 20: 120, 15: 120, 10: 120, 5: 80, 2.5: 64, 1.25: 52, 0.5: 40 },
  lb: { 45: 120, 35: 104, 25: 88, 10: 64, 5: 52, 2.5: 44 },
};
const ANCHO: Record<Unit, Record<number, number>> = {
  kg: { 25: 26, 20: 22, 15: 18, 10: 14, 5: 10, 2.5: 8, 1.25: 6, 0.5: 5 },
  lb: { 45: 24, 35: 20, 25: 16, 10: 10, 5: 8, 2.5: 6 },
};
const f = (x: number) => fmt(x, Number.isInteger(x) ? 0 : Number.isInteger(x * 10) ? 1 : 2);

function Barra({ discos, unit, trabas }: { discos: number[]; unit: Unit; trabas: boolean }) {
  const total = discos.reduce((s, d) => s + ANCHO[unit][d] + 2, 0) + (trabas ? 16 : 0);
  const k = Math.min(1, 236 / Math.max(total, 1));
  let x = 46;
  return (
    <svg className="barra" viewBox="0 0 320 140" aria-hidden="true">
      <rect x="0" y="64" width="34" height="12" rx="3" fill="var(--fill)" />
      <rect x="34" y="50" width="10" height="40" rx="2" fill="#8e8e93" />
      <rect x="44" y="62" width="272" height="16" rx="4" fill="#c7c7cc" />
      {discos.map((d, i) => {
        const w = ANCHO[unit][d] * k, h = ALTO[unit][d], rx = x;
        x += w + 2 * k;
        return <rect key={i} className="disco" x={rx} y={70 - h / 2} width={w} height={h} rx={Math.min(3, w / 2)}
          fill={unit === "kg" ? COLOR_KG[d] : "#3a3a3c"} stroke="rgba(0,0,0,.25)" strokeWidth="1" style={{ animationDelay: `${i * 0.05}s` }} />;
      })}
      {trabas && <rect x={x} y="54" width={14 * k} height="32" rx="2" fill="#636366" />}
    </svg>
  );
}

export default function Discos() {
  const [unit, setUnit] = useState<Unit>("kg");
  const [obj, setObj] = useState("100");
  const [barra, setBarra] = useState("20");
  const [juego, setJuego] = useState<Juego>("gimnasio");
  const [trabas, setTrabas] = useState<"no" | "si">("no");
  const conTrabas = unit === "kg" && trabas === "si";
  const set = JUEGOS[unit === "lb" ? "lb" : juego];
  const tr = conTrabas ? 5 : 0;
  const b = num(barra), o = num(obj);
  const max = unit === "kg" ? 500 : 1100;
  const r = armarBarra(o, b, tr, set);
  const valid = r.posible && o <= max;
  const switchUnit = (u: Unit) => {
    if (u === unit) return;
    setObj(u === "lb" ? "225" : "100");
    setBarra(u === "lb" ? "45" : "20");
    setUnit(u);
  };
  const paso = unit === "kg" ? 5 : 10;
  const vecinos = [-2, -1, 0, 1, 2].map((i) => (valid ? r.cargado : b + tr) + i * paso).filter((x) => x >= b + tr && x <= max);
  return (
    <>
      <div className="tool">
        <form onSubmit={(e) => e.preventDefault()}>
          <p className="hdr">Tu carga</p>
          <div className="group">
            <Segmented label="Unidad" value={unit} onChange={switchUnit} options={[{ id: "kg", label: "Kilos" }, { id: "lb", label: "Libras" }]} />
            <NumberCell label="Peso total que querés" value={obj} onChange={setObj} unit={unit} decimal />
            <Picker label="Barra" value={barra} onChange={setBarra} options={BARRAS[unit]} />
          </div>
          {unit === "kg" && (
            <>
              <p className="hdr">Discos y trabas</p>
              <div className="group">
                <Segmented label="Juego de discos" value={juego} onChange={setJuego} options={[{ id: "gimnasio", label: "Gimnasio" }, { id: "competicion", label: "Competición" }]} />
                <Segmented label="Trabas" value={trabas} onChange={setTrabas} options={[{ id: "no", label: "Sin trabas" }, { id: "si", label: "Trabas de 2,5 kg" }]} />
              </div>
              <p className="note" style={{ margin: "10px 16px" }}>Gimnasio: discos de 20 a 1,25 kg. Competición: suma los de 25 y 0,5 kg.</p>
            </>
          )}
        </form>
        <div className="res" aria-live="polite">
          <div className="card">
            <Barra discos={valid ? r.porLado : []} unit={unit} trabas={conTrabas} />
            <p className="big"><b>{valid ? f(r.cargado) : "–"}</b> {unit} en la barra</p>
            {valid && (r.porLado.length ? (
              <div className="kv">
                {agrupar(r.porLado).map(([d, n]) => (
                  <div key={d}><span><i className="dot" style={{ background: unit === "kg" ? COLOR_KG[d] : "#3a3a3c" }} />Disco de {f(d)} {unit}</span><strong>{n} por lado</strong></div>
                ))}
              </div>
            ) : <p className="note">Solo la barra{conTrabas ? " con las trabas" : ""}: no hace falta poner discos.</p>)}
            {valid && !r.exacto && <p className="warn">Con estos discos no se puede armar {f(o)} {unit} exacto. Lo más cercano: {f(r.cargado)} {unit} o {f(r.siguiente)} {unit}.</p>}
          </div>
          {!valid && <p className="warn">Revisá los datos: el peso tiene que ser al menos el de la barra{conTrabas ? " con las trabas" : ""} ({f(b + tr)} {unit}) y como mucho {fmt(max)} {unit}.</p>}
        </div>
      </div>
      <section className="sec" style={{ marginTop: 28 }}>
        <div className="card">
          <h2>Cargas cercanas</h2>
          <table>
            <thead><tr><th className="n">Carga</th><th>Discos por lado</th></tr></thead>
            <tbody>{vecinos.map((v) => {
              const a = armarBarra(v, b, tr, set);
              return <tr key={v} className={valid && v === r.cargado ? "on" : ""}><td className="n">{f(v)} {unit}</td>
                <td>{a.porLado.length ? agrupar(a.porLado).map(([d, n]) => `${n} × ${f(d)}`).join(" + ") : "Solo la barra"}</td></tr>;
            })}</tbody>
          </table>
          <p className="note">Útil para armar las series de aproximación sin hacer cuentas entre serie y serie.</p>
        </div>
        <div className="card">
          <h2>Cómo se calcula</h2>
          <p>Al peso que querés se le resta la barra y las trabas, y lo que queda se divide en dos, porque cada lado lleva lo mismo. Después se reparte empezando por el disco más pesado.</p>
          <p className="formula">Por lado = (peso total − barra − trabas) ÷ 2</p>
          <p>Si el resultado no se puede formar con los discos que hay, mostramos el peso posible más cercano por debajo y por arriba. Para saber qué peso poner en cada serie, calculá tu máximo con la <a href="/fuerza/calculadora-1rm/">calculadora de 1RM</a> y el porcentaje con la <a href="/fuerza/tabla-rpe/">tabla RPE</a>. Para comparar tu total, el <a href="/fuerza/puntaje-dots-wilks/">puntaje DOTS y Wilks</a>.</p>
          <p className="note">Pesos de barra, trabas y colores según el reglamento técnico de la IPF (Federación Internacional de Powerlifting): barra de 20 kg (15 kg la de mujeres), trabas de 2,5 kg y discos de 25 kg rojo, 20 azul, 15 amarillo, 10 verde, 5 blanco, 2,5 negro y 1,25 cromado. Suponemos discos de sobra de cada peso; los de hierro pueden pesar algo distinto de lo que marcan.</p>
        </div>
      </section>
    </>
  );
}
