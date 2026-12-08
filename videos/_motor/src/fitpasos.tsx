import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, interpolate, Easing} from 'remotion';
import {F, s2f, SFX} from './lib';
import {FuenteCtx, sp} from './reel3d';
import {Numero, useFuente} from './noche';
import {B, usarPaleta, Cuarto, Personaje, PanelB} from './brasa';
import {VZ, Fus, tiempos, cuadro, seg, Escena, BucleFluido, Voces, Cortes, Formulario, cl} from './kit';
import voz from './voz-fpasos.json';

/* Reel FitCuenta v2 (2026-12-08): "10.000 pasos: ¿mito o verdad?". Guion: videos/guiones/2026-12-08-fit-10000-pasos.json
   Revisión que corrige: agentes/revision/fit-10000-pasos.md. Datos: manpo-kei (Yamasa, 1965); Ding et al., The Lancet Public Health 2025:
   7.000 pasos → 47 % menos riesgo de muerte que con 2.000 (57 estudios).
   Reglas: revelación al 80-85 %, CTA de 2 pedidos ≤ 3,5 s, "47 %" en UN bloque de subtítulo, el chip se transforma sin cuadro intermedio,
   cola final 0,4 s, ≤ 6 palabras en pantalla a la vez (subtítulo ≤ 3 + chip 2 + ≤ 1 cifra/palabra de apoyo; el resto son íconos). */
const V = voz as VZ;
const ORDEN = ['gancho', 'yo', 'origen', 'podometro', 'duda', 'estudio', 'riesgo', 'revela', 'cta'];
const T = tiempos(V, ORDEN, 0.4);
export const DUR_FPASOS = T.DUR;
const g = (id: string, p: string) => T.E[id].de + seg(V, id, p); /* segundo global de una palabra */
const c = (id: string, p: string) => cuadro(V, id, p); /* cuadro dentro de la escena */
const FIN = 9999;

const FUS: Fus = [
  {decir: 'cuarenta y siete por ciento', mostrar: '47 %'},
  {decir: 'mil novecientos sesenta y cinco', mostrar: '1965'},
  {decir: 'ocho mil cuatrocientos', mostrar: '8.400'},
  {decir: 'dos mil veinticinco', mostrar: '2025'},
  {decir: 'cincuenta y siete', mostrar: '57'},
  {decir: 'siete mil', mostrar: '7.000'},
  {decir: 'diez mil', mostrar: '10.000'},
  {decir: 'ocho mil', mostrar: '8.000'},
  {decir: 'cinco mil', mostrar: '5.000'},
  {decir: 'dos mil', mostrar: '2.000'},
];
const MAX = 3; /* palabras por bloque de subtítulo */

/* ---------- movimiento global: deriva + golpes de cámara en cada cifra ---------- */
const Camara: React.FC<{golpes: number[]; children: React.ReactNode}> = ({golpes, children}) => {
  const f = useCurrentFrame();
  const p = golpes.reduce((a, q) => (f >= q ? a + Math.exp(-(f - q) / 5) : a), 0);
  const z = 1 + 0.018 * Math.sin(f / 37) + 0.05 * p;
  const x = Math.sin(f / 23) * 8 + Math.sin(f * 2.1) * p * 7;
  const y = Math.cos(f / 29) * 6 + Math.cos(f * 2.7) * p * 7;
  return <AbsoluteFill style={{transform: `translate(${x}px, ${y}px) rotate(${Math.sin(f / 41) * 0.3}deg) scale(${z})`}}>{children}</AbsoluteFill>;
};

/* ---------- corte rápido dentro de una escena: entra con golpe de escala, ya visible en su primer cuadro ---------- */
const Pop: React.FC<{children: React.ReactNode; fuerza?: number}> = ({children, fuerza = 0.16}) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [0, 8], [1 + fuerza, 1], {...cl, easing: Easing.out(Easing.cubic)});
  return <AbsoluteFill style={{transform: `scale(${k})`}}>{children}</AbsoluteFill>;
};
const Beat: React.FC<{de: number; a: number; sfx?: 'pop' | 'stamp' | 'boom' | 'whoosh'; vol?: number; fuerza?: number; children: React.ReactNode}> = ({de, a, sfx, vol = 0.4, fuerza, children}) => (
  <Sequence from={de} durationInFrames={Math.max(1, a - de)}>
    {sfx && <Audio src={staticFile(`sfx/${sfx}.wav`)} volume={vol} />}
    <Pop fuerza={fuerza}>{children}</Pop>
  </Sequence>
);
const Ticks: React.FC<{de: number; n: number; paso?: number}> = ({de, n, paso = 3}) => (
  <>{new Array(Math.floor(n / paso)).fill(0).map((_, i) => <Sequence key={i} from={de + i * paso} durationInFrames={4} layout="none"><Audio src={staticFile('sfx/tick.wav')} volume={0.45} /></Sequence>)}</>
);

