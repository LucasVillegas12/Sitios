import React from 'react';
import {AbsoluteFill, useCurrentFrame, interpolate, Easing} from 'remotion';
import {Papel, Titulo, Sticker, Tarjeta3D, Marcador, Fito, Progreso, F, P, s2f} from './lib';
import {cl} from './kit';
import {ORDEN, DUR_HAM, T, c, g, grupos, esClave, useGrupo, Montaje, Plano, cortes, Sonido, Grp} from './hamlib';

/* VIDEO 3 · estilo PAPEL / editorial (lib.tsx): papel con grano, titulares Anton, serif itálica, stickers, tarjetas 3D,
   hamburguesa ilustrada plana con tinta, ruta dibujada a mano y Fito en el medio. */
export const DUR_HAMP = DUR_HAM;
const CLAVES: Record<string, string[]> = {gancho: ['hamburguesa'], pan: ['pan', 'hora'], relleno: ['larga'], vida: ['día'], cuenta: ['cuenta', 'hora'], aclara: ['promedio', 'orden'], revela: ['horas', 'kilómetros'], cta: ['FitCuenta', 'Mándaselo']};
const GS = Object.fromEntries(ORDEN.map((id) => [id, grupos(id, 5)]));

const SubP: React.FC<{id: string}> = ({id}) => {
  const x = useGrupo(id, GS[id]); if (!x) return null;
  return (
    <div style={{position: 'absolute', top: 150, left: 80, right: 80, fontFamily: F.serif, fontSize: 96, lineHeight: 1.04, color: P.tinta}}>
      {x.g.us.map((u, i) => {
        const a = interpolate(x.dt - i * 0.05, [0, 0.1], [0, 1], cl);
        return <span key={i} style={{display: 'inline-block', opacity: a, transform: `translateY(${(1 - a) * 18}px)`, color: esClave(u, CLAVES[id]) ? P.rojo : P.tinta, marginRight: 22, fontWeight: esClave(u, CLAVES[id]) ? 700 : 400}}>{u.txt}</span>;
      })}
    </div>
  );
};

/* hamburguesa ilustrada plana: capas con contorno de tinta; sep las separa, foco apaga el resto */
const COL: Record<Grp, string> = {pan: '#e3a23f', carne: '#6b3b25', queso: '#ffcf33', salsa: '#e5372b'};
const CAPAS: {g: Grp; h: number}[] = [{g: 'pan', h: 70}, {g: 'salsa', h: 16}, {g: 'carne', h: 62}, {g: 'queso', h: 12}, {g: 'carne', h: 62}, {g: 'queso', h: 12}, {g: 'pan', h: 100}];
const BurgerP: React.FC<{x: number; y: number; w?: number; sep: number; foco?: Grp[]; rot?: number; d?: number}> = ({x, y, w = 560, sep, foco, rot = -4, d = -6}) => {
  const f = useCurrentFrame(); const k = interpolate(f, [d, d + 10], [0, 1], {...cl, easing: Easing.out(Easing.back(1.6))});
  const tot = CAPAS.reduce((a, b) => a + b.h, 0) + 6 * sep * 70; let acc = 0;
  return (
    <svg width={w} height={tot + 60} viewBox={`0 0 560 ${tot + 60}`} style={{position: 'absolute', left: x, top: y, transform: `rotate(${rot}deg) scale(${0.6 + 0.4 * k})`, opacity: k, overflow: 'visible', filter: 'drop-shadow(0 30px 30px rgba(60,40,20,.3))'}}>
      {CAPAS.slice().map((cp, i) => {
        const yy = tot + 30 - acc - cp.h - i * sep * 70; acc += cp.h; const on = !foco || foco.includes(cp.g);
        const top = i === 6;
        return (
          <g key={i} opacity={on ? 1 : 0.18}>
            {top ? <path d={`M20 ${yy + cp.h} Q20 ${yy} 280 ${yy} Q540 ${yy} 540 ${yy + cp.h} Z`} fill={COL.pan} stroke={P.tinta} strokeWidth="6" strokeLinejoin="round" />
              : cp.g === 'queso' ? <path d={`M10 ${yy} L550 ${yy} L500 ${yy + cp.h + 14} L280 ${yy + cp.h} L60 ${yy + cp.h + 14} Z`} fill={COL.queso} stroke={P.tinta} strokeWidth="6" strokeLinejoin="round" />
              : <rect x={cp.g === 'salsa' ? 30 : 14} y={yy} width={cp.g === 'salsa' ? 500 : 532} height={cp.h} rx={cp.g === 'pan' ? 30 : 26} fill={COL[cp.g]} stroke={P.tinta} strokeWidth="6" />}
            {top && [[150, 40], [240, 25], [330, 34], [420, 46], [200, 70], [380, 74]].map(([sx, sy], k) => <ellipse key={k} cx={sx} cy={yy + sy} rx="12" ry="6" fill="#fff6dc" stroke={P.tinta} strokeWidth="2.5" transform={`rotate(${k * 30 - 40} ${sx} ${yy + sy})`} />)}
          </g>
        );
      })}
    </svg>
  );
};

