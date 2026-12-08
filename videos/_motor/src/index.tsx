import React from 'react';
import {registerRoot, Composition, AbsoluteFill, Sequence, Audio, staticFile, useCurrentFrame, interpolate, Easing} from 'remotion';
import {Papel, Camara, Encabezado, Titulo, Sticker, Tarjeta3D, Marcador, Progreso, SFX, F, P, fmt, s2f, FPS} from './lib';

/* Reel: sueldo neto (Plata clara). Escenas con tiempos en segundos. */
import voz from './voz.json';
import {SueldoNeto3D, DUR3D} from './reel3d';
import {CafePersonas, DUR_CAFE_PERSONAS} from './barra';
import {CafeNoche, DUR_CAFEN} from './cafenoche';
import {CafeBrasa, DUR_CAFEB} from './brasa';
import {PerfilGF} from './perfil';
import {Cafe3D, DUR_CAFE} from './cafe3d';
import {Hoja} from './hoja';
import {GuitaDiciembre, DUR_GDIC} from './guitadic';
import {GuitaTarjeta, DUR_GTAR} from './guitatar';
import {FitPasos, DUR_FPASOS} from './fitpasos';
import {HamMaqueta} from './hammaqueta';
import {HamTicket} from './hamticket';
import {HamNeon} from './hamneon';
import {DUR_HAM} from './hamlib';
type Esc = {de: number; a: number};
const ORDEN = ['gancho', 'recibo', 'descuentos', 'total', 'aguinaldo', 'calcu', 'cta'] as const;
const E: Record<string, Esc> = {};
let _t = 0;
for (const id of ORDEN) { const d = (voz as Record<string, {dur: number}>)[id].dur + (id === 'cta' ? 1.2 : 0.25); E[id] = {de: _t, a: _t + d}; _t += d; }
const DUR = _t;
const at = (id: string, t: number) => E[id].de + t;
const V = (id: string) => (voz as Record<string, {texto: string}>)[id].texto;
const Numeral: React.FC<{n: number}> = ({n}) => {
  const f = useCurrentFrame();
  const a = interpolate(f, [4, 16], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
  return (
    <div style={{position: 'absolute', right: 60, bottom: 150, textAlign: 'right', opacity: a, transform: `translateY(${(1 - a) * 80}px)`}}>
      <div style={{fontFamily: F.titulo, fontSize: 520, lineHeight: 0.8, color: 'transparent', WebkitTextStroke: `4px ${P.tinta}`, opacity: 0.16}}>{String(n).padStart(2, '0')}</div>
      <div style={{fontFamily: F.mono, fontSize: 28, color: P.mut, marginTop: 10}}>{String(n).padStart(2, '0')} / 07 · plata clara</div>
    </div>
  );
};
let _n = 0;
const Esc: React.FC<{e: Esc; children: React.ReactNode; whip?: boolean}> = ({e, children, whip = true}) => {
  const n = ORDEN.findIndex((id) => E[id] === e) + 1;
  return (
    <Sequence from={s2f(e.de)} durationInFrames={s2f(e.a - e.de)}>
      <Camara dur={s2f(e.a - e.de)} whip={whip}><Numeral n={n} />{children}</Camara>
    </Sequence>
  );
};
const len = (e: Esc) => s2f(e.a - e.de);

const Fila: React.FC<{n: string; p: string; m: string; d: number}> = ({n, p, m, d}) => {
  const f = useCurrentFrame();
  const a = interpolate(f, [d, d + 8], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <div style={{display: 'flex', justifyContent: 'space-between', fontFamily: F.mono, fontSize: 38, padding: '18px 0', borderBottom: '2px dashed #d8d0c2', opacity: 0.35 + 0.65 * a}}>
      <span>{n} <span style={{color: P.mut}}>{p}</span></span><span style={{color: P.rojo, fontWeight: 700}}>{m}</span>
    </div>
  );
};

const Neto: React.FC<{marcas: number[]}> = ({marcas}) => {
  const f = useCurrentFrame();
  const pasos = [110000, 30000, 30000];
  let v = 1000000;
  marcas.forEach((m, i) => { v -= interpolate(f, [m, m + 12], [0, pasos[i]], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)}); });
  return <div style={{fontFamily: F.titulo, fontSize: 120, color: P.verde, lineHeight: 1}}>{fmt(v)}</div>;
};