/* ---------- piezas ---------- */
const Gigante: React.FC<{txt: string; top: number; size?: number; color?: string; glitch?: number; tacha?: number; sombra?: boolean}> = ({txt, top, size = 250, color = '#fff', glitch = 0, tacha, sombra = true}) => {
  const f = useCurrentFrame();
  const j = glitch ? Math.sin(f * 3.7) * glitch : 0;
  const base: React.CSSProperties = {position: 'absolute', left: 0, right: 0, top, textAlign: 'center', fontFamily: F.texto, fontWeight: 900, fontSize: size, lineHeight: 1, letterSpacing: '-.03em', whiteSpace: 'nowrap'};
  const t = tacha === undefined ? 0 : interpolate(f, [tacha, tacha + 7], [0, 1], cl);
  return (<>
    {glitch > 0 && <div style={{...base, color: B.resalta, transform: `translateX(${-j * 2}px)`, mixBlendMode: 'screen', opacity: 0.85}}>{txt}</div>}
    {glitch > 0 && <div style={{...base, color: B.naranja, transform: `translateX(${j * 2}px)`, mixBlendMode: 'screen', opacity: 0.85}}>{txt}</div>}
    <div style={{...base, color: t > 0.5 ? B.mut : color, textShadow: sombra ? `0 0 70px ${B.naranja}aa, 0 12px 40px rgba(0,0,0,.7)` : undefined, transform: `translateX(${j}px)`}}>{txt}</div>
    {tacha !== undefined && <svg width="1080" height="400" style={{position: 'absolute', left: 0, top: top - 40}}><path d="M110 270 L970 120" stroke={B.resalta} strokeWidth="26" strokeLinecap="round" strokeDasharray="900" strokeDashoffset={900 * (1 - t)} /><path d="M130 130 L950 290" stroke={B.naranja} strokeWidth="26" strokeLinecap="round" strokeDasharray="900" strokeDashoffset={900 * (1 - interpolate(f, [(tacha ?? 0) + 4, (tacha ?? 0) + 11], [0, 1], cl))} /></svg>}
  </>);
};

const Huella: React.FC<{x: number; y: number; izq: boolean; d: number}> = ({x, y, izq, d}) => {
  const f = useCurrentFrame(); const k = interpolate(f, [d, d + 5], [0, 1], cl);
  return (
    <g transform={`translate(${x} ${y}) rotate(${izq ? -12 : 12}) scale(${k})`} opacity={k}>
      <ellipse cx="0" cy="22" rx="20" ry="30" fill={B.naranja} />
      <ellipse cx="0" cy="-26" rx="17" ry="20" fill={B.naranja} />
      {[-18, -9, 0, 9, 18].map((dx, i) => <circle key={i} cx={dx * 0.9} cy={-50 - Math.abs(dx) * 0.25} r={5.5} fill={B.claro} />)}
    </g>
  );
};
const Huellas: React.FC<{d: number; n?: number; top?: number}> = ({d, n = 9, top = 640}) => (
  <svg width="1080" height="900" style={{position: 'absolute', left: 0, top}}>
    {new Array(n).fill(0).map((_, i) => <Huella key={i} x={i % 2 ? 640 : 440} y={820 - i * 88} izq={i % 2 === 0} d={d + i * 3} />)}
  </svg>
);

const Cartel: React.FC<{d: number}> = ({d}) => {
  const f = useCurrentFrame(); const k = sp(f, d, 9, 0.5);
  return (
    <svg width="1080" height="700" style={{position: 'absolute', left: 0, top: 960, transform: `scale(${0.5 + k * 0.5})`, transformOrigin: '540px 350px', opacity: Math.min(1, k * 2)}}>
      <rect x="215" y="40" width="650" height="360" rx="26" fill={B.panel} stroke={B.resalta} strokeWidth="10" />
      <rect x="250" y="76" width="580" height="288" rx="14" fill={B.naranja} />
      <path d="M330 120 H560 M330 190 H520 M330 260 H460" stroke="#fff" strokeWidth="26" strokeLinecap="round" opacity=".85" />
      <path d="M620 130 L740 220 L620 310 Z" fill="#fff" />
      <rect x="520" y="400" width="40" height="190" fill={B.linea} /><rect x="560" y="400" width="40" height="190" fill={B.linea2} />
    </svg>
  );
};

