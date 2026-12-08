// Librería de piezas del motor de reels (estilo editorial "papel" + presentador Fito).
// Referencias: investigacion/metodo-videos.md (reels de @martivegara.yt, @bigshortmedia, @_mati.alvez).
import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate, Easing, random, Audio, Sequence, staticFile} from 'remotion';
import {loadFont as loadAnton} from '@remotion/google-fonts/Anton';
import {loadFont as loadSerif} from '@remotion/google-fonts/InstrumentSerif';
import {loadFont as loadMono} from '@remotion/google-fonts/JetBrainsMono';
import {loadFont as loadInter} from '@remotion/google-fonts/Inter';

export const F = {
  titulo: loadAnton().fontFamily,
  serif: loadSerif('italic').fontFamily,
  mono: loadMono().fontFamily,
  texto: loadInter().fontFamily,
};
export const P = {papel: '#efe8dc', papel2: '#e6ddcd', tinta: '#1d1b18', mut: '#7a7268', rojo: '#e5372b', azul: '#2f6fe4', verde: '#1f9d55', amarillo: '#ffd23f'};
export const FPS = 30;
export const s2f = (s: number) => Math.round(s * FPS);

export const useSp = (delay = 0, damping = 13, mass = 0.6) => {
  const f = useCurrentFrame(); const {fps} = useVideoConfig();
  return spring({frame: f - delay, fps, config: {damping, mass}});
};

/* Fondo de papel con grano y viñeta, con deriva lenta de cámara */
export const Papel: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: `radial-gradient(1400px 1200px at 45% 35%, ${P.papel} 0%, ${P.papel2} 100%)`}}>
      <svg width="100%" height="100%" style={{position: 'absolute', opacity: 0.5, mixBlendMode: 'multiply'}}>
        <filter id="grano"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed={Math.floor(f / 2)} /><feColorMatrix values="0 0 0 0 0.4  0 0 0 0 0.37  0 0 0 0 0.33  0 0 0 0.25 0" /></filter>
        <rect width="100%" height="100%" filter="url(#grano)" />
      </svg>
      <AbsoluteFill style={{boxShadow: 'inset 0 0 260px rgba(80,60,30,.25)'}} />
    </AbsoluteFill>
  );
};

/* Cámara: zoom y paneo suaves continuos + entrada tipo "whip" con desenfoque */
export const Camara: React.FC<{children: React.ReactNode; dur: number; desde?: number; hasta?: number; whip?: boolean}> = ({children, dur, desde = 1, hasta = 1.07, whip = true}) => {
  const f = useCurrentFrame();
  const z = interpolate(f, [0, dur], [desde, hasta], {easing: Easing.inOut(Easing.sin)});
  const inT = interpolate(f, [0, 7], [1, 0], {extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
  const outT = interpolate(f, [dur - 6, dur], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.in(Easing.cubic)});
  const x = whip ? inT * 900 - outT * 900 : 0;
  const blur = whip ? (inT + outT) * 28 : 0;
  return <AbsoluteFill style={{transform: `translateX(${x}px) scale(${z})`, filter: blur > 0.5 ? `blur(${blur}px)` : undefined}}>{children}</AbsoluteFill>;
};

/* Encabezado editorial: kicker mono + frase serif palabra por palabra, con palabra clave en rojo */
export const Encabezado: React.FC<{kicker: string; frase: string; clave?: string[]; dur: number; top?: number}> = ({kicker, frase, clave = [], dur, top = 150}) => {
  const f = useCurrentFrame();
  const words = frase.split(' ');
  const per = Math.max(2, (dur * 0.85) / words.length);
  return (
    <div style={{position: 'absolute', top, left: 80, right: 80}}>
      <div style={{fontFamily: F.mono, fontSize: 30, color: P.mut, letterSpacing: 1}}>{kicker}</div>
      <div style={{fontFamily: F.serif, fontSize: 84, lineHeight: 1.04, color: P.tinta, marginTop: 10}}>
        {words.map((w, i) => ({w, i})).filter(({i}) => Math.floor(i / 6) === Math.min(Math.floor(words.length / 6 - 0.001), Math.floor(Math.floor(f / per) / 6))).map(({w, i}) => {
          const a = interpolate(f, [i * per, i * per + 5], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
          const k = clave.some((c) => w.toLowerCase().includes(c.toLowerCase()));
          return <span key={i} style={{opacity: a, display: 'inline-block', transform: `translateY(${(1 - a) * 18}px)`, color: k ? P.rojo : P.tinta, marginRight: 22}}>{w}</span>;
        })}
      </div>
    </div>
  );
};

/* Título grande condensado con subrayado de marcador que se dibuja */
export const Titulo: React.FC<{texto: string; d?: number; color?: string; size?: number; top?: number; subrayado?: boolean}> = ({texto, d = 0, color = P.tinta, size = 170, top = 560, subrayado = true}) => {
  const f = useCurrentFrame(); const s = useSp(d, 11);
  const u = interpolate(f, [d + 6, d + 18], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
  return (
    <div style={{position: 'absolute', top, left: 70, right: 70}}>
      <div style={{fontFamily: F.titulo, fontSize: size, lineHeight: 0.95, color, textTransform: 'uppercase', transform: `scale(${0.7 + 0.3 * s})`, transformOrigin: 'left center', opacity: s}}>{texto}</div>
      {subrayado && <svg width="900" height="40" style={{display: 'block', marginTop: 6}}><path d="M5 25 Q 200 8 450 22 T 890 18" stroke={P.rojo} strokeWidth="14" fill="none" strokeLinecap="round" strokeDasharray="1000" strokeDashoffset={1000 * (1 - u)} opacity=".85" /></svg>}
    </div>
  );
};

/* Sticker que entra con golpe y rotación */
export const Sticker: React.FC<{texto: string; x: number; y: number; rot?: number; d?: number; fondo?: string; color?: string; size?: number}> = ({texto, x, y, rot = -8, d = 0, fondo = P.rojo, color = '#fff', size = 74}) => {
  const s = useSp(d, 9, 0.5);
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: `rotate(${rot}deg) scale(${interpolate(s, [0, 1], [2.2, 1])})`, opacity: Math.min(1, s * 3),
      fontFamily: F.titulo, fontSize: size, color, background: fondo, padding: '10px 26px', borderRadius: 10, border: '5px solid #fff',
      boxShadow: '0 18px 40px rgba(0,0,0,.28)', textTransform: 'uppercase', whiteSpace: 'nowrap'}}>{texto}</div>
  );
};