const Telefono: React.FC<{d: number}> = ({d}) => {
  const f = useCurrentFrame();
  const typed = '1.000.000'.slice(0, Math.max(0, Math.floor((f - d - 10) / 3)));
  const res = f > d + 50;
  return (
    <div style={{width: 520, height: 1040, borderRadius: 80, background: '#111', padding: 18, boxShadow: '0 60px 90px rgba(60,40,20,.35)'}}>
      <div style={{width: '100%', height: '100%', borderRadius: 64, background: '#f2f2f7', padding: '90px 36px', fontFamily: F.texto}}>
        <div style={{fontSize: 30, color: P.mut}}>Plata clara</div>
        <div style={{fontSize: 52, fontWeight: 800, margin: '6px 0 40px'}}>Sueldo neto</div>
        <div style={{background: '#fff', borderRadius: 22, padding: 28}}>
          <div style={{fontSize: 26, color: P.mut}}>Sueldo bruto</div>
          <div style={{fontSize: 56, fontWeight: 700}}>${typed}<span style={{opacity: f % 20 < 10 ? 1 : 0}}>|</span></div>
        </div>
        <div style={{background: res ? '#34c759' : '#0a84ff', color: '#fff', borderRadius: 22, padding: 26, textAlign: 'center', fontSize: 34, fontWeight: 700, marginTop: 24}}>{res ? 'Te quedan $830.000' : 'Calcular'}</div>
      </div>
    </div>
  );
};

const Grilla100: React.FC<{d: number}> = ({d}) => {
  const f = useCurrentFrame();
  return (
    <div style={{position: 'absolute', left: 90, top: 1060, display: 'grid', gridTemplateColumns: 'repeat(10, 46px)', gap: 10}}>
      {new Array(100).fill(0).map((_, i) => {
        const on = f > d + i * 0.6; const red = i < 17;
        return <div key={i} style={{width: 46, height: 46, borderRadius: 23, background: red && f > d + 70 ? P.rojo : P.tinta, opacity: on ? (red || f < d + 70 ? 0.9 : 0.18) : 0, transform: `scale(${on ? 1 : 0.2})`, transition: 'none'}} />;
      })}
    </div>
  );
};