const Anillo: React.FC<{d: number; hasta: number; esc: number}> = ({d, hasta, esc}) => {
  const f = useCurrentFrame(); const k = interpolate(f, [d, hasta], [0, 0.84], {...cl, easing: Easing.out(Easing.cubic)});
  const r = 250, L = 2 * Math.PI * r; const falta = f >= hasta;
  const flash = falta ? (Math.floor((f - hasta) / 4) % 2) : 0;
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 560, display: 'flex', justifyContent: 'center', transform: `scale(${esc})`}}>
      <svg width="640" height="640" viewBox="0 0 640 640">
        <circle cx="320" cy="320" r={r} fill="none" stroke={B.linea2} strokeWidth="64" />
        <circle cx="320" cy="320" r={r} fill="none" stroke={B.naranja} strokeWidth="64" strokeLinecap="round" strokeDasharray={L} strokeDashoffset={L * (1 - k)} transform="rotate(-90 320 320)" style={{filter: `drop-shadow(0 0 22px ${B.naranja})`}} />
        {falta && <circle cx="320" cy="320" r={r} fill="none" stroke={flash ? B.resalta : B.oscuro} strokeWidth="64" strokeLinecap="butt" strokeDasharray={`${L * 0.16} ${L}`} strokeDashoffset={-L * 0.84} transform="rotate(-90 320 320)" />}
        <text x="320" y="352" textAnchor="middle" fontSize="116" fontWeight="900" fill="#fff" fontFamily={F.texto}>{Math.round((k / 0.84) * 8400).toLocaleString('es-AR')}</text>
      </svg>
    </div>
  );
};

const Lupa: React.FC = () => {
  const f = useCurrentFrame(); const x = Math.sin(f / 7) * 150, y = Math.cos(f / 5) * 90;
  return (
    <svg width="1080" height="900" style={{position: 'absolute', left: 0, top: 540}}>
      <g transform="translate(540 420)">
        <circle r="270" fill={B.panel} stroke={B.borde} strokeWidth="8" />
        <ellipse rx="110" ry="270" fill="none" stroke={B.linea} strokeWidth="6" /><ellipse rx="250" ry="270" fill="none" stroke={B.linea} strokeWidth="4" />
        <path d="M-270 0 H270 M-240 -120 H240 M-240 120 H240" stroke={B.linea} strokeWidth="5" />
        <circle cx="120" cy="-40" r="30" fill={B.naranja} />
        <g transform={`translate(${x} ${y}) rotate(-8)`}>
          <circle r="120" fill={`${B.resalta}22`} stroke={B.resalta} strokeWidth="18" />
          <path d="M86 86 L190 190" stroke={B.resalta} strokeWidth="30" strokeLinecap="round" />
        </g>
      </g>
    </svg>
  );
};
const Bandera: React.FC = () => (
  <svg width="1080" height="700" style={{position: 'absolute', left: 0, top: 640}}>
    <rect x="130" y="60" width="820" height="520" rx="22" fill="#fff" stroke={B.borde} strokeWidth="10" />
    <circle cx="540" cy="320" r="150" fill={B.naranja} />
  </svg>
);