/* Polaroid / tarjeta con perspectiva 3D y sombra */
export const Tarjeta3D: React.FC<{children: React.ReactNode; x: number; y: number; w: number; rot?: number; d?: number; ry?: number}> = ({children, x, y, w, rot = -3, d = 0, ry = -14}) => {
  const f = useCurrentFrame(); const s = useSp(d, 14);
  const flo = Math.sin((f + d) / 22) * 6;
  return (
    <div style={{position: 'absolute', left: x, top: y + (1 - s) * 500 + flo, width: w, perspective: 1600}}>
      <div style={{transform: `rotateY(${ry + Math.sin(f / 40) * 4}deg) rotateZ(${rot}deg)`, background: '#fff', borderRadius: 18, padding: 34,
        boxShadow: '0 50px 80px rgba(60,40,20,.28), 0 6px 16px rgba(60,40,20,.18)'}}>{children}</div>
    </div>
  );
};

/* Contador de dinero */
export const fmt = (n: number) => '$' + Math.round(n).toLocaleString('es-AR');

/* Círculo de marcador que se dibuja alrededor de algo */
export const Marcador: React.FC<{x: number; y: number; w: number; h: number; d: number}> = ({x, y, w, h, d}) => {
  const f = useCurrentFrame();
  const u = interpolate(f, [d, d + 14], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
  return (
    <svg style={{position: 'absolute', left: x, top: y, overflow: 'visible'}} width={w} height={h}>
      <ellipse cx={w / 2} cy={h / 2} rx={w / 2} ry={h / 2} stroke={P.rojo} strokeWidth="7" fill="none" strokeDasharray="3000" strokeDashoffset={3000 * (1 - u)} transform={`rotate(-3 ${w / 2} ${h / 2})`} />
    </svg>
  );
};

/* Fito presentador: grande, con volumen (degradés), parpadeo, habla y gestos */
export const Fito: React.FC<{gesto?: 'saluda' | 'senala' | 'piensa'; habla?: boolean; x?: number; y?: number; size?: number}> = ({gesto = 'senala', habla = true, x = 600, y = 1260, size = 520}) => {
  const f = useCurrentFrame();
  const bob = Math.sin(f / 10) * 10, tilt = Math.sin(f / 23) * 4;
  const blink = f % 84 > 80 ? 0.1 : 1;
  const boca = habla ? 3 + Math.abs(Math.sin(f / 2.3)) * 12 : 4;
  const brazo = gesto === 'saluda' ? -40 + Math.sin(f / 4) * 18 : gesto === 'piensa' ? -110 : -70 + Math.sin(f / 15) * 6;
  return (
    <svg viewBox="0 0 260 300" width={size} style={{position: 'absolute', left: x, top: y + bob, overflow: 'visible', filter: 'drop-shadow(0 40px 40px rgba(60,40,20,.35))'}}>
      <defs>
        <radialGradient id="cab" cx="35%" cy="30%" r="80%"><stop offset="0" stopColor="#fffaf0" /><stop offset=".7" stopColor="#efe1c9" /><stop offset="1" stopColor="#d9c6a6" /></radialGradient>
        <radialGradient id="azul" cx="35%" cy="30%" r="80%"><stop offset="0" stopColor="#6fb6ff" /><stop offset="1" stopColor="#1f6fd1" /></radialGradient>
        <radialGradient id="ojo" cx="40%" cy="35%" r="70%"><stop offset="0" stopColor="#2a5a8c" /><stop offset="1" stopColor="#0b1f33" /></radialGradient>
      </defs>
      {/* cuerpo */}
      <rect x="85" y="200" width="90" height="70" rx="16" fill="url(#cab)" />
      <rect x="115" y="186" width="30" height="18" fill="#1b3550" />
      {/* brazo izquierdo quieto */}
      <path d="M90 214 q-26 20 -30 50" stroke="#1b3550" strokeWidth="10" strokeLinecap="round" fill="none" />
      <circle cx="88" cy="212" r="12" fill="url(#azul)" />
      {/* brazo derecho con gesto */}
      <g transform={`rotate(${brazo} 172 212)`}>
        <path d="M172 212 l52 0" stroke="#1b3550" strokeWidth="10" strokeLinecap="round" />
        <rect x="214" y="203" width="20" height="18" rx="4" fill="url(#azul)" />
        <path d="M236 204 q14 8 0 16" stroke="#1b3550" strokeWidth="8" fill="none" strokeLinecap="round" />
      </g>
      <circle cx="172" cy="212" r="12" fill="url(#azul)" />
      {/* cabeza */}
      <g transform={`rotate(${tilt} 130 180)`}>
        <rect x="126" y="22" width="9" height="36" rx="4" fill="#1b3550" />
        <circle cx="130" cy="18" r="15" fill="url(#azul)" /><circle cx="125" cy="12" r="5" fill="#fff" opacity=".7" />
        <rect x="22" y="84" width="26" height="76" rx="12" fill="url(#azul)" /><rect x="212" y="84" width="26" height="76" rx="12" fill="url(#azul)" />
        <rect x="38" y="54" width="184" height="134" rx="30" fill="url(#cab)" />
        <g transform={`translate(0 ${112 * (1 - blink)}) scale(1 ${blink})`}>
          <circle cx="94" cy="112" r="32" fill="url(#ojo)" /><circle cx="166" cy="112" r="32" fill="url(#ojo)" />
          <path d="M72 122 a24 18 0 0 0 44 0" stroke="#4aa3ff" strokeWidth="5" fill="none" strokeLinecap="round" />
          <path d="M144 122 a24 18 0 0 0 44 0" stroke="#4aa3ff" strokeWidth="5" fill="none" strokeLinecap="round" />
          <circle cx="104" cy="100" r="10" fill="#fff" /><circle cx="176" cy="100" r="10" fill="#fff" />
          <circle cx="84" cy="124" r="4" fill="#fff" /><circle cx="156" cy="124" r="4" fill="#fff" />
        </g>
        <rect x={120} y={160 - boca / 2} width="22" height={boca} rx="6" fill="#1b3550" />
      </g>
    </svg>
  );
};

/* Barra de progreso fina */
export const Progreso: React.FC<{total: number}> = ({total}) => {
  const f = useCurrentFrame();
  return <div style={{position: 'absolute', top: 0, left: 0, height: 10, width: `${(f / total) * 100}%`, background: P.rojo}} />;
};

/* Sonido: efectos en momentos dados (segundos) */
export const SFX: React.FC<{tipo: 'whoosh' | 'pop' | 'stamp' | 'tick' | 'boom' | 'riser'; en: number; vol?: number}> = ({tipo, en, vol = 0.6}) => (
  <Sequence from={s2f(en)} durationInFrames={s2f(tipo === 'riser' ? 2 : 1)} layout="none"><Audio src={staticFile(`sfx/${tipo}.wav`)} volume={vol} /></Sequence>
);
