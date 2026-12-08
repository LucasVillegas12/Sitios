import React from 'react';
import {AbsoluteFill, useCurrentFrame, interpolate, Easing} from 'remotion';
import {F} from './lib';
import {FuenteCtx, sp} from './reel3d';
import {N, FondoNoche, Panel, Kicker, Pill, Numero, Gente, useFuente} from './noche';
import {cl, Cuenta} from './kit';
import {ORDEN, DUR_HAM, c, g, grupos, esClave, useGrupo, Montaje, Plano, cortes, Sonido, D} from './hamlib';

/* VIDEO 2 · estilo NOCHE (referencia @_mati.alvez): fondo negro con bokeh y grilla, paneles de app oscuros que entran con resorte,
   números gigantes 3D, gente voxel, subtítulos de 1-2 palabras con la cifra en caja azul. Sin hamburguesa 3D: las capas son filas de app. */
export const DUR_HAMN = DUR_HAM;
const CLAVES: Record<string, string[]> = {gancho: ['hamburguesa'], pan: ['pan'], relleno: ['larga', 'carne'], vida: ['día', 'plato'], cuenta: ['cuenta', 'hora'], aclara: ['promedio', 'orden'], revela: ['horas', 'kilómetros'], cta: ['FitCuenta', 'Mándaselo']};
const GS = Object.fromEntries(ORDEN.map((id) => [id, grupos(id, 2, CLAVES[id], true)]));

const SubN: React.FC<{id: string}> = ({id}) => {
  const x = useGrupo(id, GS[id]); if (!x) return null;
  const k = interpolate(x.dt, [0, 0.12], [0.6, 1], {...cl, easing: Easing.out(Easing.back(2.5))});
  const clave = esClave(x.g.us[0], CLAVES[id]); const txt = x.g.us.map((u) => u.txt).join(' ');
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 1450, display: 'flex', justifyContent: 'center', transform: `scale(${k})`}}>
      {clave ? (
        <div style={{position: 'relative', background: N.azul, border: '3px solid #c9d4ff', padding: '6px 26px 12px', fontFamily: F.serif, fontStyle: 'italic', fontSize: 112, color: '#fff', lineHeight: 1.05}}>
          {txt}
          {[[-9, -9], [-9, 'r'], ['b', -9], ['b', 'r']].map(([a, cc], j) => <div key={j} style={{position: 'absolute', width: 14, height: 14, background: '#fff', border: '2px solid #4a6cff', [a === 'b' ? 'bottom' : 'top']: -9, [cc === 'r' ? 'right' : 'left']: -9}} />)}
        </div>
      ) : <div style={{fontFamily: F.texto, fontWeight: 700, fontSize: 96, color: '#fff', textShadow: '0 6px 30px rgba(0,0,0,.8)', letterSpacing: '-0.02em'}}>{txt}</div>}
    </div>
  );
};