const Aparato: React.FC<{d: number; hasta: number; top: number; esc?: number; tope?: number}> = ({d, hasta, top, esc = 1, tope = 10000}) => {
  const f = useCurrentFrame(); const n = Math.round(interpolate(f, [d, hasta], [0, tope], {...cl, easing: Easing.out(Easing.quad)}));
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top, display: 'flex', justifyContent: 'center', transform: `scale(${esc}) rotate(${Math.sin(f / 5) * 2.5}deg)`}}>
      <div style={{width: 560, height: 700, borderRadius: 120, background: `linear-gradient(160deg, ${B.claro}, ${B.naranja})`, padding: 54, boxShadow: `0 0 90px ${B.naranja}88, 0 30px 80px rgba(0,0,0,.6)`}}>
        <div style={{background: '#c9d6b8', borderRadius: 28, padding: '56px 22px', textAlign: 'right', fontFamily: 'monospace', fontSize: 116, fontWeight: 900, color: '#1d2a14'}}>{String(n).padStart(5, '0')}</div>
        <div style={{display: 'flex', justifyContent: 'center', gap: 34, marginTop: 70}}>{[0, 1, 2].map((i) => <div key={i} style={{width: 90, height: 90, borderRadius: 45, background: i === 1 ? B.resalta : '#ffffff55'}} />)}</div>
      </div>
    </div>
  );
};
/* "manpo-kei" = 万 (10.000) + 歩 (pasos) + 計 (medidor): tres fichas gráficas, sin depender de una fuente japonesa */
const Manpokei: React.FC = () => {
  const f = useCurrentFrame();
  const ficha = (i: number, hijo: React.ReactNode) => { const k = sp(f, i * 3 - 8, 9, 0.5); return (
    <div key={i} style={{width: 250, height: 340, borderRadius: 36, background: `linear-gradient(170deg, ${B.p1}, ${B.p2})`, border: `4px solid ${i === 1 ? B.resalta : B.borde}`, boxShadow: `0 0 50px ${(i === 1 ? B.resalta : B.naranja)}66`, display: 'grid', placeItems: 'center', transform: `scale(${k}) translateY(${Math.sin(f / 4 + i) * 10}px) rotate(${(i - 1) * 3}deg)`}}>{hijo}</div>); };
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 720, display: 'flex', justifyContent: 'center', gap: 20}}>
      {ficha(0, <div style={{fontFamily: F.texto, fontWeight: 900, fontSize: 58, color: '#fff'}}>10.000</div>)}
      {ficha(1, <svg width="170" height="240" viewBox="-60 -80 120 170"><ellipse cx="0" cy="22" rx="30" ry="42" fill={B.resalta} /><ellipse cx="0" cy="-30" rx="26" ry="28" fill={B.resalta} />{[-26, -13, 0, 13, 26].map((dx, i) => <circle key={i} cx={dx * 0.95} cy={-66 - Math.abs(dx) * 0.2} r={8} fill="#fff" />)}</svg>)}
      {ficha(2, <svg width="210" height="200" viewBox="0 0 210 200"><path d="M20 160 A85 85 0 0 1 190 160" fill="none" stroke={B.linea} strokeWidth="26" strokeLinecap="round" /><path d="M20 160 A85 85 0 0 1 150 88" fill="none" stroke={B.naranja} strokeWidth="26" strokeLinecap="round" /><path d={`M105 160 L${105 + Math.cos(-0.9 + Math.sin(f / 5) * 0.25) * 70} ${160 + Math.sin(-0.9 + Math.sin(f / 5) * 0.25) * 70}`} stroke="#fff" strokeWidth="12" strokeLinecap="round" /><circle cx="105" cy="160" r="14" fill="#fff" /></svg>)}
    </div>
  );
};
const Megafono: React.FC<{x: number; d: number}> = ({x, d}) => {
  const f = useCurrentFrame(); const k = sp(f, d, 9, 0.5);
  return (
    <svg width="460" height="460" viewBox="0 0 460 460" style={{position: 'absolute', left: x, top: 780, transform: `scale(${k}) rotate(${(1 - k) * -20}deg)`}}>
      <path d="M60 170 L250 70 L250 390 L60 290 Z" fill={B.naranja} /><rect x="30" y="170" width="70" height="120" rx="14" fill={B.claro} />
      <path d="M290 150 Q350 230 290 310 M330 110 Q420 230 330 350" stroke={B.resalta} strokeWidth="18" fill="none" strokeLinecap="round" />
    </svg>
  );
};
const Matraz: React.FC<{x: number; d: number; tacha: number}> = ({x, d, tacha}) => {
  const f = useCurrentFrame(); const k = sp(f, d, 9, 0.5); const t = interpolate(f, [tacha, tacha + 8], [0, 1], cl);
  return (
    <svg width="460" height="460" viewBox="0 0 460 460" style={{position: 'absolute', left: x, top: 780, transform: `scale(${k})`}}>
      <path d="M170 40 H290 V60 H270 V170 L380 380 Q395 420 350 420 H110 Q65 420 80 380 L190 170 V60 H170 Z" fill="none" stroke="#fff" strokeWidth="16" strokeLinejoin="round" />
      <path d="M150 300 L310 300 L370 400 H90 Z" fill={B.resalta} opacity=".9" />
      <path d="M40 60 L420 420" stroke={B.naranja} strokeWidth="34" strokeLinecap="round" strokeDasharray="560" strokeDashoffset={560 * (1 - t)} />
    </svg>
  );
};
const Calendario: React.FC = () => {
  const f = useCurrentFrame(); const r = interpolate(f, [0, 8], [-90, 0], {...cl, easing: Easing.out(Easing.back(1.6))});
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 640, display: 'flex', justifyContent: 'center', perspective: 1400}}>
      <div style={{width: 700, borderRadius: 40, background: '#fff', overflow: 'hidden', transform: `rotateX(${r}deg)`, transformOrigin: 'top', boxShadow: `0 0 80px ${B.naranja}77, 0 30px 80px rgba(0,0,0,.6)`}}>
        <div style={{height: 120, background: B.naranja}} />
        <div style={{textAlign: 'center', fontFamily: F.texto, fontWeight: 900, fontSize: 230, color: '#14101a', padding: '30px 0 40px', lineHeight: 1}}>2025</div>
      </div>
    </div>
  );
};
const Papeles: React.FC<{d: number; hasta: number}> = ({d, hasta}) => {
  const f = useCurrentFrame(); const N = 57;
  const n = Math.min(N, Math.floor(interpolate(f, [d, hasta], [0, N], cl)));
  const lleno = f >= hasta;
  return (<>
    <div style={{position: 'absolute', left: 130, top: 600, width: 820, display: 'flex', flexWrap: 'wrap', gap: 11}}>
      {new Array(N).fill(0).map((_, i) => (
        <div key={i} style={{width: 68, height: 86, borderRadius: 9, background: i < n ? (lleno && Math.floor((f - hasta) / 3 + i / 6) % 2 ? B.resalta : '#fff') : B.linea2, opacity: i < n ? 1 : 0.5, transform: i === n - 1 ? 'scale(1.2)' : 'none', padding: '12px 9px'}}>
          {i < n && [0, 1, 2, 3].map((q) => <div key={q} style={{height: 7, borderRadius: 3, background: '#14101a55', marginBottom: 8, width: q === 3 ? '60%' : '100%'}} />)}
        </div>))}
    </div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 1280, textAlign: 'center', fontFamily: F.texto, fontWeight: 900, fontSize: 190, lineHeight: 1, color: '#fff', textShadow: `0 0 60px ${B.naranja}aa`, transform: `scale(${lleno ? 1 + Math.max(0, 1 - (f - hasta) / 8) * 0.2 : 1})`}}>{n}</div>
  </>);
};
const Corazon: React.FC = () => {
  const f = useCurrentFrame(); const lat = 1 + Math.max(0, Math.sin(f / 3.2)) * 0.13;
  const x = -((f * 14) % 600);
  return (<>
    <svg width="400" height="380" viewBox="0 0 100 90" style={{position: 'absolute', left: 340, top: 560, transform: `scale(${lat})`, filter: `drop-shadow(0 0 30px ${B.naranja})`}}>
      <path d="M50 85 C10 55 0 30 15 15 C28 3 45 10 50 25 C55 10 72 3 85 15 C100 30 90 55 50 85 Z" fill={B.naranja} />
    </svg>
    <div style={{position: 'absolute', left: 0, top: 1040, width: 1080, height: 300, overflow: 'hidden'}}>
      <svg width="2400" height="300" style={{transform: `translateX(${x}px)`}}>
        <path d={new Array(5).fill(0).map((_, i) => `M${i * 600} 150 H${i * 600 + 200} L${i * 600 + 240} 150 L${i * 600 + 280} 30 L${i * 600 + 340} 270 L${i * 600 + 380} 150 H${i * 600 + 600}`).join(' ')} fill="none" stroke={B.resalta} strokeWidth="14" strokeLinejoin="round" style={{filter: `drop-shadow(0 0 14px ${B.resalta})`}} />
      </svg>
    </div>
  </>);
};
const Riesgo: React.FC<{d: number; hasta: number}> = ({d, hasta}) => {
  const f = useCurrentFrame(); const k = interpolate(f, [d, hasta], [0, 1], {...cl, easing: Easing.out(Easing.cubic)});
  const n = Math.round(47 * k);
  return (<>
    <Gigante txt={`−${n} %`} top={560} size={330} color="#fff" sombra />
    <div style={{position: 'absolute', left: 120, top: 1010, width: 840, height: 70, borderRadius: 18, background: B.linea2, overflow: 'hidden'}}>
      <div style={{height: '100%', width: `${100 - 47 * k}%`, background: B.naranja, borderRadius: 18, boxShadow: `0 0 36px ${B.naranja}`}} />
    </div>
    <div style={{position: 'absolute', left: 120, top: 1110, width: 840, display: 'flex', justifyContent: 'center'}}>
      <svg width="200" height="120"><path d="M100 110 L100 20 M50 60 L100 10 L150 60" stroke={B.resalta} strokeWidth="18" fill="none" strokeLinecap="round" strokeLinejoin="round" transform={`rotate(180 100 60)`} /></svg>
    </div>
  </>);
};
const Caminante: React.FC<{x: number; y: number; color: string}> = ({x, y, color}) => {
  const f = useCurrentFrame(); const a = Math.sin(f / 3) * 22;
  return (
    <svg width="120" height="170" viewBox="0 0 120 170" style={{position: 'absolute', left: x, top: y}}>
      <circle cx="60" cy="22" r="18" fill={color} />
      <path d="M60 42 V102 M60 56 L30 90 M60 56 L92 84" stroke={color} strokeWidth="13" strokeLinecap="round" fill="none" />
      <path d={`M60 100 L${38 + a} 160 M60 100 L${82 - a} 160`} stroke={color} strokeWidth="13" strokeLinecap="round" fill="none" />
    </svg>
  );
};
const Comparacion: React.FC<{d: number}> = ({d}) => {
  const f = useCurrentFrame(); const k = interpolate(f, [d, d + 18], [0, 1], {...cl, easing: Easing.out(Easing.cubic)});
  const H = 520;
  return (<>
    <div style={{position: 'absolute', left: 190, top: 640, width: 300, height: H + 190}}>
      <Caminante x={90} y={0} color={B.mut} />
      <div style={{position: 'absolute', bottom: 70, left: 0, width: 300, height: H * 0.9, borderRadius: 24, background: B.oscuro}} />
      <div style={{position: 'absolute', bottom: 0, left: 0, width: 300, textAlign: 'center', fontFamily: F.texto, fontWeight: 900, fontSize: 56, color: '#fff'}}>2.000</div>
    </div>
    <div style={{position: 'absolute', left: 590, top: 640, width: 300, height: H + 190}}>
      <Caminante x={90} y={H * 0.9 * (1 - 0.53 * k) - 10} color={B.resalta} />
      <div style={{position: 'absolute', bottom: 70, left: 0, width: 300, height: H * 0.9 * 0.53 * k, borderRadius: 24, background: B.resalta, boxShadow: `0 0 60px ${B.resalta}aa`}} />
    </div>
  </>);
};

