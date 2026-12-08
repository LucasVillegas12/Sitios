import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, interpolate, Easing} from 'remotion';
import {F} from './lib';
import {V, T, DUR_HAM, ORDEN, g, c, len, FIN, Esc, Snd, Voces, Pie, sp, cl, s2f} from './hamlib';

/* VERSIÓN 3 · NEÓN: una ciudad 3D de noche (CSS 3D: fachadas con ventanas, calle mojada con rejilla) por la que vuela la cámara;
   cada cifra es un cartel de neón con brillo en la calle. Cada escena avanza la cámara y las cifras se encienden con parpadeo en su palabra.
   Fondo azul tinta, magenta + cian + amarillo eléctrico. Sonido: chispazo de tubo, sub-bajo y whoosh de pasada. */
export {DUR_HAM};
const CY = '#27f3ff', MG = '#ff2fb4', AM = '#ffe629', VI = '#9a5cff', VE = '#3dff8a', NA = '#ff7a1a';
const SUB = {top: 175, font: F.titulo, size: 112, color: '#fff', shadow: `0 0 10px #fff, 0 0 30px ${CY}, 0 0 70px ${CY}`, claveBg: MG, claveColor: '#fff', upper: true, radio: 18};
const PER = 2500, ADV = 900, CAM_Y = 330;
/* distancia efectiva de un cartel: al corte se ve a ~0,5 de escala y al final de la escena a ~1,1 (nunca pasa la cámara ni se corta) */
const dzEf = (dz: number) => 750 + (dz - 700) * 0.4;
const glow = (col: string, k = 1) => `0 0 ${6 * k}px #fff, 0 0 ${22 * k}px ${col}, 0 0 ${52 * k}px ${col}, 0 0 ${110 * k}px ${col}`;

/* ---------- ciudad ---------- */
const HUES = [[MG, '#1a0830'], [CY, '#04152a'], [VI, '#12073a'], [AM, '#241406'], [CY, '#0a1030'], [MG, '#20062a']];
const ALTOS = [1500, 900, 2100, 1200, 1700, 1000, 2400, 1300];
const Fachada: React.FC<{x: number; z: number; h: number; hue: number; lado: number}> = ({x, z, h, hue, lado}) => {
  const [neon, base] = HUES[((hue % HUES.length) + HUES.length) % HUES.length];
  return (
    <div style={{position: 'absolute', left: 0, top: 0, width: PER / 5 - 40, height: h, transform: `translate3d(${x}px, ${CAM_Y - h}px, ${z}px) rotateY(90deg)`, transformOrigin: '0 0',
      background: `repeating-linear-gradient(90deg, transparent 0 36px, ${base} 36px 58px), repeating-linear-gradient(0deg, transparent 0 46px, ${base} 46px 70px), linear-gradient(0deg, ${neon}cc, ${neon}33 40%, ${neon}88 100%)`,
      borderTop: `8px solid ${neon}`, boxShadow: `0 -20px 80px ${neon}88`, backgroundColor: base}} />
  );
};
const Ciudad: React.FC<{cam: number}> = ({cam}) => {
  const j0 = Math.floor(cam / PER) - 1;
  const out: React.ReactNode[] = [];
  for (let j = j0; j <= j0 + 3; j++) for (let k = 0; k < 5; k++) for (const lado of [-1, 1]) {
    const id = j * 5 + k; const h = ALTOS[((id * 3 + (lado > 0 ? 2 : 0)) % ALTOS.length + ALTOS.length) % ALTOS.length];
    out.push(<Fachada key={`${j}-${k}-${lado}`} x={lado * 400} z={cam - (j * PER + k * (PER / 5))} h={h} hue={id + (lado > 0 ? 3 : 0)} lado={lado} />);
  }
  return <>{out}</>;
};
const Calle: React.FC<{cam: number; f: number}> = ({cam, f}) => {
  const paso = 200; const off = cam % paso;
  return (
    <div style={{position: 'absolute', left: -1000, top: 0, width: 2000, height: 7000, transform: `translate3d(0, ${CAM_Y}px, ${800 + off}px) rotateX(-90deg)`, transformOrigin: '0 0',
      background: `repeating-linear-gradient(0deg, ${MG}00 0 ${paso - 6}px, ${MG}cc ${paso - 6}px ${paso}px), repeating-linear-gradient(90deg, ${CY}00 0 194px, ${CY}77 194px 200px), linear-gradient(0deg, #1a0b3d, #05010f)`}} />
  );
};