/* ruta dibujada: tramo del pan (rojo, corto) y tramo del resto (azul, largo) sobre una línea punteada de 14 km */
const RUTA = 'M70 140 C 260 20, 360 260, 540 150 S 820 40, 940 180 S 760 330, 560 300 S 160 420, 130 340';
const Ruta: React.FC<{d: number; pan?: boolean; resto?: number; pin?: boolean; fin?: boolean}> = ({d, pan = true, resto = -999, pin, fin}) => {
  const f = useCurrentFrame();
  const a = pan ? interpolate(f, [d, d + 14], [0, 16], {...cl, easing: Easing.out(Easing.cubic)}) : 0;
  const b = interpolate(f, [resto, resto + 50], [0, 84], {...cl, easing: Easing.inOut(Easing.cubic)});
  return (
    <svg width="800" height="372" viewBox="0 0 1010 470" style={{overflow: 'visible'}}>
      <path d={RUTA} pathLength={100} fill="none" stroke="#b9ad98" strokeWidth="10" strokeDasharray="1.2 1.6" strokeLinecap="round" />
      <path d={RUTA} pathLength={100} fill="none" stroke={P.rojo} strokeWidth="18" strokeLinecap="round" strokeDasharray={`${a} 200`} />
      <path d={RUTA} pathLength={100} fill="none" stroke={P.azul} strokeWidth="18" strokeLinecap="round" strokeDasharray={`${b} 200`} strokeDashoffset={-16} />
      <circle cx="70" cy="140" r="20" fill={P.tinta} />
      {fin && <g><circle cx="130" cy="340" r="26" fill={P.verde} stroke="#fff" strokeWidth="6" /><text x="130" y="350" textAnchor="middle" fontSize="30" fill="#fff" fontFamily={F.titulo}>14</text></g>}
      {pin && <text x="48" y="108" fontSize="34" fontFamily={F.mono} fill={P.tinta}>SALIDA</text>}
    </svg>
  );
};
const Mono: React.FC<{x: number; y: number; txt: string; size?: number; color?: string; d?: number}> = ({x, y, txt, size = 38, color = P.mut, d = -6}) => {
  const f = useCurrentFrame(); const a = interpolate(f, [d, d + 8], [0, 1], cl);
  return <div style={{position: 'absolute', left: x, top: y, fontFamily: F.mono, fontSize: size, color, opacity: a}}>{txt}</div>;
};
const Telefono: React.FC<{d: number; x: number; y: number}> = ({d, x, y}) => {
  const f = useCurrentFrame(); const typed = '762 kcal'.slice(0, Math.max(0, Math.floor((f - d - 4) / 3))); const res = f > d + 40;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: 520, height: 900, borderRadius: 80, background: '#111', padding: 18, boxShadow: '0 60px 90px rgba(60,40,20,.35)', transform: 'rotate(-4deg)'}}>
      <div style={{width: '100%', height: '100%', borderRadius: 64, background: '#f2f2f7', padding: '90px 34px', fontFamily: F.texto}}>
        <div style={{fontSize: 30, color: P.mut}}>FitCuenta</div>
        <div style={{fontSize: 52, fontWeight: 800, margin: '6px 0 36px'}}>Calculadora</div>
        <div style={{background: '#fff', borderRadius: 22, padding: 26}}><div style={{fontSize: 26, color: P.mut}}>Tu comida</div><div style={{fontSize: 60, fontWeight: 700}}>{typed}<span style={{opacity: f % 20 < 10 ? 1 : 0}}>|</span></div></div>
        <div style={{background: res ? P.verde : P.azul, color: '#fff', borderRadius: 22, padding: 26, textAlign: 'center', fontSize: 38, fontWeight: 700, marginTop: 24}}>{res ? '≈ 3 h · 14 km' : 'Calcular'}</div>
      </div>
    </div>
  );
};
const Plato: React.FC<{d: number}> = ({d}) => {
  const f = useCurrentFrame();
  return (
    <div style={{position: 'absolute', left: 90, top: 560, width: 900, display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 22}}>
      {new Array(10).fill(0).map((_, i) => { const on = i < 4 && f > d + i * 3; return <div key={i} style={{aspectRatio: '1', borderRadius: '50%', border: `7px solid ${P.tinta}`, background: on ? P.rojo : '#fff8', display: 'grid', placeItems: 'center', fontFamily: F.titulo, fontSize: 60, color: '#fff', transform: `scale(${on ? 1 : 0.92})`}}>{on ? '●' : ''}</div>; })}
    </div>
  );
};
const Barra: React.FC<{d: number; pct: number; y: number}> = ({d, pct, y}) => {
  const f = useCurrentFrame(); const k = interpolate(f, [d, d + 22], [0, pct], {...cl, easing: Easing.out(Easing.cubic)});
  return <div style={{position: 'absolute', left: 90, top: y, width: 900, height: 110, borderRadius: 14, border: `7px solid ${P.tinta}`, background: '#fff8', overflow: 'hidden'}}><div style={{width: `${k}%`, height: '100%', background: P.rojo}} /></div>;
};