const Rayos: React.FC<{d: number}> = ({d}) => {
  const f = useCurrentFrame(); const k = interpolate(f, [d, d + 10], [0, 1], cl);
  return (
    <svg width="1080" height="1100" style={{position: 'absolute', left: 0, top: 360, opacity: k * 0.55, transform: `rotate(${f * 1.2}deg)`}}>
      {new Array(14).fill(0).map((_, i) => <path key={i} d={`M540 550 L${540 + 900 * Math.cos((i / 14) * Math.PI * 2)} ${550 + 900 * Math.sin((i / 14) * Math.PI * 2)} L${540 + 900 * Math.cos(((i + 0.5) / 14) * Math.PI * 2)} ${550 + 900 * Math.sin(((i + 0.5) / 14) * Math.PI * 2)} Z`} fill={i % 2 ? B.naranja : B.resalta} opacity=".5" />)}
    </svg>
  );
};
const Chispas: React.FC<{d: number}> = ({d}) => {
  const f = useCurrentFrame(); const t = f - d; if (t < 0 || t > 26) return null;
  return (
    <svg width="1080" height="1100" style={{position: 'absolute', left: 0, top: 360}}>
      {new Array(28).fill(0).map((_, i) => { const a = (i / 28) * Math.PI * 2 + i, r = (60 + (i % 5) * 70) * (1 - Math.pow(1 - t / 26, 2)) * 3.4; return <circle key={i} cx={540 + Math.cos(a) * r} cy={560 + Math.sin(a) * r * 0.9} r={9 - t / 4} fill={i % 3 ? B.resalta : '#fff'} opacity={1 - t / 26} />; })}
    </svg>
  );
};
const Flash: React.FC<{d: number}> = ({d}) => {
  const f = useCurrentFrame(); const o = interpolate(f, [d, d + 6], [0.38, 0], cl); if (f < d) return null;
  return <AbsoluteFill style={{background: '#fff', opacity: o}} />;
};

