import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, interpolate, Easing} from 'remotion';
import {F} from './lib';
import {V, T, DUR_HAM, ORDEN, g, c, len, FIN, Esc, Beat, Snd, Voces, Pie, q, sp, cl, s2f} from './hamlib';

/* VERSIÓN 1 · MAQUETA: miniaturas de plastilina sobre una mesa, cámara macro con desenfoque tilt-shift,
   movimiento "a saltos" (10 fps, como stop-motion) y bordes que hierven; cámara suave siempre en movimiento.
   Referencias: investigacion/estilos-ham.md. Colores saturados: mostaza, tomate, lechuga, celeste, rosa. */
export {DUR_HAM};
const K = {
  mostaza: ['#ffe27a', '#ffb800', '#c97f00'], tomate: ['#ff9a86', '#ff3b2f', '#b81410'], lechuga: ['#c4f58a', '#4cc93a', '#23891c'],
  queso: ['#fff394', '#ffd000', '#d99a00'], pan: ['#ffc98a', '#f08a2e', '#b3560f'], carne: ['#b57e66', '#6b3a28', '#3e1d12'],
  celeste: ['#c4f1ff', '#4cc9f0', '#1d8fb8'], rosa: ['#ffc9ec', '#ff5cb8', '#c01f84'], blanco: ['#ffffff', '#f4eee8', '#cfc6bd'], violeta: ['#d9c2ff', '#8e5cf7', '#5a2fb8'],
};
const ClayDefs: React.FC<{seed: number}> = ({seed}) => (
  <svg width="0" height="0" style={{position: 'absolute'}}>
    <defs>
      {Object.entries(K).map(([n, [a, b, d]]) => (
        <radialGradient key={n} id={'c-' + n} cx="34%" cy="28%" r="85%"><stop offset="0" stopColor={a} /><stop offset=".5" stopColor={b} /><stop offset="1" stopColor={d} /></radialGradient>
      ))}
      <filter id="arcilla" x="-5%" y="-5%" width="110%" height="110%">
        <feTurbulence type="fractalNoise" baseFrequency="0.018" numOctaves="2" seed={seed} result="n" />
        <feDisplacementMap in="SourceGraphic" in2="n" scale="9" xChannelSelector="R" yChannelSelector="G" result="d" />
        <feTurbulence type="fractalNoise" baseFrequency="0.55" numOctaves="2" seed="4" result="gr" />
        <feDiffuseLighting in="gr" surfaceScale="1.4" lightingColor="#ffffff" result="li"><feDistantLight azimuth="225" elevation="62" /></feDiffuseLighting>
        <feComposite in="li" in2="d" operator="in" result="lc" />
        <feBlend in="d" in2="lc" mode="multiply" />
      </filter>
    </defs>
  </svg>
);
const gr = (n: keyof typeof K) => `url(#c-${n})`;
const Huella: React.FC<{x: number; y: number}> = ({x, y}) => <ellipse cx={x} cy={y} rx="22" ry="14" fill="none" stroke="#00000018" strokeWidth="4" />;

