import React from 'react';
import {AbsoluteFill, Sequence, Audio, staticFile, useCurrentFrame, interpolate} from 'remotion';
import {F, s2f, FPS, SFX} from './lib';
import {FuenteCtx} from './reel3d';
import {N, FondoNoche, Subtitulos, Panel, Kicker, Pill, Numero, Gente, useFuente} from './noche';
import voz from './voz-cafen.json';

/* Reel del café en estilo "noche" (referencia principal @_mati.alvez). */
type V = Record<string, {dur: number; texto: string; palabras: {p: string; t: number}[]}>;
const VZ = voz as V;
const ORDEN = ['gancho', 'anio', 'cuenta', 'total', 'diez', 'giro', 'cta'];
const E: Record<string, {de: number; a: number}> = {};
let _t = 0;
for (const id of ORDEN) { const d = VZ[id].dur + (id === 'cta' ? 1.4 : 0.2); E[id] = {de: _t, a: _t + d}; _t += d; }
export const DUR_CAFEN = _t;
const len = (id: string) => s2f(E[id].a - E[id].de);
const w = (id: string, p: string) => s2f((VZ[id].palabras.find((x) => x.p.toLowerCase().includes(p.toLowerCase()))?.t ?? 0));

const Escena: React.FC<{id: string; claves?: string[]; children: React.ReactNode; seed?: number}> = ({id, claves = [], children, seed = 1}) => {
  const n = len(id);
  return (
    <Sequence from={s2f(E[id].de)} durationInFrames={n}>
      <Zoom n={n}><FondoNoche seed={seed} />{children}</Zoom>
      <Subtitulos pal={VZ[id].palabras} claves={claves} />
    </Sequence>
  );
};
const Zoom: React.FC<{n: number; children: React.ReactNode}> = ({n, children}) => {
  const f = useCurrentFrame();
  const s = interpolate(f, [0, n], [1, 1.05]);
  const ent = interpolate(f, [0, 5], [1.08, 1], {extrapolateRight: 'clamp'});
  const blur = interpolate(f, [0, 4], [10, 0], {extrapolateRight: 'clamp'});
  return <AbsoluteFill style={{transform: `scale(${s * ent})`, filter: `blur(${blur}px)`}}>{children}</AbsoluteFill>;
};

const Ticket: React.FC = () => (
  <>
    <div style={{background: N.rojo, color: '#fff', margin: -30, marginBottom: 20, padding: '20px 30px', borderRadius: '24px 24px 0 0', fontSize: 40, fontWeight: 800}}>Cafetería <span style={{fontWeight: 400, opacity: 0.8, fontSize: 30}}>· todos los días</span></div>
    <div style={{display: 'flex', gap: 20}}>
      {[['☕', 'Café'], ['🥐', 'Medialuna']].map(([e, n]) => (
        <div key={n} style={{flex: 1, background: '#fff', borderRadius: 18, padding: 20, textAlign: 'center', boxShadow: '0 4px 14px rgba(0,0,0,.08)'}}>
          <div style={{fontSize: 70}}>{e}</div><div style={{fontSize: 34, fontWeight: 700}}>{n}</div>
        </div>
      ))}
    </div>
    <div style={{display: 'flex', justifyContent: 'space-between', marginTop: 22, fontSize: 44, fontWeight: 800}}><span>Total</span><span>$5.000</span></div>
  </>
);
const Calendario: React.FC<{d: number}> = ({d}) => {
  const f = useCurrentFrame();
  const n = Math.round(interpolate(f, [d, d + 60], [1, 365], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}));
  return (
    <>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 18}}><b style={{fontSize: 42}}>☕ Todo el año</b><span style={{color: N.mut, fontSize: 30}}>día {n} / 365</span></div>
      <div style={{display: 'grid', gridTemplateColumns: 'repeat(21, 1fr)', gap: 6}}>
        {new Array(365).fill(0).map((_, i) => <div key={i} style={{aspectRatio: '1', borderRadius: 3, background: i < n ? N.naranja : '#262932', opacity: i < n ? 1 : 0.7}} />)}
      </div>
    </>
  );
};
const Barras: React.FC<{d: number}> = ({d}) => {
  const f = useCurrentFrame();
  return (
    <>
      <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: 20}}><b style={{fontSize: 38}}>Tu café, año por año</b><span style={{color: N.mut, fontSize: 28}}>a precio de hoy</span></div>
      <div style={{display: 'flex', alignItems: 'flex-end', gap: 14, height: 360}}>
        {new Array(10).fill(0).map((_, i) => { const k = interpolate(f, [d + i * 4, d + i * 4 + 14], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}); return (
          <div key={i} style={{flex: 1, textAlign: 'center'}}>
            <div style={{height: ((i + 1) / 10) * 330 * k, background: i === 9 ? N.naranja : '#3b4050', borderRadius: '10px 10px 4px 4px'}} />
            <div style={{color: N.mut, fontSize: 24, marginTop: 8}}>{i + 1}</div>
          </div>); })}
      </div>
    </>
  );
};
const Enviar: React.FC<{d: number}> = ({d}) => {
  const f = useCurrentFrame();
  const nombres = ['@el.que.toma.3', '@cafetero_ok', '@tu_amigo', '@mamá'];
  return (
    <>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18}}><b style={{fontSize: 40}}>Enviar a</b><span style={{background: N.naranja, borderRadius: 14, padding: '8px 18px', fontSize: 30, fontWeight: 700}}>🔖 Guardado</span></div>
      {nombres.map((n, i) => { const on = f > d + 6 + i * 9; return (
        <div key={n} style={{display: 'flex', alignItems: 'center', gap: 18, padding: '14px 0', borderBottom: `1px solid ${N.borde}`}}>
          <div style={{width: 64, height: 64, borderRadius: 14, background: ['#3d6fd8', '#c9a14a', '#2e9e6a', '#d14b6b'][i]}} />
          <span style={{flex: 1, fontSize: 36}}>{n}</span>
          <span style={{background: on ? N.verde : '#2a2d36', borderRadius: 12, padding: '8px 20px', fontSize: 28, fontWeight: 700}}>{on ? 'Enviado ✓' : 'Enviar'}</span>
        </div>); })}
    </>
  );
};