const Siguiente: React.FC<{d: number}> = ({d}) => {
  const f = useCurrentFrame(); const k = sp(f, d, 10, 0.5); const m = Math.sin(f / 3) * 14;
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 640, display: 'flex', flexDirection: 'column', alignItems: 'center', transform: `scale(${0.6 + k * 0.4}) rotate(${-3 + (1 - k) * 8}deg)`, opacity: Math.min(1, k * 2)}}>
      <div style={{background: B.panel, border: `5px solid ${B.resalta}`, borderRadius: 40, padding: '40px 70px', fontFamily: F.texto, fontWeight: 900, fontSize: 124, color: '#fff', boxShadow: `0 0 90px ${B.resalta}66, 0 30px 80px rgba(0,0,0,.6)`, letterSpacing: '.04em'}}>PRÓXIMO</div>
      <svg width="520" height="200" style={{marginTop: 30, transform: `translateX(${m}px)`}}><path d="M40 100 H400 M300 20 L420 100 L300 180" stroke={B.naranja} strokeWidth="36" fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d="M440 30 L520 100 L440 170" stroke={B.resalta} strokeWidth="26" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
    </div>
  );
};
const Pie: React.FC<{txt: string}> = ({txt}) => <div style={{position: 'absolute', bottom: 50, left: 60, right: 60, textAlign: 'center', fontFamily: F.mono, fontSize: 22, color: B.mut}}>{txt}</div>;
const FUENTE_YAMASA = 'Yamasa, Japón, 1965';
const FUENTE_EST = 'Ding et al. · Lancet Public Health 2025';

