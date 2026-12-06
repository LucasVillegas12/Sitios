import React from 'react';
import {registerRoot, Composition, AbsoluteFill, Sequence, useCurrentFrame, interpolate, spring, useVideoConfig} from 'remotion';

export type Escena = {texto: string; numero?: string; segundos: number};
export type Guion = {gancho: string; escenas: Escena[]; cierre: string; fuente: string};

const FPS = 30;
const C = {bg: '#f2f2f7', card: '#fff', ink: '#000', mut: '#6e6e73', blue: '#0a84ff', green: '#30d158'};
const font = '-apple-system, "SF Pro Display", "Segoe UI", Roboto, sans-serif';

const Pop: React.FC<{children: React.ReactNode; delay?: number}> = ({children, delay = 0}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = spring({frame: f - delay, fps, config: {damping: 14}});
  return <div style={{transform: `scale(${0.85 + 0.15 * s}) translateY(${(1 - s) * 40}px)`, opacity: s}}>{children}</div>;
};

const Fito: React.FC = () => {
  const f = useCurrentFrame();
  const y = Math.sin(f / 12) * 6;
  return (
    <svg viewBox="16 0 188 150" width={170} style={{position: 'absolute', right: 60, bottom: 330, transform: `translateY(${y}px) rotate(${Math.sin(f / 20) * 3}deg)`}}>
      <rect x="106" y="16" width="8" height="30" rx="3" fill="#1b3550" />
      <circle cx="110" cy="14" r="12" fill="#2f8be6" />
      <rect x="20" y="72" width="22" height="62" rx="10" fill="#2f8be6" />
      <rect x="178" y="72" width="22" height="62" rx="10" fill="#2f8be6" />
      <rect x="36" y="44" width="148" height="96" rx="22" fill="#fbf4e8" />
      <circle cx="84" cy="90" r="25" fill="#0f2a44" />
      <circle cx="144" cy="90" r="25" fill="#0f2a44" />
      <circle cx="92" cy="81" r="8" fill="#fff" />
      <circle cx="152" cy="81" r="8" fill="#fff" />
    </svg>
  );
};

const Pantalla: React.FC<{texto: string; numero?: string; grande?: boolean}> = ({texto, numero, grande}) => (
  <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', padding: '300px 80px 380px', textAlign: 'center'}}>
    <Pop><div style={{fontSize: grande ? 104 : 76, fontWeight: 800, lineHeight: 1.08, letterSpacing: -2, color: C.ink}}>{texto}</div></Pop>
    {numero && <Pop delay={8}><div style={{marginTop: 50, fontSize: 150, fontWeight: 800, color: C.blue, fontVariantNumeric: 'tabular-nums'}}>{numero}</div></Pop>}
  </AbsoluteFill>
);

const Barra: React.FC<{total: number}> = ({total}) => {
  const f = useCurrentFrame();
  return <div style={{position: 'absolute', top: 0, left: 0, height: 12, background: C.blue, width: `${interpolate(f, [0, total], [0, 100])}%`}} />;
};

export const Video: React.FC<Guion> = (g) => {
  let at = 0;
  const gancho = 2 * FPS;
  const partes = [{texto: g.gancho, segundos: 2, grande: true} as Escena & {grande?: boolean}, ...g.escenas, {texto: g.cierre, segundos: 3}];
  const total = partes.reduce((s, p) => s + p.segundos * FPS, 0);
  return (
    <AbsoluteFill style={{background: C.bg, fontFamily: font}}>
      {partes.map((p, i) => {
        const from = at;
        at += p.segundos * FPS;
        return (
          <Sequence key={i} from={from} durationInFrames={p.segundos * FPS}>
            <Pantalla texto={p.texto} numero={p.numero} grande={i === 0} />
          </Sequence>
        );
      })}
      <Fito />
      <div style={{position: 'absolute', bottom: 250, left: 0, right: 0, textAlign: 'center', fontSize: 30, color: C.mut}}>{g.fuente}</div>
      <Barra total={total} />
      {gancho < 0 && null}
    </AbsoluteFill>
  );
};

const duracion = (g: Guion) => (2 + 3 + g.escenas.reduce((s, e) => s + e.segundos, 0)) * FPS;

const ejemplo: Guion = {gancho: 'Escena de ejemplo', escenas: [{texto: 'Texto', segundos: 2}], cierre: 'Cierre', fuente: ''};

registerRoot(() => (
  <Composition
    id="Video"
    component={Video as unknown as React.FC<Record<string, unknown>>}
    width={1080}
    height={1920}
    fps={FPS}
    durationInFrames={duracion(ejemplo)}
    defaultProps={ejemplo as unknown as Record<string, unknown>}
    calculateMetadata={({props}) => ({durationInFrames: duracion(props as unknown as Guion)})}
  />
));