const PLANOS: Record<string, Plano[]> = {
  gancho: [
    [0, <><BurgerP x={250} y={420} w={600} sep={0} /><Titulo texto="762" d={-6} size={330} top={1130} color={P.rojo} subrayado={false} /></>],
    ['doble', <><BurgerP x={150} y={380} w={780} sep={0.25} rot={3} /><Sticker texto="doble" x={720} y={1180} rot={8} d={-4} fondo={P.azul} /></>],
    ['setecientas', <><Titulo texto="762" d={-8} size={520} top={420} color={P.rojo} /><Sticker texto="kcal" x={560} y={1020} rot={-6} d={2} fondo={P.tinta} /></>],
    ['calorías', <><BurgerP x={330} y={900} w={420} sep={0} rot={5} /><Sticker texto="¡762 kcal!" x={200} y={600} rot={-7} d={-4} size={130} /></>],
  ],
  pan: [
    [0, <><BurgerP x={200} y={400} w={680} sep={0.9} rot={-3} /></>],
    ['El', <><BurgerP x={200} y={400} w={680} sep={0.9} rot={-3} foco={['pan']} /><Sticker texto="pan" x={760} y={470} rot={8} d={-4} fondo={P.amarillo} color={P.tinta} /></>],
    ['ciento', <><Titulo texto="123" d={-8} size={500} top={430} /><Sticker texto="solo el pan" x={200} y={1020} rot={-5} d={4} fondo={P.amarillo} color={P.tinta} /></>],
    ['Media', <><Tarjeta3D x={100} y={470} w={880} rot={-2} d={-6}><div style={{fontFamily: F.mono, fontSize: 30, color: P.mut}}>RUTA · A 5 KM/H</div><Ruta d={-6} pin /></Tarjeta3D><Sticker texto="28 min" x={600} y={1130} rot={6} d={6} size={110} /></>],
  ],
  relleno: [
    [0, <><BurgerP x={200} y={400} w={680} sep={0.9} rot={2} foco={['carne']} /></>],
    ['queso', <><BurgerP x={200} y={400} w={680} sep={0.9} rot={-2} foco={['queso', 'salsa']} /></>],
    ['seiscientas', <><Titulo texto="+639" d={-8} size={470} top={430} color={P.azul} /><Sticker texto="el resto" x={190} y={1010} rot={-5} d={4} fondo={P.tinta} /></>],
    ['Esa', <><Tarjeta3D x={100} y={470} w={880} rot={2} d={-6}><div style={{fontFamily: F.mono, fontSize: 30, color: P.mut}}>RUTA · LA PARTE LARGA</div><Ruta d={-30} resto={-4} pin /></Tarjeta3D></>],
  ],
  vida: [
    [0, <><Plato d={-6} /><Sticker texto="4 de cada 10" x={260} y={1120} rot={-5} d={4} size={90} /></>],
    ['día', <><Barra d={-6} pct={38} y={520} /><Titulo texto="38 %" d={-4} size={330} top={700} color={P.rojo} /><Mono x={90} y={1190} txt="DÍA DE 2.000 KCAL · FDA" /></>],
    ['solo', <><BurgerP x={250} y={560} w={600} sep={0} rot={-3} /><div style={{position: 'absolute', left: 130, top: 1040, width: 820, height: 50, borderRadius: 25, background: '#fff', border: `6px solid ${P.tinta}`}} /></>],
  ],
  cuenta: [
    [0, <><Tarjeta3D x={80} y={480} w={920} rot={-3} d={-6}><div style={{fontFamily: F.mono, fontSize: 30, color: P.mut}}>LA CUENTA</div><div style={{fontFamily: F.titulo, fontSize: 200, lineHeight: 1}}>762 ÷ <span style={{color: P.rojo}}>?</span></div></Tarjeta3D></>],
    ['persona', <><Fito x={300} y={600} size={560} gesto="senala" /><Sticker texto="70 kg" x={90} y={560} rot={-8} d={-4} fondo={P.azul} size={110} /></>],
    ['caminando', <><Fito x={300} y={600} size={560} gesto="saluda" /><Sticker texto="5 km/h" x={640} y={520} rot={7} d={-4} size={110} /></>],
    ['gasta', <><Titulo texto="266" d={-8} size={520} top={430} /><Sticker texto="kcal por hora" x={150} y={1010} rot={-4} d={4} fondo={P.verde} /><Mono x={90} y={1230} txt="3,8 MET × 70 kg" size={44} /></>],
  ],
  aclara: [
    [0, <><Tarjeta3D x={100} y={520} w={880} rot={-3} d={-6}><div style={{fontFamily: F.mono, fontSize: 30, color: P.mut}}>OJO</div><div style={{fontFamily: F.titulo, fontSize: 190, lineHeight: 1, textTransform: 'uppercase'}}>Promedio</div></Tarjeta3D></>],
    ['no', <><Tarjeta3D x={100} y={520} w={880} rot={2} d={-6}><div style={{fontFamily: F.titulo, fontSize: 190, lineHeight: 1, textTransform: 'uppercase', color: P.mut}}>una orden</div></Tarjeta3D><Marcador x={140} y={600} w={800} h={260} d={2} /></>],
    ['comer', <><BurgerP x={250} y={520} w={600} sep={0} rot={-3} /><Sticker texto="está bien ✓" x={200} y={1220} rot={-5} d={-4} fondo={P.verde} size={110} /></>],
  ],
  revela: [
    [0, <><Tarjeta3D x={80} y={500} w={920} rot={-2} d={-6}><div style={{fontFamily: F.mono, fontSize: 30, color: P.mut}}>762 ÷ 266</div><div style={{fontFamily: F.titulo, fontSize: 260, lineHeight: 1}}>762<br /><span style={{color: P.mut, fontSize: 110}}>entre</span><br />266</div></Tarjeta3D></>],
    ['casi', <><Titulo texto="casi 3 horas" d={-8} size={300} top={400} color={P.rojo} /><Marcador x={60} y={420} w={940} h={330} d={6} /><Sticker texto="2 h 52 min" x={300} y={1100} rot={-5} d={4} fondo={P.tinta} size={100} /></>],
    ['Catorce', <><Tarjeta3D x={100} y={470} w={880} rot={-1} d={-6}><div style={{fontFamily: F.mono, fontSize: 30, color: P.mut}}>RUTA COMPLETA</div><Ruta d={-40} resto={-30} fin /></Tarjeta3D><Titulo texto="14 km" d={-4} size={260} top={1050} color={P.verde} subrayado={false} /></>],
  ],
  cta: [
    [0, <><Telefono d={-6} x={280} y={420} /><Sticker texto="calcula la tuya" x={90} y={1330} rot={-4} d={-4} size={90} fondo={P.azul} /></>],
    ['Mándaselo', <><Titulo texto="Mándaselo" d={-8} size={250} top={520} /><Sticker texto="a un amigo" x={300} y={900} rot={-5} d={0} size={100} fondo={P.verde} /></>],
  ],
};

export const HamPapel: React.FC = () => {
  const cs = cortes(PLANOS);
  return (
    <AbsoluteFill>
      <Papel />
      {ORDEN.map((id) => <Montaje key={id} id={id} fuerza={0.8} sub={<SubP id={id} />} planos={PLANOS[id].map(([en, el]) => [en, <AbsoluteFill style={{transform: 'translateY(110px)'}}>{el}</AbsoluteFill>] as Plano)} />)}
      <Sonido musica="musica-papel" vol={0.2} cortes={cs}
        stamps={[g('gancho', 'setecientas'), g('pan', 'ciento'), g('relleno', 'seiscientas'), g('cuenta', 'doscientas'), g('revela', 'casi'), g('revela', 'Catorce')]}
        pops={[g('pan', 'Media'), g('vida', 'cuatro'), g('cuenta', 'persona'), g('cuenta', 'caminando'), g('aclara', 'orden'), g('cta', 'Mándaselo')]} />
      <Progreso total={s2f(T.DUR)} />
    </AbsoluteFill>
  );
};
export const _p = c;
