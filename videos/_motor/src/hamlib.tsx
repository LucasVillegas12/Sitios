import React from 'react';
import {AbsoluteFill, Sequence, Audio, staticFile, useCurrentFrame, useVideoConfig, interpolate, Easing} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {s2f, FPS, SFX} from './lib';
import {VZ, cl} from './kit';
import voz from './voz-ham.json';

/* Piezas comunes de los 3 videos de "Una hamburguesa = casi 3 horas de caminata" (guion 2026-12-08-fit-hamburguesa.json).
   Cada estilo (brasa, noche, papel) tiene su propia composición; acá vive lo que comparten: tiempos, subtítulos por unidades,
   montaje con cortes, hamburguesa 3D y sonido. */
export const V = voz as VZ;
export const ORDEN = ['gancho', 'pan', 'relleno', 'vida', 'cuenta', 'aclara', 'revela', 'cta'];
/* cola final de 0,4 s de silencio (umbral del Revisor: <= 0,5 s) */
export const T = (() => {
  const E: Record<string, {de: number; a: number}> = {}; let t = 0;
  ORDEN.forEach((id, i) => { const d = V[id].dur + (i === ORDEN.length - 1 ? 0.4 : 0.25); E[id] = {de: t, a: t + d}; t += d; });
  return {E, DUR: t};
})();
export const DUR_HAM = T.DUR;
/* segundo absoluto de una palabra y cuadro dentro de la escena */
export const seg = (id: string, p: string) => {
  const x = V[id].palabras.find((w) => w.p.toLowerCase().includes(p.toLowerCase()));
  if (!x) throw new Error(`palabra "${p}" no está en ${id}`);
  return x.t;
};
export const g = (id: string, p: string) => T.E[id].de + seg(id, p);
export const c = (id: string, p: string) => s2f(seg(id, p));

/* ---------- subtítulos por unidades: los números dichos en palabras se muestran como UNA cifra ---------- */
const NUM: [string[], string][] = [
  [['cuatro', 'de', 'cada', 'diez'], '4 de 10'],
  [['setecientas', 'sesenta', 'y', 'dos'], '762'], [['seiscientas', 'treinta', 'y', 'nueve'], '639'], [['doscientas', 'sesenta', 'y', 'seis'], '266'],
  [['ciento', 'veintitrés'], '123'], [['dos', 'mil'], '2.000'], [['setenta'], '70'], [['cinco'], '5'], [['cuatro'], '4'], [['diez'], '10'], [['tres'], '3'], [['catorce'], '14'],
];
const norm = (s: string) => s.toLowerCase().replace(/[.,:;¿?¡!]/g, '');
export type Unidad = {txt: string; t: number; num: boolean; fin: boolean};
export const unidades = (id: string): Unidad[] => {
  const pal = V[id].palabras; const out: Unidad[] = []; let i = 0;
  while (i < pal.length) {
    const m = NUM.find(([ws]) => ws.every((w, k) => pal[i + k] && norm(pal[i + k].p) === w));
    if (m) { const ult = pal[i + m[0].length - 1].p; out.push({txt: m[1], t: pal[i].t, num: true, fin: /[.:?]$/.test(ult)}); i += m[0].length; }
    else { out.push({txt: pal[i].p.replace(/[.,:;¿?¡!]/g, ''), t: pal[i].t, num: false, fin: /[.:?]$/.test(pal[i].p)}); i++; }
  }
  return out;
};
export type Grupo = {t: number; us: Unidad[]};
/* agrupa hasta `max` unidades; corta al final de frase; con aparte, las cifras y claves van solas */
export const grupos = (id: string, max: number, claves: string[] = [], aparte = false): Grupo[] => {
  const us = unidades(id); const out: Grupo[] = []; let cur: Unidad[] = [];
  const esK = (u: Unidad) => u.num || claves.some((k) => u.txt.toLowerCase().includes(k.toLowerCase()));
  const cierra = () => { if (cur.length) out.push({t: cur[0].t, us: cur}); cur = []; };
  us.forEach((u) => {
    if (aparte && esK(u)) { cierra(); cur = [u]; cierra(); return; }
    if (cur.length >= max) cierra();
    cur.push(u);
    if (u.fin) cierra();
  });
  cierra();
  return out;
};
export const esClave = (u: Unidad, claves: string[]) => u.num || claves.some((k) => u.txt.toLowerCase().includes(k.toLowerCase()));
/* grupo visible ahora (null si todavía no habla) */
export const useGrupo = (id: string, gs: Grupo[]) => {
  const t = useCurrentFrame() / FPS; let i = -1;
  gs.forEach((x, k) => { if (x.t <= t + 0.03) i = k; });
  return i < 0 ? null : {g: gs[i], dt: t - gs[i].t};
};

