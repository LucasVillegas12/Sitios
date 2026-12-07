"use client";
import { useState } from "react";
import { fmt } from "@/lib/formulas";
import { DISTANCIAS, fmtTiempo, marcas, riegel, ritmo, tiempoConRitmo, velocidad } from "@/lib/ritmo";
import { BigRing, NumberCell, Picker, Segmented, num } from "./ui";

type Modo = "ritmo" | "tiempo";
const km1 = (x: number) => fmt(x, Number.isInteger(x) ? 0 : x * 10 === Math.round(x * 10) ? 1 : 2);

export default function Ritmo() {
  const [modo, setModo] = useState<Modo>("ritmo");
  const [dist, setDist] = useState("10");
  const [otra, setOtra] = useState("8");
  const [h, setH] = useState("0");
  const [m, setM] = useState("50");
  const [s, setS] = useState("0");
  const [pm, setPm] = useState("5");
  const [ps, setPs] = useState("30");
  const km = dist === "otra" ? num(otra) : DISTANCIAS.find((d) => d.id === dist)!.km;
  const tiempoIn = num(h) * 3600 + num(m) * 60 + num(s);
  const ritmoIn = num(pm) * 60 + num(ps);
  const kmOk = km > 0 && km <= 250;
  const tOk = modo === "ritmo" ? tiempoIn > 0 && tiempoIn < 100 * 3600 : ritmoIn >= 120 && ritmoIn <= 1200;
  const valid = kmOk && tOk;
  const K = valid ? km : 10;
  const T = valid ? (modo === "ritmo" ? tiempoIn : tiempoConRitmo(ritmoIn, K)) : 3000;
  const r = ritmo(T, K);
  return (
    <>
      <div className="tool">
        <form onSubmit={(e) => e.preventDefault()}>
          <p className="hdr">Qué querés saber</p>
          <div className="group">
            <Segmented label="Modo" value={modo} onChange={setModo} options={[{ id: "ritmo", label: "Mi ritmo" }, { id: "tiempo", label: "Mi tiempo final" }]} />
            <Picker label="Distancia" value={dist} onChange={setDist} options={[...DISTANCIAS.map((d) => ({ id: d.id as string, label: d.label, detail: `${km1(d.km)} km` })), { id: "otra", label: "Otra distancia", detail: "La escribís vos" }]} />
            {dist === "otra" && <NumberCell label="Distancia" value={otra} onChange={setOtra} unit="km" decimal />}
          </div>
          {modo === "ritmo" ? (
            <>
              <p className="hdr">Tu tiempo</p>
              <div className="group">
                <NumberCell label="Horas" value={h} onChange={setH} unit="h" />
                <NumberCell label="Minutos" value={m} onChange={setM} unit="min" />
                <NumberCell label="Segundos" value={s} onChange={setS} unit="s" />
              </div>
            </>
          ) : (
            <>
              <p className="hdr">Tu ritmo por kilómetro</p>
              <div className="group">
                <NumberCell label="Minutos" value={pm} onChange={setPm} unit="min" />
                <NumberCell label="Segundos" value={ps} onChange={setPs} unit="s" />
              </div>
            </>
          )}
        </form>
        <div className="res" aria-live="polite">
          <div className="card hero">
            <BigRing arcs={[{ frac: Math.min(1, 180 / r), color: "var(--gr)" }]}>
              <b style={T >= 3600 && modo === "tiempo" ? { fontSize: "clamp(28px,4vw,38px)" } : undefined}>{modo === "ritmo" ? fmtTiempo(r) : fmtTiempo(T)}</b><span>{modo === "ritmo" ? "min por km" : `para ${km1(K)} km`}</span>
            </BigRing>
            <div className="kv">
              {modo === "ritmo"
                ? <div><span>Tiempo</span><strong>{fmtTiempo(T)}</strong></div>
                : <div><span>Ritmo</span><strong>{fmtTiempo(r)} /km</strong></div>}
              <div><span>Velocidad</span><strong>{fmt(velocidad(T, K), 1)} km/h</strong></div>
              <div><span>Ritmo por milla</span><strong>{fmtTiempo(r * 1.609344)}</strong></div>
            </div>
          </div>
          {!valid && <p className="warn">Revisá los datos: una distancia de hasta 250 km y {modo === "ritmo" ? "un tiempo mayor que cero" : "un ritmo entre 2:00 y 20:00 por km"}.</p>}
        </div>
      </div>
      <section className="sec" style={{ marginTop: 28 }}>
        <div className="card">
          <h2>Parciales</h2>
          <table>
            <thead><tr><th>Kilómetro</th><th className="n">Tiempo de paso</th></tr></thead>
            <tbody>{marcas(K).map((x) => <tr key={x}><td>{km1(x)}</td><td className="n">{fmtTiempo(r * x)}</td></tr>)}</tbody>
          </table>
          <p className="note">A ritmo parejo. Anotalos en la mano o en el reloj para controlar la carrera.</p>
        </div>
        <div className="card">
          <h2>Tu tiempo en otras distancias</h2>
          <table>
            <thead><tr><th>Distancia</th><th className="n">Tiempo estimado</th><th className="n">Ritmo</th></tr></thead>
            <tbody>{DISTANCIAS.map((d) => {
              const t = riegel(T, K, d.km);
              return <tr key={d.id} className={Math.abs(d.km - K) < 1e-6 ? "on" : ""}><td>{d.label}</td><td className="n">{fmtTiempo(t)}</td><td className="n">{fmtTiempo(ritmo(t, d.km))}</td></tr>;
            })}</tbody>
          </table>
          <p className="note">Estimación con la fórmula de Riegel. Es buena para distancias parecidas; para la maratón suele ser optimista si no entrenás con mucho volumen.</p>
        </div>
        <div className="card">
          <h2>Cómo se calcula</h2>
          <p>El ritmo es el tiempo que tardás en cada kilómetro: el tiempo total dividido por la distancia. La velocidad es la cuenta inversa, en kilómetros por hora.</p>
          <p className="formula">Ritmo = tiempo ÷ distancia · Velocidad = distancia ÷ tiempo</p>
          <p>Para estimar otras distancias usamos la fórmula de Riegel, que ajusta el tiempo porque el ritmo baja a medida que la carrera se alarga.</p>
          <p className="formula">Tiempo 2 = tiempo 1 × (distancia 2 ÷ distancia 1)<sup>1,06</sup></p>
          <p>Para ajustar la intensidad de cada entrenamiento, calculá tus <a href="/cardio/zonas-frecuencia-cardiaca/">zonas de frecuencia cardíaca</a>, y para saber cuánto gastás, las <a href="/nutricion/calorias-quemadas/">calorías quemadas</a>. Para medir tu estado físico, probá el <a href="/cardio/test-de-cooper/">test de Cooper</a>.</p>
          <p className="note">Fuente: Riegel, «Athletic records and human endurance», American Scientist, 1981. Media maratón de 21,0975 km y maratón de 42,195 km, según World Athletics. No contempla desnivel, calor ni viento.</p>
        </div>
      </section>
    </>
  );
}