/* ---------- sprites de arcilla ---------- */
const Burger: React.FC<{k?: number; w?: number; hide?: string[]}> = ({k = 0, w = 560, hide = []}) => {
  const f = q(useCurrentFrame()); const s = Math.sin(f / 5) * 1.5;
  const L = (i: number) => -k * 78 * i; /* separación de capas */
  return (
    <svg width={w} height={w * 0.95} viewBox="0 0 600 570" style={{overflow: 'visible', transform: `rotate(${s}deg)`}}>
      {!hide.includes('pan2') && <g transform={`translate(0 ${-L(-1) * 0})`}><rect x="70" y="440" width="460" height="86" rx="43" fill={gr('pan')} /><Huella x={200} y={485} /></g>}
      {!hide.includes('carne') && <g transform={`translate(0 ${L(1)})`}><rect x="50" y="368" width="500" height="84" rx="42" fill={gr('carne')} /><Huella x={380} y={410} /></g>}
      {!hide.includes('queso') && <g transform={`translate(0 ${L(2)})`}><path d="M60 330 H540 L500 352 L450 405 L400 352 L300 352 L240 420 L190 352 L100 352 Z" fill={gr('queso')} /></g>}
      {!hide.includes('salsa') && <g transform={`translate(0 ${L(3)})`}><path d="M70 300 Q110 340 160 300 Q210 346 260 300 Q310 340 360 300 Q410 346 460 300 Q500 336 530 300 L530 330 L70 330 Z" fill={gr('lechuga')} /><ellipse cx="300" cy="320" rx="180" ry="26" fill={gr('tomate')} /></g>}
      {!hide.includes('pan') && <g transform={`translate(0 ${L(4)})`}><path d="M50 290 C50 120 150 40 300 40 C450 40 550 120 550 290 Q550 312 520 312 H80 Q50 312 50 290 Z" fill={gr('pan')} />{[[200, 120, -20], [300, 90, 8], [390, 130, 25], [250, 190, 12], [350, 200, -12], [150, 220, -25], [450, 220, 20]].map(([x, y, r], i) => <ellipse key={i} cx={x} cy={y} rx="18" ry="9" transform={`rotate(${r} ${x} ${y})`} fill={gr('blanco')} />)}<Huella x={440} y={160} /></g>}
    </svg>
  );
};
const Persona: React.FC<{cam?: boolean; w?: number; cansado?: boolean}> = ({cam = true, w = 300, cansado}) => {
  const f = q(useCurrentFrame()); const a = cam ? Math.sin(f / 2.2) * 26 : 0; const bob = cam ? Math.abs(Math.sin(f / 2.2)) * -12 : 0;
  return (
    <svg width={w} height={w * 1.5} viewBox="0 0 200 300" style={{overflow: 'visible', transform: `translateY(${bob}px) rotate(${cansado ? 6 : 0}deg)`}}>
      <ellipse cx="100" cy="292" rx="70" ry="10" fill="#00000026" />
      <path d={`M85 200 L${75 + a} 285 M115 200 L${125 - a} 285`} stroke={gr('violeta')} strokeWidth="30" strokeLinecap="round" fill="none" />
      <path d={`M60 120 L${40 - a * 0.6} 190 M140 120 L${160 + a * 0.6} 190`} stroke={gr('rosa')} strokeWidth="24" strokeLinecap="round" fill="none" />
      <rect x="55" y="95" width="90" height="125" rx="45" fill={gr('rosa')} />
      <circle cx="100" cy="62" r="46" fill={gr('mostaza')} /><circle cx="84" cy="58" r="5" fill="#3e1d12" /><circle cx="116" cy="58" r="5" fill="#3e1d12" />
      {cansado ? <path d="M82 84 Q100 70 118 84" stroke="#3e1d12" strokeWidth="5" fill="none" strokeLinecap="round" /> : <path d="M84 76 Q100 92 116 76" stroke="#3e1d12" strokeWidth="5" fill="none" strokeLinecap="round" />}
      {cansado && <path d="M150 40 q8 14 0 22 q-8 -8 0 -22" fill={gr('celeste')} />}
    </svg>
  );
};
const Reloj: React.FC<{w?: number; ang?: number; min?: number}> = ({w = 420, ang, min}) => {
  const f = q(useCurrentFrame()); const m = ang ?? f * 14; const h = m / 12;
  return (
    <svg width={w} height={w} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      <rect x="170" y="0" width="60" height="40" rx="14" fill={gr('mostaza')} />
      <circle cx="200" cy="215" r="170" fill={gr('rosa')} /><circle cx="200" cy="215" r="130" fill={gr('blanco')} />
      {new Array(12).fill(0).map((_, i) => <rect key={i} x="194" y="96" width="12" height="26" rx="6" fill="#3e1d12" transform={`rotate(${i * 30} 200 215)`} />)}
      <rect x="192" y="120" width="16" height="100" rx="8" fill="#3e1d12" transform={`rotate(${m} 200 215)`} />
      <rect x="190" y="150" width="20" height="70" rx="10" fill={gr('tomate')} transform={`rotate(${h} 200 215)`} />
      <circle cx="200" cy="215" r="16" fill="#3e1d12" />
    </svg>
  );
};
const Llama: React.FC<{w?: number}> = ({w = 260}) => {
  const f = q(useCurrentFrame()); const s = 1 + Math.sin(f / 2) * 0.06;
  return (
    <svg width={w} height={w * 1.3} viewBox="0 0 200 260" style={{overflow: 'visible', transform: `scale(${s})`, transformOrigin: '50% 100%'}}>
      <path d="M100 8 C130 70 190 100 180 170 C172 232 130 252 100 252 C60 252 18 228 22 168 C26 120 66 90 80 50 C90 70 96 40 100 8 Z" fill={gr('tomate')} />
      <path d="M100 100 C120 140 150 160 142 200 C136 236 112 244 100 244 C80 244 56 228 60 196 C64 168 94 150 100 100 Z" fill={gr('mostaza')} />
    </svg>
  );
};
const Ficha: React.FC<{txt: string; col: keyof typeof K; w?: number; size?: number; rot?: number}> = ({txt, col, w = 330, size = 130, rot = 0}) => (
  <div style={{width: w, height: w * 0.75, borderRadius: 70, background: `radial-gradient(circle at 34% 26%, ${K[col][0]}, ${K[col][1]} 55%, ${K[col][2]})`, display: 'grid', placeItems: 'center', fontFamily: F.titulo, fontSize: size, color: '#fff', textShadow: '0 8px 0 #00000030', transform: `rotate(${rot}deg)`, boxShadow: '0 26px 30px #00000033'}}>{txt}</div>
);
const Numero: React.FC<{txt: string; size: number; col?: keyof typeof K}> = ({txt, size, col = 'mostaza'}) => (
  <div style={{fontFamily: F.titulo, fontSize: size, lineHeight: 1, color: K[col][1], WebkitTextStroke: `${size * 0.05}px ${K[col][0]}`, paintOrder: 'stroke fill', textShadow: `0 ${size * 0.06}px 0 ${K[col][2]}, 0 ${size * 0.14}px ${size * 0.1}px #00000044`, letterSpacing: '.02em'}}>{txt}</div>
);
const Entra: React.FC<{d: number; x: number; y: number; y0?: number; rot?: number; esc?: number; children: React.ReactNode}> = ({d, x, y, y0 = -700, rot = 0, esc = 1, children}) => {
  const f = q(useCurrentFrame()); const k = sp(f, d - 6, 9, 0.55);
  return <div style={{position: 'absolute', left: x, top: y + (1 - k) * y0, transform: `translate(-50%, -50%) scale(${esc * (0.55 + 0.45 * k)}) rotate(${rot + (1 - k) * 14}deg)`, opacity: Math.min(1, k * 3)}}>{children}</div>;
};
const Mesa: React.FC = () => {
  const f = useCurrentFrame();
  return (<>
    <AbsoluteFill style={{background: 'linear-gradient(#ffd6a5 0%, #ffb3c7 45%, #ffb3c7 100%)'}} />
    <div style={{position: 'absolute', left: -600, right: -600, top: 1040, height: 2200, background: '#2db7e6', transform: 'perspective(1100px) rotateX(58deg)', transformOrigin: '50% 0', backgroundImage: 'linear-gradient(#ffffff55 3px, transparent 3px), linear-gradient(90deg, #ffffff55 3px, transparent 3px)', backgroundSize: '140px 140px', backgroundPosition: `${-f * 2}px ${f * 5}px`}} />
    {[[90, 960, 'tomate', 120], [940, 990, 'lechuga', 150], [520, 1020, 'mostaza', 90]].map(([x, y, col, r], i) => <div key={i} style={{position: 'absolute', left: Number(x), top: Number(y), width: Number(r), height: Number(r), borderRadius: '50%', background: gr0(col as keyof typeof K), boxShadow: '0 18px 20px #00000030'}} />)}
  </>);
};
const gr0 = (n: keyof typeof K) => `radial-gradient(circle at 34% 28%, ${K[n][0]}, ${K[n][1]} 55%, ${K[n][2]})`;