/* fila de la app: ícono + nombre + valor; "on" la enciende */
const Fila: React.FC<{e: string; n: string; v: string; on?: boolean; d?: number; col?: string}> = ({e, n, v, on = true, d = -6, col}) => {
  const f = useCurrentFrame(); const k = sp(f, d, 12, 0.5);
  return (
    <div style={{display: 'flex', alignItems: 'center', gap: 20, padding: '16px 0', borderBottom: `1px solid ${N.borde}`, opacity: (on ? 1 : 0.28) * Math.min(1, k * 2), transform: `translateX(${(1 - k) * 120}px)`}}>
      <div style={{width: 76, height: 76, borderRadius: 18, background: on ? (col ?? N.naranja) : '#262932', display: 'grid', placeItems: 'center', fontSize: 44}}>{e}</div>
      <span style={{flex: 1, fontSize: 44, fontWeight: 700}}>{n}</span><span style={{fontSize: 46, fontWeight: 800, color: on ? '#fff' : N.mut}}>{v}</span>
    </div>
  );
};
const Barra: React.FC<{d: number; pct: number; col?: string; alto?: number}> = ({d, pct, col = N.naranja, alto = 54}) => {
  const f = useCurrentFrame(); const k = interpolate(f, [d, d + 24], [0, pct], {...cl, easing: Easing.out(Easing.cubic)});
  return <div style={{height: alto, borderRadius: alto / 2, background: '#262932', overflow: 'hidden'}}><div style={{width: `${k}%`, height: '100%', background: col, borderRadius: alto / 2, boxShadow: `0 0 30px ${col}99`}} /></div>;
};
const Teclado: React.FC<{txt: string; d: number; label: string}> = ({txt, d, label}) => {
  const f = useCurrentFrame(); const n = Math.max(0, Math.floor((f - d) / 3));
  return (
    <div style={{background: '#0d0f14', border: `2px solid ${N.naranja}`, borderRadius: 20, padding: '14px 24px', marginBottom: 18}}>
      <div style={{fontSize: 26, color: N.mut}}>{label}</div>
      <div style={{fontSize: 70, fontWeight: 800}}>{txt.slice(0, n)}<span style={{opacity: f % 16 < 8 ? 1 : 0, color: N.naranja}}>|</span></div>
    </div>
  );
};
const Dial: React.FC<{d: number}> = ({d}) => {
  const f = useCurrentFrame(); const k = interpolate(f, [d, d + 22], [0, 1], {...cl, easing: Easing.out(Easing.cubic)});
  const a = -90 + k * (5 / 8) * 180;
  return (
    <svg width="780" height="440" viewBox="0 0 780 440">
      <path d="M 200 300 A 190 190 0 0 1 580 300" fill="none" stroke="#262932" strokeWidth="34" strokeLinecap="round" />
      <g transform={`rotate(${a} 390 300)`}><line x1="390" y1="300" x2="390" y2="140" stroke={N.naranja} strokeWidth="14" strokeLinecap="round" /></g>
      <circle cx="390" cy="300" r="22" fill="#fff" />
      <text x="390" y="420" textAnchor="middle" fontSize="80" fontWeight="900" fill="#fff" fontFamily={F.texto}>{(k * 5).toFixed(1).replace('.0', '').replace('.', ',')} km/h</text>
    </svg>
  );
};
const Reloj: React.FC<{d: number}> = ({d}) => {
  const f = useCurrentFrame(); const m = Math.round(interpolate(f, [d, d + 30], [0, 172], {...cl, easing: Easing.out(Easing.cubic)}));
  return <span style={{fontSize: 200, fontWeight: 900, fontFamily: F.texto}}>{Math.floor(m / 60)}:{String(m % 60).padStart(2, '0')} <span style={{fontSize: 70, color: N.mut}}>h</span></span>;
};