export const CafeNoche: React.FC = () => {
  const fuente = useFuente();
  const at = (id: string) => E[id].de;
  return (
    <FuenteCtx.Provider value={fuente}>
      <AbsoluteFill style={{background: N.fondo}}>
        <Audio src={staticFile('sfx/musica.wav')} volume={0.18} loop />
        {/* 1. gancho: el ticket del café y la fila de gente; la cifra salta */}
        <Escena id="gancho" claves={['millón']} seed={1}>
          <Panel x={150} y={170} w={780} d={0} claro><Ticket /></Panel>
          <Gente cols={7} d={4} top={760} salta={w('gancho', 'millón')} />
          <Pill txt="¡$1.825.000 al año!" x={560} y={720} d={w('gancho', 'millón')} />
        </Escena>
        {/* 2. todo el año: calendario de 365 días */}
        <Escena id="anio" claves={['todos']} seed={2}>
          <Kicker txt="NO HOY" top={210} />
          <Panel x={90} y={320} w={900} d={2}><Calendario d={w('anio', 'año')} /></Panel>
        </Escena>
        {/* 3. la cuenta: número gigante */}
        <Escena id="cuenta" claves={['medialuna']} seed={3}>
          <Kicker txt="L A   C U E N T A" top={250} />
          <Numero txt="$5.000" d={2} top={300} size={1.7} />
          <Pill txt="x 365 días" x={330} y={1020} d={w('cuenta', 'trescientos')} color="#3b4050" rot={3} />
        </Escena>
        {/* 4. el total */}
        <Escena id="total" claves={['cuenta']} seed={4}>
          <Kicker txt="E N   U N   A Ñ O" top={250} />
          <Numero txt="$1.825.000" d={1} top={300} size={1.05} />
          <div style={{position: 'absolute', top: 1060, left: 0, right: 0, textAlign: 'center', fontFamily: F.texto, fontSize: 34, color: N.mut}}>● en café con medialuna</div>
        </Escena>
        {/* 5. diez años */}
        <Escena id="diez" claves={['diez']} seed={5}>
          <Panel x={90} y={250} w={900} d={1}><Barras d={6} /></Panel>
          <Pill txt="+$18.250.000" x={500} y={820} d={w('diez', 'dieciocho')} />
        </Escena>
        {/* 6. el giro: la gente en el medio, el protagonista se adelanta */}
        <Escena id="giro" claves={['cuesta']} seed={6}>
          <Panel x={150} y={190} w={780} d={0}>
            <div style={{fontSize: 30, color: N.mut, letterSpacing: '.2em'}}>NO ES CULPA</div>
            <div style={{fontSize: 60, fontWeight: 800, lineHeight: 1.1, marginTop: 8}}>Es saber cuánto <span style={{color: N.naranja}}>te cuesta</span>.</div>
          </Panel>
          <Gente filas={3} cols={9} d={2} top={640} alto={720} salta={w('giro', 'sepas')} zoom={0.85} />
        </Escena>
        {/* 7. CTA: guardar y mandar */}
        <Escena id="cta" claves={['tres']} seed={7}>
          <Panel x={110} y={230} w={860} d={0}><Enviar d={w('cta', 'mandáselo')} /></Panel>
          <Gente cols={5} d={6} top={820} alto={520} salta={w('cta', 'tres')} />
        </Escena>
        {/* sonido */}
        {ORDEN.slice(1).map((id) => <SFX key={'w' + id} tipo="whoosh" en={at(id) - 0.1} vol={0.45} />)}
        {[at('gancho') + w('gancho', 'millón') / FPS, at('cuenta') + w('cuenta', 'trescientos') / FPS, at('diez') + w('diez', 'dieciocho') / FPS].map((t, i) => <SFX key={'p' + i} tipo="pop" en={t} />)}
        {[at('cuenta') + 2 / FPS, at('total') + 1 / FPS].map((t, i) => <SFX key={'s' + i} tipo="stamp" en={t} vol={0.7} />)}
        {ORDEN.map((id) => <Sequence key={'v' + id} from={s2f(E[id].de + 0.06)} layout="none"><Audio src={staticFile('voz/cafen/' + id + '.mp3')} /></Sequence>)}
        <div style={{position: 'absolute', bottom: 50, left: 60, right: 60, textAlign: 'center', fontFamily: F.mono, fontSize: 22, color: '#5d616c'}}>supuesto: café con medialuna $5.000 (café solo prom. CABA $3.800) · a precio de hoy</div>
      </AbsoluteFill>
    </FuenteCtx.Provider>
  );
};