/* camino: losas de plastilina que se alargan hacia el horizonte */
const COL_C: (keyof typeof K)[] = ['pan', 'carne', 'queso', 'lechuga', 'tomate'];
const Camino: React.FC<{n: number; d: number; paso?: number; x?: number; y?: number}> = ({n, d, paso = 5, x = 540, y = 1500}) => {
  const f = q(useCurrentFrame());
  return (<>{new Array(n).fill(0).map((_, i) => {
    const k = sp(f, d + i * paso, 10, 0.5); const esc = 1 - i * 0.12; const yy = y - i * 150 * (1 - i * 0.03);
    return <div key={i} style={{position: 'absolute', left: x, top: yy - (1 - k) * 220, transform: `translate(-50%, -50%) scale(${Math.max(0.2, esc) * k})`, width: 640, height: 120, borderRadius: 60, background: gr0(COL_C[i % 5]), boxShadow: '0 20px 24px #00000033', opacity: Math.min(1, k * 2)}} />;
  })}</>);
};
const Confeti: React.FC<{d: number}> = ({d}) => {
  const f = q(useCurrentFrame()); const t = f - d; if (t < 0) return null;
  return (<>{new Array(22).fill(0).map((_, i) => {
    const a = (i / 22) * Math.PI * 2 + i; const v = 14 + (i % 5) * 7; const x = 540 + Math.cos(a) * v * t * 0.9; const y = 900 + Math.sin(a) * v * t * 0.6 + 0.9 * t * t;
    const col = (['tomate', 'mostaza', 'lechuga', 'celeste', 'rosa', 'violeta'] as (keyof typeof K)[])[i % 6];
    return <div key={i} style={{position: 'absolute', left: x, top: y, width: 44 + (i % 3) * 16, height: 44 + (i % 3) * 16, borderRadius: '50%', background: gr0(col), opacity: Math.max(0, 1 - t / 40)}} />;
  })}</>);
};

