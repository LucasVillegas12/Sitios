import React from 'react';
import {registerRoot, Composition, AbsoluteFill, Sequence, useCurrentFrame, interpolate, spring, useVideoConfig, Easing, random} from 'remotion';

/* Motor de reels v2: fondo oscuro con partículas y piso en perspectiva, ventanas tipo macOS,
   números que cuentan, subtítulos palabra por palabra y cambio visual cada 1-2 s. */

const FPS = 30;
const W = 1080, H = 1920;
const font = '"SF Pro Display", -apple-system, "Segoe UI", Inter, Roboto, sans-serif';
const mono = '"SF Mono", "Cascadia Code", Consolas, monospace';
const C = {bg: '#07090f', card: 'rgba(22,25,34,.92)', line: 'rgba(255,255,255,.08)', ink: '#f5f5f7', mut: '#8e8e93', blue: '#0a84ff', green: '#30d158', red: '#ff453a', yellow: '#ffd60a'};

type Linea = {de: number; a: number; texto: string}; // segundos
export type Guion = {cuenta: string; frases: Linea[]; duracion: number};

const sp = (f: number, fps: number, d = 0, damping = 15) => spring({frame: f - d, fps, config: {damping, mass: 0.7}});
const fmt = (n: number) => '$' + Math.round(n).toLocaleString('es-AR');

/* ---------- Fondo ---------- */
const Fondo: React.FC = () => {
  const f = useCurrentFrame();
  const dots = new Array(46).fill(0).map((_, i) => {
    const x = random('x' + i) * W, y0 = random('y' + i) * H, r = 2 + random('r' + i) * 7;
    const y = (y0 - f * (0.3 + random('s' + i) * 0.9)) % H;
    return <circle key={i} cx={x} cy={y < 0 ? y + H : y} r={r} fill="#fff" opacity={0.05 + random('o' + i) * 0.12} />;
  });
  const lines = new Array(14).fill(0).map((_, i) => {
    const t = ((i / 14 + f / 400) % 1);
    const y = 1250 + Math.pow(t, 2.2) * 700;
    return <line key={i} x1={0} x2={W} y1={y} y2={y} stroke="#fff" strokeOpacity={0.05 + t * 0.07} />;
  });
  const rays = new Array(13).fill(0).map((_, i) => <line key={i} x1={W / 2} y1={1250} x2={(i - 6) * 260 + W / 2} y2={H} stroke="#fff" strokeOpacity={0.06} />);
  return (
    <AbsoluteFill style={{background: `radial-gradient(1200px 900px at 50% 35%, #172036 0%, ${C.bg} 65%)`}}>
      <svg width={W} height={H}>{lines}{rays}{dots}</svg>
    </AbsoluteFill>
  );
};

/* ---------- Piezas ---------- */
const Ventana: React.FC<{titulo: string; children: React.ReactNode; d?: number; w?: number}> = ({titulo, children, d = 0, w = 900}) => {
  const f = useCurrentFrame(); const {fps} = useVideoConfig(); const s = sp(f, fps, d);
  return (
    <div style={{width: w, background: C.card, border: `1px solid ${C.line}`, borderRadius: 28, boxShadow: '0 40px 120px rgba(0,0,0,.6)', overflow: 'hidden',
      transform: `translateY(${(1 - s) * 120}px) scale(${0.9 + 0.1 * s})`, opacity: s}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 12, padding: '22px 28px', borderBottom: `1px solid ${C.line}`}}>
        {['#ff5f57', '#febc2e', '#28c840'].map((c) => <span key={c} style={{width: 18, height: 18, borderRadius: 9, background: c}} />)}
        <span style={{marginLeft: 14, color: C.mut, fontSize: 28, fontFamily: mono}}>{titulo}</span>
      </div>
      <div style={{padding: 34}}>{children}</div>
    </div>
  );
};