export const FitPasos: React.FC = () => {
  usarPaleta('pulso');
  const fuente = useFuente();
  const golpes = [g('gancho', 'publicidad'), g('yo', 'cuatrocientos') + 0.5, g('origen', 'cinco'), g('podometro', 'pasos') + 0.1, g('podometro', 'ciencia'), g('duda', 'Ocho'), g('duda', 'Cinco'), g('estudio', 'siete'), g('riesgo', 'cuarenta') + 0.3, g('revela', 'siete'), g('cta', 'FitCuenta')].map((t) => s2f(t));
  const tRev = g('revela', 'siete');
  return (
    <FuenteCtx.Provider value={fuente}>
      <AbsoluteFill style={{background: B.fondo}}>
        <Cuarto />
        <Audio src={staticFile('sfx/musica.wav')} volume={0.16} loop />
        <Camara golpes={golpes}>
          {/* 1 · gancho */}
          <Escena T={T} vz={V} id="gancho" claves={['10.000', 'publicidad']} max={MAX} fus={FUS}>
            <Beat de={0} a={c('gancho', 'Ese')}><Gigante txt="10.000" top={640} size={235} /><Huellas d={4} /></Beat>
            <Beat de={c('gancho', 'Ese')} a={c('gancho', 'publicidad')} sfx="pop"><Gigante txt="10.000" top={630} size={250} glitch={7} /></Beat>
            <Beat de={c('gancho', 'publicidad')} a={FIN} sfx="stamp" vol={0.7}><Gigante txt="10.000" top={480} size={225} tacha={3} color={B.mut} /><Cartel d={2} /></Beat>
            <Pie txt={FUENTE_YAMASA} />
          </Escena>
          {/* 2 · yo */}
          <Escena T={T} vz={V} id="yo" claves={['8.400', 'falta']} max={MAX} fus={FUS}>
            <Beat de={0} a={c('yo', 'ocho')}><Huellas d={0} n={7} /></Beat>
            <Beat de={c('yo', 'ocho')} a={c('yo', 'sentía')} sfx="pop"><Anillo d={0} hasta={c('yo', 'cuatrocientos') - c('yo', 'ocho') + 14} esc={1} /><Ticks de={0} n={26} paso={2} /></Beat>
            <Beat de={c('yo', 'sentía')} a={FIN} sfx="stamp" vol={0.55}><Anillo d={-100} hasta={-1} esc={1.08} /><Flash d={0} /></Beat>
            <Pie txt="ejemplo ilustrativo" />
          </Escena>
          {/* 3 · origen */}
          <Escena T={T} vz={V} id="origen" claves={['japón', '1965']} max={MAX} fus={FUS}>
            <Beat de={0} a={c('origen', 'Japón')}><Lupa /></Beat>
            <Beat de={c('origen', 'Japón')} a={c('origen', 'mil')} sfx="stamp" vol={0.6} fuerza={0.28}><Bandera /></Beat>
            <Beat de={c('origen', 'mil')} a={FIN} sfx="boom" vol={0.6} fuerza={0.1}><Numero txt="1965" d={-4} top={420} size={2.2} /></Beat>
            <Pie txt={FUENTE_YAMASA} />
          </Escena>
          {/* 4 · podómetro */}
          <Escena T={T} vz={V} id="podometro" claves={['manpo-kei', '10.000', 'marketing']} max={MAX} fus={FUS}>
            <Beat de={0} a={c('podometro', 'manpo-kei')}><Aparato d={0} hasta={30} top={560} tope={2400} /></Beat>
            <Beat de={c('podometro', 'manpo-kei')} a={c('podometro', 'medidor')} sfx="pop" fuerza={0.3}><Manpokei /></Beat>
            <Beat de={c('podometro', 'medidor')} a={c('podometro', 'Marketing')} sfx="pop"><Aparato d={0} hasta={c('podometro', 'pasos') - c('podometro', 'medidor') + 6} top={560} esc={1.04} /><Ticks de={c('podometro', 'diez') - c('podometro', 'medidor')} n={30} paso={3} /></Beat>
            <Beat de={c('podometro', 'Marketing')} a={FIN} sfx="stamp" vol={0.65} fuerza={0.2}><Megafono x={110} d={0} /><Matraz x={510} d={c('podometro', 'no') - c('podometro', 'Marketing')} tacha={c('podometro', 'ciencia') - c('podometro', 'Marketing')} /></Beat>
            <Pie txt={FUENTE_YAMASA} />
          </Escena>
          {/* 5 · duda: el personaje va solo en el medio del video */}
          <Escena T={T} vz={V} id="duda" claves={['8.000', '5.000']} max={MAX} fus={FUS}>
            <Personaje d={0} taza={false} />
            <Beat de={c('duda', 'Ocho')} a={c('duda', 'Cinco')} sfx="pop" fuerza={0.35}><Gigante txt="8.000" top={1180} size={230} glitch={5} /></Beat>
            <Beat de={c('duda', 'Cinco')} a={FIN} sfx="pop" fuerza={0.35}><Gigante txt="5.000" top={1180} size={230} glitch={5} /></Beat>
            <Pie txt="ejemplo ilustrativo" />
          </Escena>
          {/* 6 · estudio */}
          <Escena T={T} vz={V} id="estudio" claves={['2025', '57']} max={MAX} fus={FUS}>
            <Beat de={0} a={c('estudio', 'un')}><Calendario /></Beat>
            <Beat de={c('estudio', 'un')} a={FIN} sfx="pop" fuerza={0.12}><Papeles d={c('estudio', 'análisis') - c('estudio', 'un')} hasta={c('estudio', 'siete') - c('estudio', 'un')} /><Ticks de={c('estudio', 'análisis') - c('estudio', 'un')} n={c('estudio', 'siete') - c('estudio', 'análisis')} paso={2} /></Beat>
            <Pie txt={FUENTE_EST} />
          </Escena>
          {/* 7 · riesgo */}
          <Escena T={T} vz={V} id="riesgo" claves={['47']} max={MAX} fus={FUS}>
            <Beat de={0} a={c('riesgo', 'cuarenta')}><Corazon /></Beat>
            <Beat de={c('riesgo', 'cuarenta')} a={c('riesgo', 'comparado')} sfx="boom" vol={0.6} fuerza={0.22}><Riesgo d={0} hasta={c('riesgo', 'siete') + 8 - c('riesgo', 'cuarenta')} /></Beat>
            <Beat de={c('riesgo', 'comparado')} a={FIN} sfx="pop"><Comparacion d={4} /></Beat>
            <Pie txt={FUENTE_EST} />
          </Escena>
          {/* 8 · revela: el número aparece en la palabra "siete" y el chip se transforma en ese mismo cuadro */}
          <Escena T={T} vz={V} id="revela" claves={['7.000']} max={MAX} fus={FUS}>
            <Beat de={0} a={c('revela', 'siete')} fuerza={0.05}><Gigante txt="¿???" top={600} size={300} glitch={9} /></Beat>
            <Beat de={c('revela', 'siete')} a={FIN} fuerza={0.3}><Rayos d={0} /><Numero txt="7.000" d={-3} top={380} size={2.2} /><Chispas d={0} /><Flash d={0} /></Beat>
            <Pie txt={FUENTE_EST} />
          </Escena>
          {/* 9 · CTA (2 pedidos) */}
          <Escena T={T} vz={V} id="cta" claves={['fitcuenta', 'próximo']} max={MAX} fus={FUS}>
            <Beat de={0} a={c('cta', 'el') - 5}><PanelB titulo="FITCUENTA" y={560} d={-6}><Formulario campo="" valor="7.000" boton="Calcular" d={6} dBoton={c('cta', 'FitCuenta')} /></PanelB></Beat>
            <Beat de={c('cta', 'el') - 5} a={FIN} sfx="stamp" vol={0.5} fuerza={0.25}><Siguiente d={0} /></Beat>
          </Escena>
        </Camara>
        <BucleFluido txt="¿??? PASOS" hasta={s2f(tRev)} late={[s2f(g('duda', 'falta')), s2f(g('estudio', 'siete'))]} resuelto="ALCANZAN 7.000" fin={s2f(T.E.revela.a)} />
        <Cortes T={T} orden={ORDEN} />
        {/* sonido: golpes en las cifras y subida de tensión justo antes de la revelación */}
        <SFX tipo="riser" en={tRev - 1.6} vol={0.4} />
        <SFX tipo="boom" en={tRev} vol={0.95} />
        {[g('yo', 'cuatrocientos') + 0.45, g('podometro', 'pasos') + 0.1, g('estudio', 'siete') + 0.1].map((t, i) => <SFX key={'b' + i} tipo="boom" en={t} vol={0.5} />)}
        {[g('cta', 'FitCuenta')].map((t, i) => <SFX key={'p' + i} tipo="pop" en={t} vol={0.7} />)}
        <Voces T={T} orden={ORDEN} pre="fpasos" />
      </AbsoluteFill>
    </FuenteCtx.Provider>
  );
};
