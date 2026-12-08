"use client";
import { useState } from "react";
import { aMin, evaluar, fmtHora, horaAcostarse, horaDespertar, horasDeSueno, RECOMENDADO, type Edad } from "@/lib/sueno";
import { NumberCell, Picker, Segmented, num } from "./ui";

type Modo = "despertar" | "acostarse";
const CICLOS = [6, 5, 4, 3];
const EDADES: { id: Edad; label: string }[] = [
  { id: "14-17", label: "14 a 17 años" }, { id: "18-25", label: "18 a 25 años" }, { id: "26-64", label: "26 a 64 años" }, { id: "65+", label: "65 años o más" },
];
const TXT = { ok: "Dentro de lo recomendado", poco: "Menos de lo recomendado", mucho: "Más de lo recomendado" };

export default function Sueno() {
  const [modo, setModo] = useState<Modo>("despertar");
  const [h, setH] = useState("7");
  const [m, setM] = useState("0");
  const [lat, setLat] = useState("15");
  const [edad, setEdad] = useState<Edad>("26-64");
  const hh = num(h), mm = num(m), ll = num(lat);
  const valid = hh >= 0 && hh <= 23 && mm >= 0 && mm <= 59 && ll >= 0 && ll <= 60 && Number.isInteger(hh) && Number.isInteger(mm);
  const base = valid ? aMin(hh, mm) : aMin(7, 0);
  const L = valid ? ll : 15;
  const calc = (c: number) => (modo === "despertar" ? horaAcostarse(base, c, L) : horaDespertar(base, c, L));
  const [a, b] = RECOMENDADO[edad];
  return (
    <>
      <div className="tool">
        <form onSubmit={(e) => e.preventDefault()}>
          <Segmented label="Qué hora sabés" options={[{ id: "despertar", label: "Me despierto a" }, { id: "acostarse", label: "Me acuesto a" }]} value={modo} onChange={setModo} />
          <p className="hdr">{modo === "despertar" ? "Hora de despertar" : "Hora de acostarte"}</p>
          <div className="group">
            <NumberCell label="Hora" value={h} onChange={setH} unit="h" />
            <NumberCell label="Minutos" value={m} onChange={setM} unit="min" />
            <NumberCell label="Tiempo para dormirte" value={lat} onChange={setLat} unit="min" />
          </div>
          <p className="hdr">Tu edad</p>
          <div className="group"><Picker label="Edad" options={EDADES} value={edad} onChange={setEdad} /></div>
        </form>
        <div className="res" aria-live="polite">
          <div className="card">
            <h2>{modo === "despertar" ? "Acostate a una de estas horas" : "Poné la alarma a una de estas horas"}</h2>
            <table>
              <thead><tr><th>Hora</th><th className="n">Ciclos</th><th className="n">Sueño</th><th>Para tu edad ({a} a {b} h)</th></tr></thead>
              <tbody>{CICLOS.map((c) => {
                const hs = horasDeSueno(c), e = evaluar(edad, hs);
                return <tr key={c} className={e === "ok" ? "on" : ""}><td><strong>{fmtHora(calc(c))}</strong></td><td className="n">{c}</td><td className="n">{String(hs).replace(".", ",")} h</td><td>{TXT[e]}</td></tr>;
              })}</tbody>
            </table>
            <p className="note">Ya incluye {L} min para dormirte. Las filas resaltadas cumplen las horas recomendadas para tu edad.</p>
          </div>
          {!valid && <p className="warn">Revisá los datos: hora de 0 a 23, minutos de 0 a 59 y hasta 60 min para dormirte.</p>}
        </div>
      </div>
      <section className="sec" style={{ marginTop: 28 }}>
        <div className="card">
          <h2>Cuántas horas dormir según la edad</h2>
          <table>
            <thead><tr><th>Edad</th><th className="n">Recomendado</th></tr></thead>
            <tbody>{EDADES.map((x) => <tr key={x.id} className={x.id === edad ? "on" : ""}><td>{x.label}</td><td className="n">{RECOMENDADO[x.id][0]} a {RECOMENDADO[x.id][1]} h</td></tr>)}</tbody>
          </table>
          <p className="note">Dormir bien también ayuda a recuperarte del entrenamiento y a controlar el apetito. Revisá tus <a href="/nutricion/calculadora-de-calorias/">calorías diarias</a>, el <a href="/nutricion/ayuno-intermitente/">ayuno intermitente</a> , cuánta <a href="/nutricion/dosis-de-cafeina/">cafeína</a> tomás y tus <a href="/cardio/zonas-frecuencia-cardiaca/">zonas de frecuencia cardíaca</a>.</p>
        </div>
        <div className="card">
          <h2>Cómo se calcula</h2>
          <p>Durante la noche el sueño pasa por ciclos de sueño liviano, profundo y REM. Cada ciclo dura en promedio unos 90 minutos. Despertarte al final de un ciclo, y no en medio del sueño profundo, suele hacer que te levantes con menos pesadez.</p>
          <p className="formula">Hora de acostarte = despertar − tiempo para dormirte − ciclos × 90 min</p>
          <p>Para el camino inverso se suma en lugar de restar. La mayoría de los adultos tarda entre 10 y 20 minutos en dormirse; por eso el valor inicial es 15.</p>
          <p className="note">Fuentes: Carskadon y Dement, «Normal human sleep: an overview», Principles and Practice of Sleep Medicine. Hirshkowitz y col., «National Sleep Foundation&apos;s sleep time duration recommendations», Sleep Health, 2015. Es orientativo: los ciclos duran entre 70 y 120 minutos según la persona y la noche, y los últimos suelen ser más largos. Si dormís mal seguido o te despertás cansado, consultá a un médico.</p>
        </div>
      </section>
    </>
  );
}