/* ---------- carteles ---------- */
const CamCtx = React.createContext(0);
const flick = (t: number) => (t < 0 ? 0 : t < 12 ? [1, 0, 1, 0, 0, 1, 1, 0, 1, 1, 1, 1][t] : 1);
const Neon: React.FC<{d: number; x: number; y: number; dz: number; esc: number; col: string; size?: number; txt?: string; rot?: number; panel?: boolean; fin?: number; zoom?: number; children?: React.ReactNode}> = ({d, x, y, dz, esc, col, size = 260, txt, rot = 0, panel = false, fin, zoom = 1, children}) => {
  const f = useCurrentFrame(); const cam = React.useContext(CamCtx); const t = f - d; if (t < 0 || (fin !== undefined && f >= fin)) return null;
  const k = interpolate(t, [0, 10], [0.5, 1], {...cl, easing: Easing.out(Easing.back(2.4))}) * (1 + 0.012 * Math.sin(f / 3));
  const on = flick(t) * (0.92 + 0.08 * Math.sin(f * 1.7));
  return (
    <div style={{position: 'absolute', left: 0, top: 0, transform: `translate3d(${x}px, ${y}px, ${cam - (ADV * esc + dzEf(dz))}px) translate(-50%, -50%) rotateY(${rot}deg) scale(${k * zoom})`, opacity: on, whiteSpace: 'nowrap',
      ...(panel ? {border: `12px solid ${col}`, borderRadius: 40, background: '#0a0414d9', padding: '10px 50px', boxShadow: `0 0 30px ${col}, 0 0 90px ${col}aa, inset 0 0 40px ${col}66`} : {})}}>
      {txt && <div style={{fontFamily: F.titulo, fontSize: size, lineHeight: 1.05, color: '#fff', textShadow: glow(col), letterSpacing: '.03em'}}>{txt}</div>}
      {children}
    </div>
  );
};
const Contorno: React.FC<{d: number; n?: number; col: string; w: number}> = ({d, n = 1, col, w}) => {
  const f = useCurrentFrame(); const k = interpolate(f, [d, d + 22], [0, 1], cl);
  const caps = [`M70 250 Q70 80 300 70 Q530 80 530 250 Z`, `M60 290 H540 L500 330 H100 Z`, `M70 370 H530 V420 Q300 450 70 420 Z`];
  return (
    <svg width="600" height="500" viewBox="0 0 600 500" style={{filter: `drop-shadow(0 0 10px ${col}) drop-shadow(0 0 30px ${col})`, overflow: 'visible'}}>
      {caps.map((p, i) => <path key={i} d={p} fill="none" stroke={i === 1 ? AM : col} strokeWidth="14" strokeLinejoin="round" strokeDasharray="1600" strokeDashoffset={1600 * (1 - Math.min(1, Math.max(0, k * 1.6 - i * 0.3)))} />)}
    </svg>
  );
};
const Persona: React.FC<{col: string}> = ({col}) => {
  const f = useCurrentFrame(); const a = Math.sin(f / 3.5) * 24;
  return (
    <svg width="260" height="420" viewBox="0 0 200 330" style={{filter: `drop-shadow(0 0 10px ${col}) drop-shadow(0 0 30px ${col})`, overflow: 'visible'}}>
      <circle cx="100" cy="40" r="32" fill="none" stroke={col} strokeWidth="12" />
      <path d={`M100 76 V200 M100 100 L${50 - a * 0.5} 170 M100 100 L${150 + a * 0.5} 170 M100 200 L${60 + a} 310 M100 200 L${140 - a} 310`} fill="none" stroke={col} strokeWidth="14" strokeLinecap="round" />
    </svg>
  );
};
const Reloj: React.FC<{col: string; fijo?: boolean}> = ({col, fijo}) => {
  const f = useCurrentFrame(); const m = fijo ? 540 : f * 16;
  return (
    <svg width="460" height="460" viewBox="0 0 400 400" style={{filter: `drop-shadow(0 0 10px ${col}) drop-shadow(0 0 30px ${col})`, overflow: 'visible'}}>
      <circle cx="200" cy="200" r="170" fill="none" stroke={col} strokeWidth="16" />
      {new Array(12).fill(0).map((_, i) => <path key={i} d="M200 44 V70" stroke="#fff" strokeWidth="9" strokeLinecap="round" transform={`rotate(${i * 30} 200 200)`} />)}
      <path d="M200 200 V70" stroke="#fff" strokeWidth="12" strokeLinecap="round" transform={`rotate(${m} 200 200)`} />
      <path d="M200 200 V115" stroke={AM} strokeWidth="16" strokeLinecap="round" transform={`rotate(${m / 12} 200 200)`} />
    </svg>
  );
};
const Llama: React.FC<{col: string}> = ({col}) => {
  const f = useCurrentFrame(); const s = 1 + Math.sin(f / 2) * 0.05;
  return <svg width="240" height="300" viewBox="0 0 200 260" style={{filter: `drop-shadow(0 0 10px ${col}) drop-shadow(0 0 30px ${col})`, transform: `scale(${s})`, overflow: 'visible'}}><path d="M100 10 C130 70 185 100 178 168 C170 230 130 250 100 250 C60 250 20 228 24 168 C28 120 66 90 82 50 C90 70 96 40 100 10 Z" fill="none" stroke={col} strokeWidth="12" strokeLinejoin="round" /></svg>;
};
const Banda: React.FC<{d: number; y: number; col: string; w: number}> = ({d, y, col, w}) => {
  const f = useCurrentFrame(); const k = sp(f, d, 10, 0.5);
  return <div style={{height: 54, width: w * k, borderRadius: 30, background: '#fff', boxShadow: glow(col, 0.8), opacity: Math.min(1, k * 2)}} />;
};