/* ---------- montaje: cada escena se parte en planos (cortes cada 1-2 s), anclados a palabras ---------- */
export const Mov: React.FC<{i: number; children: React.ReactNode; flash?: boolean; fuerza?: number}> = ({i, children, flash, fuerza = 1}) => {
  const f = useCurrentFrame(); const {durationInFrames: n} = useVideoConfig();
  const k = f / Math.max(1, n); const m = i % 4;
  const ent = interpolate(f, [0, 6], [1, 0], {...cl, easing: Easing.out(Easing.cubic)});
  let s = 1, x = 0, y = 0, r = 0;
  if (m === 0) s = 1 + k * 0.09 * fuerza; else if (m === 1) { s = 1.06; x = (20 - k * 50) * fuerza; } else if (m === 2) s = 1 + (0.1 - k * 0.1) * fuerza; else { s = 1.05; r = (-1.4 + k * 2.8) * fuerza; y = -k * 24 * fuerza; }
  s += ent * 0.09;
  return (
    <AbsoluteFill style={{transform: `translate(${x}px,${y}px) rotate(${r}deg) scale(${s})`, filter: ent > 0.25 ? `blur(${ent * 5}px)` : undefined}}>
      {children}
      {flash && <AbsoluteFill style={{background: '#fff', opacity: ent * 0.16}} />}
    </AbsoluteFill>
  );
};
export type Plano = [number | string, React.ReactNode];
export const Montaje: React.FC<{id: string; planos: Plano[]; sub?: React.ReactNode; fondo?: React.ReactNode; flash?: boolean; fuerza?: number}> = ({id, planos, sub, fondo, flash, fuerza}) => {
  const e = T.E[id]; const dur = s2f(e.a - e.de);
  const ini = planos.map(([en]) => (typeof en === 'number' ? s2f(en) : c(id, en)));
  return (
    <Sequence from={s2f(e.de)} durationInFrames={dur}>
      {fondo}
      {planos.map((p, i) => (
        <Sequence key={i} from={ini[i]} durationInFrames={Math.max(1, (ini[i + 1] ?? dur) - ini[i])}>
          <Mov i={i + ORDEN.indexOf(id)} flash={flash} fuerza={fuerza}>{p[1]}</Mov>
        </Sequence>
      ))}
      {sub}
    </Sequence>
  );
};
/* segundos absolutos de los cortes (para los whooshes): escena + planos */
export const cortes = (esc: Record<string, Plano[]>) => Object.entries(esc).flatMap(([id, ps]) => ps.map(([en]) => T.E[id].de + (typeof en === 'number' ? en : seg(id, en))));

/* ---------- sonido: música, voz y whooshes en cada corte ---------- */
export const Sonido: React.FC<{musica: string; vol?: number; cortes: number[]; stamps?: number[]; pops?: number[]; ticks?: number[]}> = ({musica, vol = 0.16, cortes: cs, stamps = [], pops = [], ticks = []}) => (
  <>
    <Audio src={staticFile(`sfx/${musica}.wav`)} volume={vol} loop />
    {cs.filter((t) => t > 0.2).map((t, i) => <SFX key={'w' + i} tipo={i % 3 === 0 ? 'whoosh' : 'tick'} en={Math.max(0, t - 0.06)} vol={i % 3 === 0 ? 0.35 : 0.3} />)}
    {stamps.map((t, i) => <SFX key={'s' + i} tipo="stamp" en={t} vol={0.75} />)}
    {pops.map((t, i) => <SFX key={'p' + i} tipo="pop" en={t} vol={0.6} />)}
    {ticks.map((t, i) => <SFX key={'t' + i} tipo="tick" en={t} vol={0.5} />)}
    {ORDEN.map((id) => <Sequence key={'v' + id} from={s2f(T.E[id].de + 0.03)} layout="none"><Audio src={staticFile(`voz/ham/${id}.mp3`)} /></Sequence>)}
  </>
);