const PLANOS: Record<string, Plano[]> = {
  gancho: [
    [0, <><Kicker txt="P E D I D O" top={190} d={-6} /><Panel x={110} y={300} w={860} d={-6}><div style={{fontSize: 30, color: N.mut, letterSpacing: '.2em'}}>1 UNIDAD · 280 G · SIN PAPAS</div><Fila e="🍔" n="Doble con queso" v="762" d={-6} /><div style={{marginTop: 18}}><Barra d={-6} pct={38} /></div></Panel></>],
    ['queso', <><Numero txt="762" d={-8} top={330} size={2.4} /><Pill txt="CALORÍAS" x={330} y={1180} d={4} /></>],
    ['setecientas', <><Panel x={110} y={380} w={860} d={-6} claro><div style={{fontSize: 40, fontWeight: 700}}>Esta hamburguesa tiene</div><div style={{fontSize: 210, fontWeight: 900, lineHeight: 1}}>762 <span style={{color: N.naranja, fontSize: 90}}>kcal</span></div></Panel></>],
  ],
  pan: [
    [0, <><Kicker txt="C A P A   1" top={210} d={-6} /><Panel x={110} y={320} w={860} d={-6}><Fila e="🍞" n="Pan" v="123" d={-6} /><Fila e="🥩" n="Carne doble" v="…" on={false} d={-2} col="#8a5cc7" /><Fila e="🧀" n="Queso" v="…" on={false} d={2} col="#c9a14a" /><Fila e="🥫" n="Salsa" v="…" on={false} d={6} col="#d14b6b" /></Panel></>],
    ['El', <><Numero txt="123" d={-8} top={300} size={2.4} /><Pill txt="SOLO EL PAN" x={310} y={1120} d={2} /></>],
    ['Media', <><Panel x={90} y={300} w={900} d={-6}><div style={{display: 'flex', justifyContent: 'space-between', fontSize: 34, color: N.mut}}><span>Camino</span><span>5 km/h</span></div><div style={{fontSize: 190, fontWeight: 900, textAlign: 'center'}}>28 min</div><Barra d={-6} pct={16} col={N.verde} /><div style={{fontSize: 70, fontWeight: 900, textAlign: 'center', marginTop: 24, color: N.verde}}>2,3 km</div></Panel></>],
  ],
  relleno: [
    [0, <><Kicker txt="C A P A S   2 - 4" top={210} d={-6} /><Panel x={110} y={320} w={860} d={-6}><Fila e="🍞" n="Pan" v="123" on={false} d={-6} /><Fila e="🥩" n="Carne doble" v="●" d={-6} col="#8a5cc7" /><Fila e="🧀" n="Queso" v="…" on={false} d={-6} col="#c9a14a" /><Fila e="🥫" n="Salsa" v="…" on={false} d={-6} col="#d14b6b" /></Panel></>],
    ['queso', <><Kicker txt="C A P A S   2 - 4" top={210} d={-6} /><Panel x={110} y={320} w={860} d={-6}><Fila e="🍞" n="Pan" v="123" on={false} d={-6} /><Fila e="🥩" n="Carne doble" v="●" on={false} d={-6} col="#8a5cc7" /><Fila e="🧀" n="Queso" v="●" d={-6} col="#c9a14a" /><Fila e="🥫" n="Salsa" v="●" d={-6} col="#d14b6b" /></Panel></>],
    ['seiscientas', <><Numero txt="639" d={-8} top={300} size={2.4} /><Pill txt="MÁS" x={430} y={1120} d={2} /></>],
    ['Esa', <><Panel x={90} y={330} w={900} d={-6}><div style={{display: 'flex', justifyContent: 'space-between', fontSize: 34, color: N.mut}}><span>Camino</span><span>tramo 2</span></div><div style={{fontSize: 150, fontWeight: 900, textAlign: 'center', letterSpacing: '.2em', color: N.mut}}>· · · · ·</div><Barra d={-40} pct={16} col={N.verde} /><div style={{height: 14}} /><Barra d={-4} pct={100} col={N.naranja} /></Panel><Gente cols={8} d={-6} top={820} alto={520} /></>],
  ],
  vida: [
    [0, <><Kicker txt="T U   D Í A" top={210} d={-6} /><Panel x={90} y={320} w={900} d={-6}><div style={{display: 'grid', gridTemplateColumns: 'repeat(10, 1fr)', gap: 10, height: 330, alignItems: 'end'}}>{new Array(10).fill(0).map((_, i) => <div key={i} style={{height: i < 4 ? '100%' : '40%', background: i < 4 ? N.naranja : '#262932', borderRadius: 10, boxShadow: i < 4 ? `0 0 24px ${N.naranja}88` : 'none'}} />)}</div><div style={{fontSize: 60, fontWeight: 900, marginTop: 20}}>4 de cada 10</div></Panel></>],
    ['día', <><Panel x={90} y={360} w={900} d={-6}><div style={{display: 'flex', justifyContent: 'space-between', fontSize: 40, color: N.mut}}><span>Día de referencia</span><span>2.000 kcal</span></div><div style={{margin: '26px 0'}}><Barra d={-6} pct={38} alto={90} /></div><div style={{fontSize: 140, fontWeight: 900}}>38 %</div></Panel></>],
    ['solo', <><Panel x={150} y={380} w={780} d={-6} claro rot={-3}><div style={{fontSize: 150, textAlign: 'center'}}>🍔</div><div style={{fontSize: 60, fontWeight: 800, textAlign: 'center'}}>Un solo plato</div></Panel></>],
  ],
  cuenta: [
    [0, <><Kicker txt="L A   C U E N T A" top={210} d={-6} /><Panel x={90} y={320} w={900} d={-6}><div style={{fontSize: 40, color: N.mut}}>Calorías de la hamburguesa</div><div style={{fontSize: 130, fontWeight: 900}}>762</div><div style={{fontSize: 40, color: N.mut, marginTop: 14}}>÷ kcal por hora</div><div style={{fontSize: 130, fontWeight: 900, color: N.naranja}}>?</div></Panel></>],
    ['persona', <><Panel x={110} y={280} w={860} d={-6}><Teclado txt="70 kg" d={-6} label="Tu peso" /></Panel><Gente cols={5} d={-6} top={640} alto={720} salta={c('cuenta', 'setenta')} /></>],
    ['caminando', <><Panel x={150} y={300} w={780} d={-6}><div style={{fontSize: 34, color: N.mut}}>Ritmo de caminata</div><Dial d={-6} /></Panel></>],
    ['gasta', <><Numero txt="266" d={-8} top={300} size={2.4} /><Pill txt="CADA HORA" x={330} y={1120} d={2} color={N.verde} /></>],
  ],
  aclara: [
    [0, <><Panel x={110} y={420} w={860} d={-6} claro><div style={{display: 'flex', gap: 22, alignItems: 'center'}}><div style={{width: 90, height: 90, borderRadius: 22, background: N.naranja, display: 'grid', placeItems: 'center', fontSize: 52}}>ℹ</div><div><div style={{fontSize: 30, color: '#7a7268'}}>AVISO</div><div style={{fontSize: 64, fontWeight: 800}}>Es un promedio</div></div></div></Panel></>],
    ['no', <><Panel x={110} y={420} w={860} d={-6} claro rot={2}><div style={{fontSize: 90, fontWeight: 900, textDecoration: 'line-through', color: '#b0a89c', textAlign: 'center'}}>una orden</div></Panel></>],
    ['comer', <><Panel x={150} y={380} w={780} d={-6}><div style={{fontSize: 200, textAlign: 'center'}}>🍔</div><div style={{fontSize: 80, fontWeight: 900, textAlign: 'center', color: N.verde}}>✓ está bien</div></Panel></>],
  ],
  revela: [
    [0, <><Kicker txt="D I V I S I Ó N" top={210} d={-6} /><Panel x={90} y={340} w={900} d={-6}><div style={{fontSize: 150, fontWeight: 900, textAlign: 'center', lineHeight: 1.1}}>762<div style={{fontSize: 60, color: N.mut}}>entre</div>266</div></Panel></>],
    ['casi', <><Panel x={90} y={340} w={900} d={-6}><div style={{textAlign: 'center', color: N.naranja, textShadow: `0 0 60px ${N.naranja}`}}><Reloj d={-6} /></div><div style={{fontSize: 56, fontWeight: 800, textAlign: 'center', color: N.mut}}>casi 3 horas</div></Panel></>],
    ['Catorce', <><Numero txt="14" d={-8} top={300} size={2.6} /><Pill txt="KILÓMETROS" x={290} y={1130} d={2} color={N.verde} /></>],
  ],
  cta: [
    [0, <><Panel x={90} y={300} w={900} d={-6}><div style={{display: 'flex', justifyContent: 'space-between', fontSize: 36, fontWeight: 800, marginBottom: 14}}><span>FitCuenta</span><span style={{color: N.mut}}>Calculadora</span></div><Teclado txt="762 kcal" d={-6} label="Tu comida" /><div style={{background: N.naranja, borderRadius: 18, padding: '22px 0', textAlign: 'center', fontSize: 48, fontWeight: 800}}>Calcular mi camino</div></Panel></>],
    ['Mándaselo', <><Panel x={110} y={300} w={860} d={-6}><div style={{fontSize: 44, fontWeight: 800, marginBottom: 14}}>Enviar a</div>{['@amigo', '@hermano', '@grupo'].map((n, i) => <Fila key={n} e="👤" n={n} v="Enviado ✓" d={-6 + i * 5} col={['#3d6fd8', '#2e9e6a', '#d14b6b'][i]} />)}</Panel></>],
  ],
};

export const HamNoche: React.FC = () => {
  const fuente = useFuente();
  const cs = cortes(PLANOS);
  return (
    <FuenteCtx.Provider value={fuente}>
      <AbsoluteFill style={{background: N.fondo}}>
        {ORDEN.map((id, i) => <Montaje key={id} id={id} flash fuerza={0.8} fondo={<FondoNoche seed={i + 1} />} sub={<SubN id={id} />} planos={PLANOS[id].map(([en, el]) => [en, <AbsoluteFill style={{transform: 'translateY(130px)'}}>{el}</AbsoluteFill>] as Plano)} />)}
        <Sonido musica="musica-noche" vol={0.2} cortes={cs}
          stamps={[g('gancho', 'setecientas'), g('pan', 'ciento'), g('relleno', 'seiscientas'), g('cuenta', 'doscientas'), g('revela', 'casi'), g('revela', 'Catorce')]}
          pops={[g('pan', 'Media'), g('vida', 'cuatro'), g('cuenta', 'persona'), g('cuenta', 'caminando'), g('aclara', 'orden'), g('cta', 'Mándaselo')]} />
      </AbsoluteFill>
    </FuenteCtx.Provider>
  );
};
export const _ = D;