const Lluvia: React.FC = () => {
  const f = useCurrentFrame();
  return (<AbsoluteFill style={{opacity: 0.55, pointerEvents: 'none'}}>{new Array(46).fill(0).map((_, i) => { const x = (i * 197) % 1200 - 60; const y = ((f * (38 + (i % 5) * 9) + i * 331) % 2100) - 100; return <div key={i} style={{position: 'absolute', left: x, top: y, width: 3, height: 70 + (i % 4) * 26, background: 'linear-gradient(#ffffff00, #bfeaff)', transform: 'rotate(12deg)'}} />; })}</AbsoluteFill>);
};
const Chip: React.FC<{hasta: number; fin: number}> = ({hasta, fin}) => {
  const f = useCurrentFrame(); if (f > fin) return null;
  const res = f >= hasta; const golpe = res ? interpolate(f, [hasta, hasta + 9], [1.45, 1], {...cl, easing: Easing.out(Easing.back(2))}) : 1 + Math.max(0, Math.sin(f / 5)) * 0.04;
  const col = res ? CY : MG;
  return (<div style={{position: 'absolute', top: 372, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
    <div style={{transform: `scale(${Math.min(1, sp(f, -10, 10, 0.5)) * golpe}) rotate(-2deg)`, background: '#0a0414cc', color: '#fff', border: `7px solid ${col}`, fontFamily: F.titulo, fontSize: 68, letterSpacing: '.05em', padding: '2px 40px', borderRadius: 50, textShadow: glow(col, 0.5), boxShadow: `0 0 30px ${col}, inset 0 0 24px ${col}77`}}>{res ? '8 KM' : '¿??? KM'}</div></div>);
};

export const HamNeon: React.FC = () => {
  const f = useCurrentFrame();
  const tRev = g('revela', 'ocho');
  /* cámara: avanza por la calle; al inicio de cada escena va más rápido (pasa "por dentro" del cartel anterior) */
  const idx = ORDEN.findIndex((id) => f < s2f(T.E[id].a)); const i = idx < 0 ? ORDEN.length - 1 : idx; const id = ORDEN[i];
  const u = Math.min(1, Math.max(0, (f - s2f(T.E[id].de)) / len(id)));
  const cam = ADV * i + ADV * (0.12 * u + 0.88 * (1 - (1 - u) * (1 - u)));
  const golpes = [['calorias', 'quinientas'], ['persona', 'setenta'], ['persona', 'unas'], ['tiempo', 'hora'], ['revela', 'ocho'], ['cta', 'FitCuenta']].map(([a, b]) => s2f(T.E[a].de) + c(a, b));
  const p = golpes.reduce((a, b) => (f >= b ? a + Math.exp(-(f - b) / 7) : a), 0);
  const rev = f >= s2f(tRev) ? Math.min(1, (f - s2f(tRev)) / 40) : 0; /* tras la revelación la cámara sube y gira */
  const roll = Math.sin(f / 44) * 2.2 + p * Math.sin(f * 2.4) * 1.5;
  const yaw = Math.sin(f / 71) * 5 + rev * 12;
  const subida = rev * 260 + Math.sin(f / 37) * 24;
  const S = (id2: string, cuerpo: React.ReactNode) => <Sequence key={id2} from={s2f(T.E[id2].de)} durationInFrames={len(id2)} layout="none">{cuerpo}</Sequence>;
  const es = (n: number) => n; /* escalón de escena */
  return (
    <AbsoluteFill style={{background: 'linear-gradient(#05010f 0%, #14052e 38%, #4a0a5e 52%, #12052a 56%, #05010f 100%)'}}>
      <Audio src={staticFile('sfx/ham-cama-neon.wav')} volume={0.24} loop />
      {/* resplandor del horizonte */}
      <AbsoluteFill style={{background: `radial-gradient(900px 500px at 50% 830px, ${MG}aa, transparent 70%), radial-gradient(700px 400px at 50% 830px, ${CY}55, transparent 70%)`, transform: `translateY(${-subida * 0.2}px)`}} />
      <div style={{position: 'absolute', inset: 0, perspective: 900, perspectiveOrigin: `50% ${44 - rev * 6}%`}}>
        <div style={{position: 'absolute', left: 540, top: 960, width: 0, height: 0, transformStyle: 'preserve-3d', transform: `translate3d(0, ${subida}px, ${p * 120}px) rotateZ(${roll}deg) rotateY(${yaw}deg) rotateX(${rev * 6}deg)`}}>
          <CamCtx.Provider value={cam}><Calle cam={cam} f={f} />
          <Ciudad cam={cam} />
          {S('gancho', <>
            <Neon d={-6} x={0} y={-90} dz={700} esc={es(0)} col={CY} size={300} txt="5 MIN" />
            <Neon d={c('gancho', 'hamburguesa')} x={200} y={120} dz={800} esc={es(0)} col={AM} rot={-14}><Contorno d={0} col={AM} w={600} /></Neon>
            <Neon d={c('gancho', 'Quemarla')} x={0} y={-90} dz={1300} esc={es(0)} col={MG} size={330} txt="¿???" />
          </>)}
          {S('calorias', <>
            <Neon d={-6} x={-230} y={140} dz={800} esc={es(1)} col={AM} rot={14}><Contorno d={-6} col={AM} w={600} /></Neon>
            <Neon d={c('calorias', 'quinientas')} x={0} y={-120} dz={1250} esc={es(1)} col={AM} size={440} txt="580" />
            <Neon d={c('calorias', 'calorías')} x={20} y={150} dz={1150} esc={es(1)} col={MG} size={140} txt="KCAL" />
            <Neon d={c('calorias', 'Cada')} x={260} y={70} dz={800} esc={es(1)} col={NA}><Llama col={NA} /></Neon>
          </>)}
          {S('regla', <>
            <Neon d={-6} x={-120} y={-190} dz={750} esc={es(2)} col={NA} size={190} txt="1 KCAL" panel rot={12} zoom={1.15} />
            <Neon d={c('regla', 'kilo')} x={150} y={-10} dz={950} esc={es(2)} col={CY} size={160} txt="× 1 KG" panel rot={-12} />
            <Neon d={c('regla', 'kilómetro')} x={0} y={200} dz={1450} esc={es(2)} col={VE} size={210} txt="× 1 KM" panel />
          </>)}
          {S('persona', <>
            <Neon d={-6} x={-230} y={40} dz={750} esc={es(3)} col={VI} rot={14} zoom={1.6}><Persona col={VI} /></Neon>
            <Neon d={c('persona', 'setenta')} x={60} y={-150} dz={1150} esc={es(3)} col={CY} size={250} txt="70 KG" />
            <Neon d={c('persona', 'unas')} x={0} y={120} dz={1400} esc={es(3)} col={MG} size={170} txt="70 KCAL" panel />
          </>)}
          {S('capas', <>
            <Neon d={-6} x={0} y={-60} dz={750} esc={es(4)} col={AM} zoom={1.5}><Contorno d={-6} col={AM} w={600} /></Neon>
            {['pan,', 'carne,', 'queso,', 'salsa.'].map((p2, k) => <Neon key={k} d={c('capas', p2)} x={(k % 2 ? 1 : -1) * 170} y={-250 + k * 105} dz={1100 + k * 60} esc={es(4)} col={[AM, NA, AM, MG][k]}><Banda d={0} y={0} col={[AM, NA, AM, MG][k]} w={340 - k * 20} /></Neon>)}
            <Neon d={c('capas', 'Cada')} x={0} y={140} dz={1350} esc={es(4)} col={CY} size={260} txt="→ KM" />
          </>)}
          {S('tiempo', <>
            <Neon d={-6} x={-150} y={-210} dz={800} esc={es(5)} col={CY} zoom={1.3}><Reloj col={CY} /></Neon>
            <Neon d={c('tiempo', 'hora')} x={150} y={10} dz={950} esc={es(5)} col={AM} size={170} txt="1 H 30" panel rot={-12} />
            <Neon d={c('tiempo', 'todavía')} x={0} y={290} dz={1500} esc={es(5)} col={MG} size={280} txt="¿???" />
          </>)}
          {S('revela', <>
            <Neon d={-6} x={0} y={-110} dz={900} esc={es(6)} col={MG} size={340} txt="¿???" fin={c('revela', 'ocho')} />
            <Neon d={c('revela', 'ocho')} x={0} y={-130} dz={1050} esc={es(6)} col={CY} size={700} txt="8" />
            <Neon d={c('revela', 'ocho') + 4} x={0} y={230} dz={1050} esc={es(6)} col={AM} size={260} txt="KM" />
            <Neon d={c('revela', 'Casi')} x={-200} y={-30} dz={700} esc={es(6)} col={VE} size={140} txt="≈ 2 H" panel rot={14} />
          </>)}
          {S('cta', <>
            <Neon d={-6} x={0} y={-130} dz={850} esc={es(7)} col={VE} size={165} txt="FITCUENTA" />
            <Neon d={c('cta', 'tuya')} x={0} y={110} dz={1100} esc={es(7)} col={MG} size={120} txt="CALCULAR" panel />
            <Neon d={c('cta', 'Guárdalo')} x={210} y={-300} dz={800} esc={es(7)} col={AM} size={200} txt="♥" rot={-14} />
          </>)}
          </CamCtx.Provider>
        </div>
      </div>
      <Lluvia />
      {/* destello al revelar y golpes */}
      {f >= s2f(tRev) && <AbsoluteFill style={{background: '#fff', opacity: interpolate(f, [s2f(tRev), s2f(tRev) + 7], [0.55, 0], cl), mixBlendMode: 'screen'}} />}
      <AbsoluteFill style={{boxShadow: 'inset 0 0 280px #000000cc'}} />
      <Chip hasta={s2f(tRev)} fin={s2f(T.E.revela.a)} />
      {ORDEN.map((id2) => <Esc key={id2} id={id2} e={SUB} claves={['580', '70', 'kg', 'kcal', '8', 'km', '1', 'h', 'FitCuenta', 'hamburguesa', 'ocho', 'desarma', 'camino', 'falta', 'tramo']} />)}
      {ORDEN.slice(1).map((id2) => <Snd key={id2} f="whoosh" en={T.E[id2].de - 0.1} vol={0.3} />)}
      {([['gancho', 'Eso'], ['calorias', 'quinientas'], ['regla', 'kilómetro'], ['persona', 'unas'], ['tiempo', 'todavía'], ['revela', 'Casi'], ['cta', 'FitCuenta']] as const).map(([a, b]) => <Snd key={a + b} f="ham-chispa" en={g(a, b)} vol={0.5} />)}
      <Snd f="ham-sub" en={tRev - 1.4} vol={0.6} /><Snd f="ham-golpe" en={tRev} vol={0.95} />
      <Pie color="#cfeaff" font={F.mono} />
      <Voces pre="ham" />
    </AbsoluteFill>
  );
};