/* ---------- hamburguesa 3D por capas: sep = 0 (armada) a 1 (desarmada); foco = grupos que se destacan ---------- */
export type Grp = 'pan' | 'carne' | 'queso' | 'salsa';
const CAPAS: {g: Grp; h: number}[] = [{g: 'pan', h: 0.5}, {g: 'salsa', h: 0.1}, {g: 'carne', h: 0.42}, {g: 'queso', h: 0.07}, {g: 'carne', h: 0.42}, {g: 'queso', h: 0.07}, {g: 'pan', h: 0.8}];
const COL: Record<Grp, string> = {pan: '#d9923a', carne: '#4a2a1c', queso: '#ffc72c', salsa: '#d8341f'};
export const Burger3D: React.FC<{sep: number; foco?: Grp[]; rot?: number; escala?: number; alto?: number; top?: number; tilt?: number; luz?: string; acento?: string}> = ({sep, foco, rot = 0, escala = 1, alto = 900, top = 420, tilt = 0.28, luz = '#ffb070', acento = '#ff5a1f'}) => {
  const f = useCurrentFrame();
  let y = 0; const capas = CAPAS.map((cp, i) => { const b = y; y += cp.h; return {...cp, y: b + cp.h / 2 + i * sep * 0.95, i}; });
  const total = y + 6 * sep * 0.95;
  const op = (gp: Grp) => (!foco || foco.includes(gp) ? 1 : 0.16);
  return (
    <div style={{position: 'absolute', left: 0, top, width: 1080, height: alto}}>
      <ThreeCanvas width={1080} height={alto} camera={{fov: 28, position: [0, 1.5, 13]}} gl={{alpha: true, antialias: true}}>
        <ambientLight intensity={0.75} color={luz} />
        <directionalLight position={[-3, 6, 5]} intensity={2.4} color="#fff2e0" />
        <pointLight position={[3, 1, 4]} intensity={30} color={acento} />
        <group scale={[escala, escala, escala]} position={[0, -total / 2 + 0.2, 0]} rotation={[tilt, rot + f * 0.012, 0]}>
          {capas.map((cp) => {
            const o = op(cp.g); const mat = {color: COL[cp.g], transparent: o < 1, opacity: o, roughness: cp.g === 'queso' ? 0.35 : 0.7, emissive: o === 1 && foco ? COL[cp.g] : '#000', emissiveIntensity: o === 1 && foco ? 0.22 : 0};
            if (cp.g === 'pan' && cp.i === 6) return (
              <group key={cp.i} position={[0, cp.y - 0.4, 0]}>
                <mesh scale={[1, 0.62, 1]}><sphereGeometry args={[1.6, 40, 24, 0, Math.PI * 2, 0, Math.PI / 2]} /><meshStandardMaterial {...mat} /></mesh>
                {new Array(14).fill(0).map((_, k) => { const a = k * 2.4, r = 0.3 + (k % 5) * 0.24, yy = Math.sqrt(Math.max(0, 1 - (r / 1.6) ** 2)) * 1.6 * 0.62; return <mesh key={k} position={[Math.cos(a) * r, yy + 0.02, Math.sin(a) * r]} scale={[1, 0.45, 0.6]} rotation={[0, -a, 0]}><sphereGeometry args={[0.1, 8, 8]} /><meshStandardMaterial color="#f7e3b5" opacity={o} transparent={o < 1} /></mesh>; })}
              </group>
            );
            if (cp.g === 'queso') return <mesh key={cp.i} position={[0, cp.y, 0]} rotation={[0, Math.PI / 4 + cp.i * 0.15, 0]}><boxGeometry args={[3.1, cp.h, 3.1]} /><meshStandardMaterial {...mat} /></mesh>;
            const r = cp.g === 'carne' ? 1.62 : cp.g === 'salsa' ? 1.55 : 1.6;
            return <mesh key={cp.i} position={[0, cp.y, 0]}><cylinderGeometry args={[r, r * (cp.g === 'pan' ? 0.95 : 1), cp.h, 40]} /><meshStandardMaterial {...mat} /></mesh>;
          })}
        </group>
      </ThreeCanvas>
    </div>
  );
};

/* ---------- datos de la cuenta (ver investigacion/dosier-hamburguesa-2026-12-08.md) ---------- */
export const D = {kcal: 762, pan: 123, resto: 639, kcalHora: 266, horas: 2.865, km: 14.3, panMin: 28, panKm: 2.3, restoKm: 12.0, kmh: 5, kg: 70};
export const FUENTE = 'USDA FoodData Central (hamburguesa doble con queso 280 g, 762 kcal) · Compendium of Physical Activities (3,8 MET) · 70 kg a 5 km/h · promedio';