const Cuenta: React.FC<{de: number; a: number; d?: number; dur?: number; size?: number; color?: string}> = ({de, a, d = 0, dur = 24, size = 170, color = C.ink}) => {
  const f = useCurrentFrame();
  const v = interpolate(f, [d, d + dur], [de, a], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
  return <div style={{fontSize: size, fontWeight: 800, letterSpacing: -6, color, fontVariantNumeric: 'tabular-nums', lineHeight: 1}}>{fmt(v)}</div>;
};

const Etiqueta: React.FC<{texto: string; d?: number; color?: string}> = ({texto, d = 0, color = C.blue}) => {
  const f = useCurrentFrame(); const {fps} = useVideoConfig(); const s = sp(f, fps, d);
  return <div style={{display: 'inline-block', padding: '12px 26px', borderRadius: 99, background: color, color: '#fff', fontWeight: 700, fontSize: 34, letterSpacing: 4, textTransform: 'uppercase', transform: `scale(${s})`}}>{texto}</div>;
};

const Fila: React.FC<{nombre: string; pct: string; monto: string; d: number}> = ({nombre, pct, monto, d}) => {
  const f = useCurrentFrame(); const {fps} = useVideoConfig(); const s = sp(f, fps, d);
  const glow = interpolate(f, [d, d + 8, d + 30], [0, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '26px 8px', borderBottom: `1px solid ${C.line}`, opacity: s, transform: `translateX(${(1 - s) * -60}px)`,
      background: `rgba(255,69,58,${glow * 0.15})`, borderRadius: 14}}>
      <span style={{fontSize: 44, color: C.ink}}>{nombre} <span style={{color: C.mut}}>{pct}</span></span>
      <span style={{fontSize: 48, fontWeight: 700, color: C.red, fontVariantNumeric: 'tabular-nums'}}>{monto}</span>
    </div>
  );
};

const Anillo: React.FC<{pct: number; d?: number}> = ({pct, d = 0}) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [d, d + 30], [0, pct], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
  const r = 230, c = 2 * Math.PI * r;
  return (
    <svg width={560} height={560} viewBox="0 0 560 560">
      <circle cx={280} cy={280} r={r} stroke="rgba(48,209,88,.9)" strokeWidth={56} fill="none" />
      <circle cx={280} cy={280} r={r} stroke={C.red} strokeWidth={56} fill="none" strokeDasharray={`${(p / 100) * c} ${c}`} transform="rotate(-90 280 280)" strokeLinecap="round" />
      <text x={280} y={300} textAnchor="middle" fontSize={120} fontWeight={800} fill={C.ink} fontFamily={font}>{Math.round(p)}%</text>
      <text x={280} y={360} textAnchor="middle" fontSize={34} fill={C.mut} fontFamily={font}>se va en aportes</text>
    </svg>
  );
};

const Fito: React.FC<{x?: number; y?: number; s?: number}> = ({x = 800, y = 1180, s = 1}) => {
  const f = useCurrentFrame();
  const b = Math.sin(f / 9) * 8, blink = f % 90 > 86 ? 0.15 : 1;
  return (
    <svg viewBox="0 0 220 244" width={240 * s} style={{position: 'absolute', left: x, top: y + b, filter: 'drop-shadow(0 20px 30px rgba(0,0,0,.5))'}}>
      <rect x="92" y="198" width="10" height="22" rx="3" fill="#1b3550" /><rect x="118" y="198" width="10" height="22" rx="3" fill="#1b3550" />
      <path d="M76 232q0-16 21-16t21 16z" fill="#2f8be6" /><path d="M102 232q0-16 21-16t21 16z" fill="#2f8be6" />
      <rect x="72" y="150" width="76" height="54" rx="10" fill="#f3e9d8" /><rect x="98" y="138" width="24" height="14" fill="#1b3550" />
      <circle cx="68" cy="158" r="9" fill="#2f8be6" /><circle cx="152" cy="158" r="9" fill="#2f8be6" />
      <g transform={`rotate(${Math.sin(f / 14) * 4} 110 140)`}>
        <rect x="107" y="18" width="7" height="28" rx="3" fill="#1b3550" /><circle cx="110" cy="14" r="11" fill="#2f8be6" />
        <rect x="26" y="72" width="16" height="62" rx="8" fill="#2f8be6" /><rect x="178" y="72" width="16" height="62" rx="8" fill="#2f8be6" />
        <rect x="36" y="44" width="148" height="96" rx="20" fill="#e3d4bc" /><rect x="44" y="44" width="140" height="92" rx="18" fill="#f6eddf" />
        <g transform={`translate(0 ${90 * (1 - blink)}) scale(1 ${blink})`}>
          <circle cx="84" cy="90" r="25" fill="#0f2a44" /><circle cx="144" cy="90" r="25" fill="#0f2a44" />
          <circle cx="92" cy="81" r="8" fill="#fff" /><circle cx="152" cy="81" r="8" fill="#fff" />
        </g>
      </g>
    </svg>
  );
};