const Billete: React.FC<{x: number; y: number; rot: number; d: number; tachado?: boolean}> = ({x, y, rot, d, tachado}) => {
  const f = useCurrentFrame();
  const a = interpolate(f, [d, d + 10], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const t = interpolate(f, [d + 66, d + 78], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <div style={{position: 'absolute', left: x, top: y + (1 - a) * 200, opacity: a, transform: `rotate(${rot}deg)`, background: '#fff', padding: '18px 18px 60px', boxShadow: '0 30px 50px rgba(60,40,20,.3)'}}>
      <div style={{width: 360, height: 220, background: 'linear-gradient(135deg,#9bd3a7,#5fae74)', borderRadius: 6, display: 'grid', placeItems: 'center', fontFamily: F.titulo, fontSize: 90, color: '#1e5a31', position: 'relative'}}>
        $1.000.000
        {tachado && <svg width="360" height="220" style={{position: 'absolute', inset: 0}}><path d="M10 200 L350 20" stroke={P.rojo} strokeWidth="12" strokeLinecap="round" strokeDasharray="400" strokeDashoffset={400 * (1 - t)} /></svg>}
      </div>
      <div style={{fontFamily: F.serif, fontSize: 40, marginTop: 10}}>lo que dice el contrato</div>
    </div>
  );
};

const Comentario: React.FC<{d: number}> = ({d}) => {
  const f = useCurrentFrame();
  const txt = 'SUELDO'.slice(0, Math.max(0, Math.floor((f - d) / 3)));
  return (
    <div style={{position: 'absolute', left: 90, top: 1130, width: 520, background: '#fff', borderRadius: 26, padding: 26, boxShadow: '0 30px 50px rgba(60,40,20,.25)', fontFamily: F.texto}}>
      <div style={{fontSize: 26, color: P.mut, marginBottom: 12}}>Comentarios</div>
      <div style={{display: 'flex', gap: 14, alignItems: 'center', border: '2px solid #e5e5ea', borderRadius: 40, padding: '14px 22px', fontSize: 34}}>
        <span style={{flex: 1}}>{txt}<span style={{opacity: f % 16 < 8 ? 1 : 0}}>|</span></span><b style={{color: P.azul}}>Publicar</b>
      </div>
    </div>
  );
};

export const SueldoNeto: React.FC = () => {
  const total = s2f(DUR);
  return (
    <AbsoluteFill>
      <Papel />
      <Audio src={staticFile('sfx/musica.wav')} volume={0.22} />
      {/* GANCHO */}
      <Esc e={E.gancho} whip={false}>
        <Encabezado kicker="// sueldo · el gancho" frase={V('gancho')} clave={['millón']} dur={len(E.gancho)} />
        <Titulo texto="830 mil" d={s2f(2.3)} size={300} top={520} color={P.rojo} />
        <Sticker texto="¿y el resto?" x={470} y={880} rot={7} d={s2f(4.3)} fondo={P.tinta} />
        <Billete x={70} y={1060} rot={-6} d={0} tachado />
      </Esc>
      {/* RECIBO */}
      <Esc e={E.recibo}>
        <Encabezado kicker="// paso 1 · el recibo" frase={V('recibo')} clave={['recibo']} dur={len(E.recibo)} />
        <Tarjeta3D x={90} y={560} w={820} rot={-4}>
          <div style={{fontFamily: F.mono, fontSize: 30, color: P.mut}}>RECIBO DE HABERES · NOV</div>
          <div style={{display: 'flex', justifyContent: 'space-between', fontFamily: F.mono, fontSize: 44, marginTop: 20}}><span>Bruto</span><b>$1.000.000</b></div>
          <div style={{height: 380, marginTop: 20, background: 'repeating-linear-gradient(#fff 0 44px, #f1ece3 44px 48px)'}} />
        </Tarjeta3D>
        <Sticker texto="paso 1" x={660} y={500} rot={8} d={20} fondo={P.azul} size={60} />
      </Esc>
      {/* DESCUENTOS */}
      <Esc e={E.descuentos}>
        <Encabezado kicker="// paso 2 · los descuentos" frase={V('descuentos')} clave={['aportes']} dur={len(E.descuentos)} />
        <Tarjeta3D x={80} y={470} w={840} rot={-2} ry={-8} d={0}>
          <div style={{display: 'flex', justifyContent: 'space-between', fontFamily: F.mono, fontSize: 40}}><span>Bruto</span><b>$1.000.000</b></div>
          <Fila n="Jubilación" p="11%" m="-$110.000" d={s2f(1.7)} />
          <Fila n="PAMI" p="3%" m="-$30.000" d={s2f(3.8)} />
          <Fila n="Obra social" p="3%" m="-$30.000" d={s2f(4.8)} />
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 24}}>
            <span style={{fontFamily: F.serif, fontSize: 60}}>Te queda</span><Neto marcas={[s2f(1.7), s2f(3.8), s2f(4.8)]} />
          </div>
        </Tarjeta3D>
        <Marcador x={70} y={565} w={430} h={110} d={s2f(1.7)} />
        <Sticker texto="-11%" x={740} y={330} rot={10} d={s2f(1.8)} />
        <Sticker texto="-3%" x={60} y={1080} rot={-9} d={s2f(3.9)} fondo={P.azul} />
        <Sticker texto="-3%" x={330} y={1110} rot={6} d={s2f(4.9)} fondo={P.azul} />
      </Esc>
      {/* TOTAL */}
      <Esc e={E.total}>
        <Encabezado kicker="// la cuenta" frase={V('total')} clave={['cien']} dur={len(E.total)} />
        <Titulo texto="17 se van" d={10} size={250} top={560} color={P.rojo} />
        <Sticker texto="en aportes" x={520} y={880} rot={-6} d={26} fondo={P.amarillo} color={P.tinta} />
        <Grilla100 d={14} />
      </Esc>
      {/* AGUINALDO */}
      <Esc e={E.aguinaldo}>
        <Encabezado kicker="// ojo con esto" frase={V('aguinaldo')} clave={['aguinaldo']} dur={len(E.aguinaldo)} />
        <Titulo texto="el mismo 17%" d={12} size={210} top={600} />
        <Sticker texto="junio y diciembre" x={110} y={1080} rot={-5} d={30} fondo={P.azul} size={60} />
      </Esc>
      {/* CALCULADORA */}
      <Esc e={E.calcu}>
        <Encabezado kicker="// hacelo con tu sueldo" frase={V('calcu')} clave={['bruto']} dur={len(E.calcu)} />
        <div style={{position: 'absolute', left: 90, top: 470, transform: 'rotate(-4deg)'}}><Telefono d={6} /></div>
      </Esc>
      {/* CTA */}
      <Esc e={E.cta}>
        <Encabezado kicker="// guardalo" frase={V('cta')} clave={['SUELDO']} dur={len(E.cta)} />
        <Titulo texto="Comentá" d={8} size={230} top={640} />
        <Sticker texto="SUELDO" x={480} y={880} rot={-6} d={22} size={130} />
        <Comentario d={30} />
      </Esc>
      {/* SONIDO: whoosh en cada corte, pops en stickers, stamp en títulos */}
      {Object.values(E).slice(1).map((e, i) => <SFX key={i} tipo="whoosh" en={e.de - 0.12} vol={0.5} />)}
      {[at('gancho', 4.3), at('recibo', 0.7), at('descuentos', 1.8), at('descuentos', 3.9), at('descuentos', 4.9), at('total', 0.9), at('aguinaldo', 1), at('cta', 0.75)].map((t, i) => <SFX key={'p' + i} tipo="pop" en={t} />)}
      {[at('gancho', 2.3), at('total', 0.35), at('aguinaldo', 0.4), at('cta', 0.3)].map((t, i) => <SFX key={'s' + i} tipo="stamp" en={t} vol={0.7} />)}
      {ORDEN.map((id) => <Sequence key={'v' + id} from={s2f(E[id].de + 0.08)} layout="none"><Audio src={staticFile('voz/' + id + '.mp3')} volume={1} /></Sequence>)}
      <Progreso total={total} />
      <div style={{position: 'absolute', bottom: 60, left: 80, fontFamily: F.mono, fontSize: 24, color: P.mut}}>aportes: ley 24.241, 19.032 y 23.660 · sin ganancias</div>
    </AbsoluteFill>
  );
};

