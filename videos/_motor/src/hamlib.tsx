import React from 'react';
import {Sequence, Audio, staticFile, useCurrentFrame, interpolate, Easing, AbsoluteFill} from 'remotion';
import {s2f, FPS} from './lib';
import {sp} from './reel3d';
import {VZ, Fus, Pal, tiempos, cuadro, seg, fusionar, cl} from './kit';
import voz from './voz-ham.json';

/* Reel "Una hamburguesa = una caminata" (3 versiones: maqueta, ticket, neón). Guion: videos/guiones/2026-12-08-ham.json.
   Tiempos y anclas salen de la voz real (vozts.mjs + medir.mjs). Nada hardcodeado en segundos: todo cuelga de palabras. */
export const V = voz as VZ;
export const ORDEN = ['gancho', 'calorias', 'regla', 'persona', 'capas', 'tiempo', 'revela', 'cta'];
export const T = tiempos(V, ORDEN, 0.4);
export const DUR_HAM = T.DUR;
export const g = (id: string, p: string) => T.E[id].de + seg(V, id, p); /* segundo global */
export const c = (id: string, p: string) => cuadro(V, id, p); /* cuadro dentro de la escena */
export const len = (id: string) => s2f(T.E[id].a - T.E[id].de);
export const FIN = 9999;
export {sp, cl, s2f, FPS};

export const FUS: Fus = [
  {decir: 'quinientas ochenta', mostrar: '580'},
  {decir: 'setenta kilos', mostrar: '70 kg'},
  {decir: 'setenta calorías', mostrar: '70 kcal'},
  {decir: 'cinco minutos', mostrar: '5 min'},
  {decir: 'hora y media', mostrar: '1 h 30'},
  {decir: 'ocho kilómetros', mostrar: '8 km'},
  {decir: 'dos horas', mostrar: '2 h'},
];
export const MAX = 2; /* ≤ 2 palabras de subtítulo + chip de 2 + 1 cifra de apoyo = ≤ 6 en pantalla */

export type EstiloSub = {top: number; font: string; size: number; color: string; shadow: string; claveBg: string; claveColor: string; upper?: boolean; peso?: number; caja?: string; radio?: number; borde?: string};
const limpia = (s: string) => s.toLowerCase().replace(/[^a-záéíóúñü0-9$.]/gi, '');
export const Subs: React.FC<{id: string; claves: string[]; e: EstiloSub}> = ({id, claves, e}) => {
  const t = useCurrentFrame() / FPS;
  const pal: Pal = fusionar(V[id].palabras, FUS);
  const vis = pal.filter((p) => p.t <= t + 0.03);
  if (!vis.length) return null;
  const ini = Math.floor((vis.length - 1) / MAX) * MAX;
  return (
    <div style={{position: 'absolute', top: e.top, left: 50, right: 50, display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0 16px'}}>
      {vis.slice(ini).map((p, i) => {
        const clave = claves.some((q) => limpia(p.p).includes(limpia(q)));
        const k = interpolate(t - p.t, [0, 0.12], [0.6, 1], {...cl, easing: Easing.out(Easing.back(2.4))});
        const txt = e.upper ? p.p.toUpperCase() : p.p;
        return <span key={i} style={{display: 'inline-block', fontFamily: e.font, fontSize: e.size, fontWeight: e.peso ?? 900, color: clave ? e.claveColor : e.color, background: clave ? e.claveBg : e.caja, border: clave ? 'none' : e.borde, borderRadius: e.radio ?? 14, padding: clave || e.caja ? '0 18px' : 0, textShadow: clave ? 'none' : e.shadow, transform: `scale(${k}) rotate(${clave ? -2 : 0}deg)`, lineHeight: 1.25}}>{txt}</span>;
      })}
    </div>
  );
};

export const Esc: React.FC<{id: string; claves: string[]; e: EstiloSub; children?: React.ReactNode}> = ({id, claves, e, children}) => (
  <Sequence from={s2f(T.E[id].de)} durationInFrames={len(id)}>{children}<Subs id={id} claves={claves} e={e} /></Sequence>
);

/* línea de aclaración (no es marca de agua): el dato km es una estimación propia y las kcal están redondeadas */
export const Pie: React.FC<{color: string; font: string; desde?: string}> = ({color, font, desde = 'revela'}) => {
  const f = useCurrentFrame();
  const ini = s2f(T.E[desde].de); const k = interpolate(f, [ini, ini + 8], [0, 1], cl);
  return <div style={{position: 'absolute', left: 60, right: 60, top: 1690, textAlign: 'center', fontFamily: font, fontWeight: 700, fontSize: 34, color, opacity: 0.9 * k, textShadow: '0 2px 8px #00000099', letterSpacing: '.02em'}}>Valores redondeados · estimación para 70 kg</div>;
};
/* sonido puntual en un segundo global */
export const Snd: React.FC<{f: string; en: number; vol?: number}> = ({f, en, vol = 0.6}) => (
  <Sequence from={s2f(en)} durationInFrames={s2f(1.7)} layout="none"><Audio src={staticFile(`sfx/${f}.wav`)} volume={vol} /></Sequence>
);
/* sonido al empezar un beat (dentro de una escena) */
export const Beat: React.FC<{de: number; a: number; sfx?: string; vol?: number; pop?: number; children: React.ReactNode}> = ({de, a, sfx, vol = 0.5, pop = 0.12, children}) => (
  <Sequence from={de} durationInFrames={Math.max(1, a - de)}>
    {sfx && <Audio src={staticFile(`sfx/${sfx}.wav`)} volume={vol} />}
    <PopIn fuerza={pop}>{children}</PopIn>
  </Sequence>
);
export const PopIn: React.FC<{fuerza: number; children: React.ReactNode}> = ({fuerza, children}) => {
  const f = useCurrentFrame();
  return <AbsoluteFill style={{transform: `scale(${interpolate(f, [0, 8], [1 + fuerza, 1], {...cl, easing: Easing.out(Easing.cubic)})})`}}>{children}</AbsoluteFill>;
};
export const Voces: React.FC<{pre: string}> = ({pre}) => (
  <>{ORDEN.map((id) => <Sequence key={'v' + id} from={s2f(T.E[id].de + 0.03)} layout="none"><Audio src={staticFile(`voz/${pre}/${id}.mp3`)} /></Sequence>)}</>
);
/* cifra de contador: rueda de a hasta b */
export const Rueda: React.FC<{de: number; a: number; d: number; n?: number; fmt?: (x: number) => string}> = ({de, a, d, n = 20, fmt = (x) => String(Math.round(x))}) => {
  const f = useCurrentFrame();
  return <>{fmt(interpolate(f, [d, d + n], [de, a], {...cl, easing: Easing.out(Easing.cubic)}))}</>;
};
/* ruido de cuadro cuantizado (stop motion): valor que cambia cada `paso` cuadros */
export const q = (f: number, paso = 3) => Math.floor(f / paso) * paso;