const Pasos: React.FC<{size: number}> = ({size}) => {
  const f = useCurrentFrame();
  const k = [[0, 1000000], [s(0.6), 890000], [s(2.4), 860000], [s(3.9), 830000]];
  let v = 1000000;
  for (let i = 1; i < k.length; i++) v -= interpolate(f, [k[i][0] + 4, k[i][0] + 18], [0, k[i - 1][1] - k[i][1]], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
  return <div style={{fontSize: size, fontWeight: 800, letterSpacing: -3, color: C.green, fontVariantNumeric: 'tabular-nums'}}>{fmt(v)}</div>;
};

/* ---------- Subtítulos palabra por palabra ---------- */
const Subs: React.FC<{frases: Linea[]}> = ({frases}) => {
  const f = useCurrentFrame(); const {fps} = useVideoConfig(); const t = f / fps;
  const fr = frases.find((x) => t >= x.de && t < x.a);
  if (!fr) return null;
  const words = fr.texto.split(' ');
  const per = (fr.a - fr.de) / words.length;
  const i = Math.min(words.length - 1, Math.floor((t - fr.de) / per));
  // muestra grupos de hasta 3 palabras, resalta la actual
  const g0 = Math.floor(i / 3) * 3;
  return (
    <div style={{position: 'absolute', left: 60, right: 60, top: 1500, textAlign: 'center', fontSize: 76, fontWeight: 800, lineHeight: 1.1, letterSpacing: -1}}>
      {words.slice(g0, g0 + 3).map((w, k) => {
        const on = g0 + k === i;
        const s = sp(f, fps, Math.round((fr.de + (g0 + k) * per) * fps), 12);
        const clave = /\$|%|\d/.test(w);
        return <span key={k} style={{display: 'inline-block', margin: '0 12px', color: on ? (clave ? C.yellow : '#fff') : 'rgba(255,255,255,.55)', transform: `scale(${on ? 1 + 0.08 * s : 1})`, textShadow: '0 6px 24px rgba(0,0,0,.8)'}}>{w}</span>;
      })}
    </div>
  );
};

const Progreso: React.FC<{total: number}> = ({total}) => {
  const f = useCurrentFrame();
  return <div style={{position: 'absolute', top: 0, left: 0, height: 10, width: `${(f / total) * 100}%`, background: `linear-gradient(90deg, ${C.blue}, ${C.green})`}} />;
};

const Centro: React.FC<{children: React.ReactNode; top?: number}> = ({children, top = 300}) => (
  <AbsoluteFill style={{alignItems: 'center', paddingTop: top, fontFamily: font, color: C.ink}}>{children}</AbsoluteFill>
);

/* ---------- El reel: sueldo neto ---------- */
const s = (x: number) => Math.round(x * FPS);
export const SueldoNeto: React.FC<Guion> = ({frases, duracion}) => {
  const total = s(duracion);
  return (
    <AbsoluteFill style={{fontFamily: font}}>
      <Fondo />
      {/* 0-2.4 gancho */}
      <Sequence from={0} durationInFrames={s(2.4)}>
        <Centro top={420}>
          <Etiqueta texto="Tu sueldo" />
          <div style={{height: 40}} />
          <Cuenta de={1000000} a={830000} d={18} dur={30} size={190} />
          <div style={{fontSize: 56, color: C.mut, marginTop: 30}}>¿y el resto?</div>
        </Centro>
      </Sequence>
      {/* 2.4-4.4 "pasa en tu recibo" */}
      <Sequence from={s(2.4)} durationInFrames={s(2)}>
        <Centro top={360}>
          <div style={{fontSize: 34, color: C.mut, letterSpacing: 10, textTransform: 'uppercase'}}>Paso</div>
          <div style={{fontSize: 420, fontWeight: 800, letterSpacing: -20, lineHeight: 1, background: 'linear-gradient(180deg,#fff,#6b7280)', WebkitBackgroundClip: 'text', color: 'transparent'}}>01</div>
          <div style={{fontSize: 44, color: C.mut}}>abrí tu recibo de sueldo</div>
        </Centro>
      </Sequence>
      {/* 4.4-11 recibo con filas */}
      <Sequence from={s(4.4)} durationInFrames={s(6.6)}>
        <Centro top={260}>
          <Ventana titulo="recibo-de-sueldo.pdf">
            <div style={{display: 'flex', justifyContent: 'space-between', fontSize: 40, color: C.mut, paddingBottom: 16}}><span>Sueldo bruto</span><span style={{color: C.ink, fontWeight: 700}}>$1.000.000</span></div>
            <Fila nombre="Jubilación" pct="11%" monto="-$110.000" d={s(0.6)} />
            <Fila nombre="PAMI" pct="3%" monto="-$30.000" d={s(2.4)} />
            <Fila nombre="Obra social" pct="3%" monto="-$30.000" d={s(3.9)} />
            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: 30}}>
              <span style={{fontSize: 44}}>Te queda</span>
              <Pasos size={80} />
            </div>
          </Ventana>
        </Centro>
      </Sequence>
      {/* 11-14.5 anillo */}
      <Sequence from={s(11)} durationInFrames={s(3.5)}>
        <Centro top={330}><Anillo pct={17} d={6} /></Centro>
      </Sequence>
      {/* 14.5-17.5 aguinaldo */}
      <Sequence from={s(14.5)} durationInFrames={s(3)}>
        <Centro top={420}>
          <Etiqueta texto="Ojo" color={C.red} />
          <div style={{fontSize: 96, fontWeight: 800, textAlign: 'center', lineHeight: 1.05, marginTop: 40, padding: '0 80px'}}>el aguinaldo también tiene ese 17%</div>
        </Centro>
      </Sequence>
      {/* 17.5-21 CTA */}
      <Sequence from={s(17.5)} durationInFrames={s(duracion - 17.5)}>
        <Centro top={330}>
          <Ventana titulo="calculadora · sueldo neto" w={820}>
            <div style={{fontSize: 40, color: C.mut}}>Tu bruto</div>
            <div style={{fontSize: 90, fontWeight: 800, margin: '6px 0 20px'}}>$ ________</div>
            <div style={{background: C.blue, color: '#fff', textAlign: 'center', padding: 26, borderRadius: 20, fontSize: 44, fontWeight: 700}}>Calcular mi neto</div>
          </Ventana>
          <div style={{fontSize: 52, marginTop: 50, fontWeight: 700}}>Guardalo · link en la bio</div>
        </Centro>
      </Sequence>
      <Fito />
      <Subs frases={frases} />
      <div style={{position: 'absolute', bottom: 70, width: '100%', textAlign: 'center', color: C.mut, fontSize: 26}}>Aportes: Ley 24.241, 19.032 y 23.660 · sin Ganancias</div>
      <Progreso total={total} />
    </AbsoluteFill>
  );
};

const ejemplo: Guion = {cuenta: 'Plata clara', duracion: 21, frases: []};
registerRoot(() => (
  <Composition id="SueldoNeto" component={SueldoNeto as unknown as React.FC<Record<string, unknown>>} width={W} height={H} fps={FPS}
    durationInFrames={s(21)} defaultProps={ejemplo as unknown as Record<string, unknown>}
    calculateMetadata={({props}) => ({durationInFrames: s((props as unknown as Guion).duracion)})} />
));