registerRoot(() => <><Composition id="SueldoNeto" component={SueldoNeto} width={1080} height={1920} fps={FPS} durationInFrames={s2f(DUR)} /><Composition id="SueldoNeto3D" component={SueldoNeto3D} width={1080} height={1920} fps={FPS} durationInFrames={s2f(DUR3D)} /><Composition id="Cafe3D" component={Cafe3D} width={1080} height={1920} fps={FPS} durationInFrames={s2f(DUR_CAFE)} /><Composition id="CafePersonas" component={CafePersonas} width={1080} height={1920} fps={FPS} durationInFrames={s2f(DUR_CAFE_PERSONAS)} /><Composition id="CafeNoche" component={CafeNoche} width={1080} height={1920} fps={FPS} durationInFrames={s2f(DUR_CAFEN)} />
      <Composition id="PerfilGF" component={PerfilGF} width={1080} height={1080} fps={FPS} durationInFrames={1} />
      <Composition id="CafeBrasa" component={CafeBrasa} width={1080} height={1920} fps={FPS} durationInFrames={s2f(DUR_CAFEB)} />
      <Composition id="CafeBrasa-billete" component={CafeBrasa} defaultProps={{paleta: 'billete'}} width={1080} height={1920} fps={FPS} durationInFrames={s2f(DUR_CAFEB)} />
      <Composition id="CafeBrasa-electrico" component={CafeBrasa} defaultProps={{paleta: 'electrico'}} width={1080} height={1920} fps={FPS} durationInFrames={s2f(DUR_CAFEB)} />
      <Composition id="CafeBrasa-pulso" component={CafeBrasa} defaultProps={{paleta: 'pulso'}} width={1080} height={1920} fps={FPS} durationInFrames={s2f(DUR_CAFEB)} />
      <Composition id="GuitaDiciembre" component={GuitaDiciembre} width={1080} height={1920} fps={FPS} durationInFrames={s2f(DUR_GDIC)} />
      <Composition id="GuitaTarjeta" component={GuitaTarjeta} width={1080} height={1920} fps={FPS} durationInFrames={s2f(DUR_GTAR)} />
      <Composition id="FitPasos" component={FitPasos} width={1080} height={1920} fps={FPS} durationInFrames={s2f(DUR_FPASOS)} />
      <Composition id="HamMaqueta" component={HamMaqueta} width={1080} height={1920} fps={FPS} durationInFrames={s2f(DUR_HAM)} />
      <Composition id="HamTicket" component={HamTicket} width={1080} height={1920} fps={FPS} durationInFrames={s2f(DUR_HAM)} />
      <Composition id="HamNeon" component={HamNeon} width={1080} height={1920} fps={FPS} durationInFrames={s2f(DUR_HAM)} />
      <Composition id="Hoja" component={Hoja} width={2160} height={1920} fps={FPS} durationInFrames={1} defaultProps={{n: 32, desde: 1, cols: 8}} /></>);