/* cámara macro: empuje suave + deriva; golpes de zoom en cada cifra */
const Cam: React.FC<{golpes: number[]; children: React.ReactNode}> = ({golpes, children}) => {
  const f = useCurrentFrame();
  const p = golpes.reduce((a, b) => (f >= b ? a + Math.exp(-(f - b) / 6) : a), 0);
  const z = 1.1 + 0.05 * Math.sin(f / 52) + 0.07 * p; const x = Math.sin(f / 31) * 22 + Math.sin(f * 2.3) * p * 6; const y = Math.cos(f / 37) * 18 - f * 0.02;
  return <AbsoluteFill style={{transform: `translate(${x}px, ${y}px) rotate(${Math.sin(f / 61) * 1.4}deg) scale(${z})`}}>{children}</AbsoluteFill>;
};
const TiltShift: React.FC = () => (<>
  <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 560, backdropFilter: 'blur(16px)', WebkitMaskImage: 'linear-gradient(#000 20%, transparent)', maskImage: 'linear-gradient(#000 20%, transparent)'}} />
  <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 520, backdropFilter: 'blur(18px)', WebkitMaskImage: 'linear-gradient(transparent, #000 80%)', maskImage: 'linear-gradient(transparent, #000 80%)'}} />
</>);
const Chip: React.FC<{hasta: number; fin: number}> = ({hasta, fin}) => {
  const f = useCurrentFrame(); if (f > fin) return null;
  const res = f >= hasta; const golpe = res ? interpolate(f, [hasta, hasta + 9], [1.4, 1], {...cl, easing: Easing.out(Easing.back(2))}) : 1 + Math.max(0, Math.sin(f / 5)) * 0.04;
  return (
    <div style={{position: 'absolute', top: 360, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
      <div style={{transform: `scale(${Math.min(1, sp(f, -10, 10, 0.5)) * golpe}) rotate(-2deg)`, background: res ? gr0('lechuga') : gr0('violeta'), color: '#fff', fontFamily: F.titulo, fontSize: 64, letterSpacing: '.04em', padding: '8px 40px', borderRadius: 60, textShadow: '0 5px 0 #00000033', boxShadow: '0 16px 22px #00000044'}}>{res ? '8 KM' : '¿??? KM'}</div>
    </div>
  );
};

const SUB = {top: 190, font: F.titulo, size: 104, color: '#fff', shadow: '0 7px 0 #0000003a, 0 14px 28px #0000004a', claveBg: '#3e1d12', claveColor: '#ffe27a', upper: true, radio: 30};
const X = 540;
export const HamMaqueta: React.FC = () => {
  const f0 = useCurrentFrame();
  const golpes = [c('calorias', 'quinientas'), c('persona', 'setenta'), c('persona', 'Cada'), c('capas', 'desarma'), c('tiempo', 'hora'), c('revela', 'ocho')].map((cc, i) => s2f(T.E[['calorias', 'persona', 'persona', 'capas', 'tiempo', 'revela'][i]].de) + cc);
  const gl = 0;
  const tRev = g('revela', 'ocho');
  return (
    <AbsoluteFill style={{background: '#ffd6a5'}}>
      <ClayDefs seed={1 + (Math.floor(f0 / 3) % 6)} />
      <Audio src={staticFile('sfx/ham-cama-maqueta.wav')} volume={0.22} loop />
      <Cam golpes={golpes}>
        <AbsoluteFill style={{filter: 'url(#arcilla)'}}>
          <Mesa />
          {/* 1 · gancho */}
          <Sequence from={s2f(T.E.gancho.de)} durationInFrames={len('gancho')}>
            <Beat de={0} a={c('gancho', 'Eso')} pop={0.25}><Entra d={0} x={X} y={1080} y0={-900}><Burger w={640} /></Entra></Beat>
            <Beat de={c('gancho', 'Eso')} a={c('gancho', 'Quemarla')} sfx="ham-pop" pop={0.2}><Entra d={0} x={X} y={1000} y0={-800}><Reloj w={640} /></Entra><Entra d={6} x={300} y={1330} y0={400} rot={-8}><Ficha txt="5 MIN" col="celeste" w={400} size={150} /></Entra></Beat>
            <Beat de={c('gancho', 'Quemarla')} a={FIN} sfx="ham-squish" vol={0.6} pop={0.2}><Entra d={0} x={X - 120} y={1130} y0={-700}><Burger w={460} /></Entra><Entra d={4} x={X + 250} y={1200} y0={500} rot={10}><Llama w={300} /></Entra></Beat>
          </Sequence>
          {/* 2 · calorías */}
          <Sequence from={s2f(T.E.calorias.de)} durationInFrames={len('calorias')}>
            <Beat de={0} a={c('calorias', 'quinientas')} pop={0.15}><Entra d={0} x={X} y={1220} y0={-900}><Burger w={560} /></Entra></Beat>
            <Beat de={c('calorias', 'quinientas')} a={c('calorias', 'Cada')} sfx="ham-squish" vol={0.7} pop={0.25}><Entra d={0} x={X} y={1000} y0={-1000} esc={1}><Numero txt="580" size={430} /></Entra><Entra d={5} x={X} y={1400} y0={400}><Ficha txt="KCAL" col="tomate" w={380} size={120} rot={-4} /></Entra><Entra d={9} x={170} y={1300} y0={300}><Llama w={250} /></Entra></Beat>
            <Beat de={c('calorias', 'Cada')} a={FIN} sfx="ham-madera" vol={0.5} pop={0.18}>
              {[[200, 1100, 0.7, -10], [540, 1000, 1, 0], [880, 1120, 0.78, 12]].map(([x, y, e, r], i) => <Entra key={i} d={i * 5} x={x} y={y} y0={-700} esc={e} rot={r}><Burger w={400} /></Entra>)}
              <Entra d={16} x={X} y={1500} y0={300}><Ficha txt="≈580" col="mostaza" w={420} size={130} /></Entra>
            </Beat>
          </Sequence>
          {/* 3 · regla */}
          <Sequence from={s2f(T.E.regla.de)} durationInFrames={len('regla')}>
            <Beat de={0} a={c('regla', 'caloría')} pop={0.2}><Entra d={0} x={X} y={1150} y0={600}><Persona w={380} /></Entra></Beat>
            <Beat de={c('regla', 'caloría')} a={c('regla', 'kilo')} sfx="ham-pop" pop={0.3}><Entra d={0} x={X} y={1100} y0={-800}><Llama w={380} /></Entra><Entra d={5} x={X} y={1480} y0={300}><Ficha txt="1 KCAL" col="tomate" w={430} size={130} /></Entra></Beat>
            <Beat de={c('regla', 'kilo')} a={c('regla', 'kilómetro')} sfx="ham-madera" pop={0.3}>
              <Entra d={0} x={X} y={1150} y0={-900}><svg width="420" height="420" viewBox="0 0 400 400"><path d="M110 130 Q200 -10 290 130" stroke={gr('carne')} strokeWidth="38" fill="none" strokeLinecap="round" /><path d="M60 360 L100 150 H300 L340 360 Z" fill={gr('celeste')} /><text x="200" y="300" textAnchor="middle" fontFamily={F.titulo} fontSize="110" fill="#fff">KG</text></svg></Entra>
              <Entra d={6} x={X} y={1540} y0={300}><Ficha txt="× KILO" col="celeste" w={430} size={110} /></Entra>
            </Beat>
            <Beat de={c('regla', 'kilómetro')} a={FIN} sfx="ham-squish" vol={0.5} pop={0.3}>
              <Camino n={5} d={0} paso={3} y={1560} />
              <Entra d={4} x={X} y={1040} y0={-900}><svg width="440" height="520" viewBox="0 0 440 520"><rect x="195" y="170" width="50" height="340" rx="20" fill={gr('carne')} /><rect x="30" y="20" width="380" height="200" rx="46" fill={gr('mostaza')} /><text x="220" y="165" textAnchor="middle" fontFamily={F.titulo} fontSize="130" fill="#3e1d12">1 KM</text></svg></Entra>
            </Beat>
          </Sequence>
          {/* 4 · persona */}
          <Sequence from={s2f(T.E.persona.de)} durationInFrames={len('persona')}>
            <Beat de={0} a={c('persona', 'setenta')} pop={0.2}><Entra d={0} x={X} y={1180} y0={600}><Persona w={420} cam={false} /></Entra></Beat>
            <Beat de={c('persona', 'setenta')} a={c('persona', 'Cada')} sfx="ham-squish" vol={0.6} pop={0.2}>
              <Entra d={0} x={X} y={1230} y0={500}><Persona w={380} cam={false} /></Entra>
              <Entra d={2} x={X} y={1620} y0={400}><div style={{width: 720, height: 240, borderRadius: 60, background: gr0('blanco'), boxShadow: '0 24px 28px #00000040', display: 'grid', placeItems: 'center', fontFamily: F.titulo, fontSize: 170, color: '#3e1d12'}}><Rueda70 /></div></Entra>
            </Beat>
            <Beat de={c('persona', 'Cada')} a={c('persona', 'unas') } sfx="ham-pop" pop={0.15}><Camino n={4} d={0} paso={3} y={1560} /><Entra d={0} x={X} y={1300} y0={300}><Persona w={400} /></Entra></Beat>
            <Beat de={c('persona', 'unas')} a={FIN} sfx="ham-squish" vol={0.6} pop={0.25}><Camino n={4} d={-30} y={1560} /><Entra d={0} x={X - 230} y={1280} y0={300}><Persona w={340} /></Entra><Entra d={4} x={X + 200} y={1090} y0={-800}><Llama w={330} /></Entra><Entra d={8} x={X + 200} y={1470} y0={300}><Ficha txt="70" col="tomate" w={330} size={170} /></Entra></Beat>
          </Sequence>
          {/* 5 · capas */}
          <Sequence from={s2f(T.E.capas.de)} durationInFrames={len('capas')}>
            <Beat de={0} a={c('capas', 'pan,')} sfx="ham-pop" pop={0.2}><CapasExp d={0} y={1100} /></Beat>
            {(['pan', 'carne', 'queso', 'salsa'] as const).map((n, i) => {
              const ini = c('capas', ['pan,', 'carne,', 'queso,', 'salsa.'][i]); const fin = i < 3 ? c('capas', ['carne,', 'queso,', 'salsa.'][i]) : c('capas', 'Cada');
              return <Beat key={n} de={ini} a={fin} sfx="ham-madera" vol={0.5} pop={0.16}><CapasExp d={-99} y={1100} resalta={i} /><Camino n={i + 1} d={0} paso={4} y={1600} /></Beat>;
            })}
            <Beat de={c('capas', 'Cada')} a={FIN} sfx="ham-squish" vol={0.6} pop={0.12}><Camino n={5} d={0} paso={3} y={1560} /><Entra d={-6} x={X} y={1190} y0={400}><Persona w={330} /></Entra></Beat>
          </Sequence>
          {/* 6 · tiempo */}
          <Sequence from={s2f(T.E.tiempo.de)} durationInFrames={len('tiempo')}>
            <Beat de={0} a={c('tiempo', 'hora')} pop={0.2}><Camino n={5} d={-30} y={1580} /><Entra d={0} x={X} y={1000} y0={-900}><Reloj w={620} /></Entra></Beat>
            <Beat de={c('tiempo', 'hora')} a={c('tiempo', 'todavía')} sfx="ham-squish" vol={0.55} pop={0.25}><Camino n={5} d={-30} y={1580} /><Entra d={0} x={X} y={1000} y0={-500}><Reloj w={620} ang={540} /></Entra><Entra d={4} x={X} y={1480} y0={300}><Ficha txt="1 H 30" col="celeste" w={470} size={140} /></Entra></Beat>
            <Beat de={c('tiempo', 'todavía')} a={FIN} sfx="ham-pop" pop={0.2}><Camino n={5} d={-30} y={1580} /><Entra d={0} x={X - 200} y={1250} y0={300}><Persona w={350} cansado cam={false} /></Entra><Entra d={5} x={X + 230} y={1090} y0={-800}><Ficha txt="?" col="rosa" w={330} size={220} rot={8} /></Entra></Beat>
          </Sequence>
          {/* 7 · revela */}
          <Sequence from={s2f(T.E.revela.de)} durationInFrames={len('revela')}>
            <Beat de={0} a={c('revela', 'ocho')} pop={0.1}><Entra d={0} x={X} y={1060} y0={-900}><Ficha txt="¿???" col="violeta" w={640} size={240} /></Entra></Beat>
            <Beat de={c('revela', 'ocho')} a={c('revela', 'Casi')} sfx="ham-golpe" vol={0.9} pop={0.3}><Confeti d={0} /><Entra d={0} x={X} y={930} y0={-1200}><Numero txt="8" size={760} col="lechuga" /></Entra><Entra d={5} x={X} y={1450} y0={400}><Ficha txt="KILÓMETROS" col="mostaza" w={660} size={84} /></Entra></Beat>
            <Beat de={c('revela', 'Casi')} a={FIN} sfx="ham-pop" pop={0.15}><Entra d={-8} x={X - 50} y={900} y0={0}><Numero txt="8 KM" size={400} col="lechuga" /></Entra><Entra d={4} x={X - 220} y={1380} y0={300}><Reloj w={300} ang={520} /></Entra><Entra d={7} x={X + 190} y={1420} y0={300}><Ficha txt="2 H" col="celeste" w={380} size={160} /></Entra></Beat>
          </Sequence>
          {/* 8 · CTA */}
          <Sequence from={s2f(T.E.cta.de)} durationInFrames={len('cta')}>
            <Beat de={0} a={c('cta', 'Guárdalo')} pop={0.2}><Telefono d={0} boton={c('cta', 'FitCuenta')} /></Beat>
            <Beat de={c('cta', 'Guárdalo')} a={FIN} sfx="ham-pop" pop={0.3}><Telefono d={-30} boton={-30} /><Entra d={0} x={X + 270} y={880} y0={-600} rot={10}><Ficha txt="♥" col="rosa" w={250} size={150} /></Entra></Beat>
          </Sequence>
        </AbsoluteFill>
      </Cam>
      <TiltShift />
      <Chip hasta={s2f(tRev)} fin={s2f(T.E.revela.a)} />
      {ORDEN.map((id) => <Esc key={id} id={id} e={SUB} claves={['580', 'kcal', '70', 'kg', '8', 'km', '1', 'h', 'FitCuenta', 'hamburguesa', 'desarma', 'camino', 'falta', 'ocho']} />)}
      {ORDEN.slice(1).map((id) => <Snd key={id} f="whoosh" en={T.E[id].de - 0.08} vol={0.22} />)}
      <Snd f="ham-sub" en={tRev - 1.4} vol={0.5} />
      <Pie color="#3e1d12" font={F.mono} />
      <Voces pre="ham" />
    </AbsoluteFill>
  );
};
const Rueda70: React.FC = () => { const f = useCurrentFrame(); return <>{Math.round(interpolate(q(f), [0, 14], [0, 70], {...cl, easing: Easing.out(Easing.cubic)}))} KG</>; };
const CapasExp: React.FC<{d: number; y: number; resalta?: number}> = ({d, y, resalta = -1}) => {
  const f = q(useCurrentFrame()); const k = d === -99 ? 1 : interpolate(f, [d, d + 14], [0, 1], {...cl, easing: Easing.out(Easing.back(1.8))});
  const solo = ['pan', 'carne', 'queso', 'salsa'][resalta];
  void solo;
  /* las capas se acumulan: pan → +carne → +queso → +salsa (nunca queda una sola pieza suelta) */
  const hide = resalta >= 0 ? ['carne', 'queso', 'salsa'].slice(Math.max(0, resalta)) : [];
  return (
    <div style={{position: 'absolute', left: 540, top: y - (resalta >= 0 ? 170 : 0), transform: `translate(-50%, -50%) scale(${resalta >= 0 ? 1.2 : 1})`}}>
      <Burger w={560} k={resalta >= 0 ? 0 : k * 1.3} hide={hide} />
    </div>
  );
};
const Telefono: React.FC<{d: number; boton: number}> = ({boton}) => {
  const f = q(useCurrentFrame()); const k = sp(f, boton, 8, 0.4); const on = f >= boton;
  return (
    <div style={{position: 'absolute', left: 540, top: 1050, transform: `translate(-50%, -50%) rotate(${Math.sin(f / 6) * 2}deg)`, width: 560, height: 960, borderRadius: 110, background: gr0('blanco'), boxShadow: '0 40px 50px #00000044', padding: 40}}>
      <div style={{width: '100%', height: '100%', borderRadius: 80, background: gr0('celeste'), padding: '70px 36px', textAlign: 'center'}}>
        <div style={{fontFamily: F.titulo, fontSize: 84, color: '#fff', textShadow: '0 6px 0 #00000033'}}>FITCUENTA</div>
        <div style={{margin: '40px 0', borderRadius: 40, background: gr0('blanco'), padding: '30px 0', fontFamily: F.titulo, fontSize: 130, color: '#3e1d12'}}>580 → 8 KM</div>
        <div style={{borderRadius: 50, padding: '30px 0', fontFamily: F.titulo, fontSize: 80, color: '#fff', background: on ? gr0('lechuga') : gr0('tomate'), transform: `scale(${on ? 0.92 + k * 0.08 : 1})`}}>CALCULAR</div>
      </div>
    </div>
  );
};
