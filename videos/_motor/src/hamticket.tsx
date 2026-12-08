import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, interpolate, Easing} from 'remotion';
import {F} from './lib';
import {V, T, DUR_HAM, ORDEN, g, c, len, FIN, Esc, Snd, Voces, Pie, q, sp, cl, s2f} from './hamlib';

/* VERSIÓN 2 · TICKET: un ticket de caja gigante que se imprime línea a línea (la cámara sigue la punta del papel),
   se arruga al cambiar de escena y se rompe en dos en el cierre. Números enormes en negro sobre papel térmico,
   fondo rojo semáforo con amarillo limón. Sonido: impresora, caja registradora, arrugado y rasgado. */
export {DUR_HAM};
const ROJO = '#e8352b', LIMON = '#ffe135', TINTA = '#161412', PAPEL = '#f6f3ec';
const SUB = {top: 175, font: F.titulo, size: 112, color: TINTA, shadow: 'none', caja: LIMON, claveBg: TINTA, claveColor: LIMON, upper: true, radio: 18, borde: `5px solid ${TINTA}`};
const W = 860, X0 = 110, HEAD = 1600;

/* ---------- piezas del papel ---------- */
const Big: React.FC<{t: string; size: number; color?: string; sub?: string}> = ({t, size, color = TINTA, sub}) => (
  <div style={{textAlign: 'center', lineHeight: 0.95}}>
    <div style={{fontFamily: F.titulo, fontSize: size, color, letterSpacing: '-.01em'}}>{t}</div>
    {sub && <div style={{fontFamily: F.mono, fontWeight: 800, fontSize: 40, color: TINTA, letterSpacing: '.18em'}}>{sub}</div>}
  </div>
);
const Fila: React.FC<{a: string; b: string; size?: number; color?: string}> = ({a, b, size = 70, color = TINTA}) => (
  <div style={{display: 'flex', alignItems: 'baseline', fontFamily: F.mono, fontWeight: 800, fontSize: size, color}}>
    <span>{a}</span><span style={{flex: 1, borderBottom: `6px dotted ${TINTA}66`, margin: '0 14px', transform: 'translateY(-10px)'}} /><span>{b}</span>
  </div>
);
const Codigo: React.FC<{n?: number; seed?: number}> = ({n = 46, seed = 3}) => (
  <div style={{display: 'flex', gap: 5, height: 120, justifyContent: 'center', alignItems: 'stretch'}}>
    {new Array(n).fill(0).map((_, i) => <div key={i} style={{width: 3 + ((i * seed * 7) % 4) * 4, background: TINTA}} />)}
  </div>
);
const Linea: React.FC = () => <div style={{borderBottom: `6px dashed ${TINTA}88`, margin: '14px 0'}} />;
const Capa: React.FC<{col: string; w: number}> = ({col, w}) => (
  <div style={{display: 'flex', alignItems: 'center', gap: 20, height: 90}}><div style={{width: 70, height: 70, borderRadius: 14, background: col, border: `5px solid ${TINTA}`}} /><div style={{height: 56, width: w, background: col, border: `5px solid ${TINTA}`, borderRadius: 8}} /></div>
);

type L = {t: number; h: number; n: React.ReactNode};
const Recibo: React.FC<{lineas: L[]; id: string; salida?: number; head?: number; w?: number; x?: number}> = ({lineas, id, salida = FIN, head = HEAD, w = W, x = X0}) => {
  const f = useCurrentFrame();
  const vis = lineas.map((l) => Math.max(0, Math.min(1, (f - l.t) / 7)));
  const printed = lineas.reduce((a, l, i) => a + l.h * vis[i], 0) + 40;
  const imprimiendo = vis.some((v) => v > 0 && v < 1);
  const jit = imprimiendo ? (Math.sin(f * 9.1) * 3.5) : 0;
  const k = interpolate(f, [salida, salida + 14], [0, 1], {...cl, easing: Easing.in(Easing.cubic)});
  const zig = new Array(22).fill(0).map((_, i) => `${(i / 21) * 100}% ${i % 2 ? 0 : 26}px`).join(',');
  return (
    <>
      <svg width="0" height="0" style={{position: 'absolute'}}><filter id={'arr-' + id} x="-30%" y="-30%" width="160%" height="160%"><feTurbulence type="fractalNoise" baseFrequency="0.018" numOctaves="3" seed="5" result="n" /><feDisplacementMap in="SourceGraphic" in2="n" scale={k * 150} xChannelSelector="R" yChannelSelector="G" /></filter></svg>
      <div style={{position: 'absolute', left: x, width: w, top: head - printed, height: printed, transform: `translate(${jit}px, ${-k * 420}px) rotate(${k * 38}deg) scale(${1 - k * 0.7})`, transformOrigin: `50% ${printed * 0.6}px`, filter: k > 0 ? `url(#arr-${id}) drop-shadow(0 20px 22px #00000066)` : 'drop-shadow(0 20px 22px #00000066)'}}>
        <div style={{position: 'absolute', inset: 0, background: PAPEL, clipPath: `polygon(${zig}, 100% 100%, 0 100%)`, overflow: 'hidden'}}>
          <div style={{position: 'absolute', left: 0, right: 0, top: 0, padding: '56px 46px 0', display: 'flex', flexDirection: 'column'}}>
            {lineas.map((l, i) => <div key={i} style={{height: l.h, opacity: vis[i] > 0 ? 1 : 0, overflow: 'hidden'}}>{l.n}</div>)}
          </div>
          {k > 0 && <div style={{position: 'absolute', inset: 0, background: `repeating-linear-gradient(${35 + k * 40}deg, #00000000 0 40px, #0000002a 40px 44px)`, opacity: k}} />}
        </div>
      </div>
      <div style={{position: 'absolute', left: x - 40, width: w + 80, top: head - 4, height: 120, borderRadius: 40, background: 'linear-gradient(#2a2724, #0e0d0c)', boxShadow: '0 -8px 0 #00000055, 0 24px 40px #00000066'}}><div style={{margin: '26px auto 0', width: w - 40, height: 20, borderRadius: 10, background: '#000'}} /></div>
    </>
  );
};
const Sello: React.FC<{d: number; txt: string; x: number; y: number; rot?: number; col?: string; size?: number}> = ({d, txt, x, y, rot = -8, col = ROJO, size = 120}) => {
  const f = useCurrentFrame(); if (f < d) return null;
  const k = interpolate(f, [d, d + 6], [3, 1], {...cl, easing: Easing.out(Easing.cubic)});
  return <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, -50%) rotate(${rot}deg) scale(${k})`, opacity: Math.min(1, (f - d + 1) / 2), border: `14px solid ${col}`, color: col, fontFamily: F.titulo, fontSize: size, padding: '0 34px', borderRadius: 20, letterSpacing: '.04em', background: '#ffffffcc', boxShadow: '0 0 0 6px #ffffffaa'}}>{txt}</div>;
};
const Sx: React.FC<{de: number; f: string; vol?: number}> = ({de, f, vol = 0.5}) => <Sequence from={Math.max(0, de)} durationInFrames={s2f(1.7)} layout="none"><Audio src={staticFile(`sfx/${f}.wav`)} volume={vol} /></Sequence>;
const Papelitos: React.FC<{d: number}> = ({d}) => {
  const f = useCurrentFrame(); const t = f - d; if (t < 0 || t > 40) return null;
  return (<>{new Array(34).fill(0).map((_, i) => { const a = (i / 34) * Math.PI * 2 + i * 0.7; const v = 12 + (i % 6) * 8; return <div key={i} style={{position: 'absolute', left: 540 + Math.cos(a) * v * t, top: 850 + Math.sin(a) * v * t * 0.8 + t * t * 0.9, width: 30 + (i % 3) * 14, height: 18, background: i % 3 ? PAPEL : LIMON, transform: `rotate(${i * 40 + t * 18}deg)`, opacity: 1 - t / 40}} />; })}</>);
};

/* ---------- fondo y cámara ---------- */
const Fondo: React.FC = () => {
  const f = useCurrentFrame();
  return (<AbsoluteFill style={{background: ROJO}}>
    <AbsoluteFill style={{backgroundImage: `radial-gradient(${'#00000026'} 5px, transparent 6px)`, backgroundSize: '44px 44px', backgroundPosition: `${f * 0.6}px ${f * 1.4}px`}} />
    <div style={{position: 'absolute', left: -300, right: -300, top: 650, height: 260, background: LIMON, transform: `rotate(-14deg) translateY(${Math.sin(f / 40) * 30}px)`, opacity: 0.95}} />
    <div style={{position: 'absolute', left: -300, right: -300, top: 1280, height: 130, background: LIMON, transform: `rotate(-14deg) translateY(${Math.cos(f / 33) * 26}px)`, opacity: 0.9}} />
  </AbsoluteFill>);
};
const Cam: React.FC<{golpes: number[]; children: React.ReactNode}> = ({golpes, children}) => {
  const f = useCurrentFrame();
  const p = golpes.reduce((a, b) => (f >= b ? a + Math.exp(-(f - b) / 6) : a), 0);
  const z = 1.02 + 0.045 * Math.sin(f / 47) + 0.08 * p; const x = Math.sin(f / 27) * 16 + Math.sin(f * 2.6) * p * 8; const y = Math.cos(f / 33) * 14;
  return <AbsoluteFill style={{transform: `translate(${x}px, ${y}px) rotate(${Math.sin(f / 53) * 1.6}deg) scale(${z})`}}>{children}</AbsoluteFill>;
};
const Chip: React.FC<{hasta: number; fin: number}> = ({hasta, fin}) => {
  const f = useCurrentFrame(); if (f > fin) return null;
  const res = f >= hasta; const golpe = res ? interpolate(f, [hasta, hasta + 9], [1.45, 1], {...cl, easing: Easing.out(Easing.back(2))}) : 1 + Math.max(0, Math.sin(f / 5)) * 0.04;
  return (<div style={{position: 'absolute', top: 372, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
    <div style={{transform: `scale(${Math.min(1, sp(f, -10, 10, 0.5)) * golpe}) rotate(-2deg)`, background: res ? LIMON : TINTA, color: res ? TINTA : LIMON, border: `6px solid ${res ? TINTA : LIMON}`, fontFamily: F.titulo, fontSize: 70, letterSpacing: '.05em', padding: '2px 40px', borderRadius: 16, boxShadow: '0 12px 0 #00000055'}}>{res ? '8 KM' : '¿??? KM'}</div></div>);
};

/* ---------- cierre: el ticket se rompe en dos ---------- */
const PTS = [[0, 420], [120, 475], [230, 405], [350, 482], [470, 418], [590, 490], [700, 430], [860, 468]];
const TicketRoto: React.FC<{rip: number}> = ({rip}) => {
  const f = useCurrentFrame(); const k = interpolate(f, [rip, rip + 16], [0, 1], {...cl, easing: Easing.out(Easing.cubic)});
  const sup = `polygon(0 0, 860px 0, ${[...PTS].reverse().map(([x, y]) => `${x}px ${y}px`).join(',')})`;
  const inf = `polygon(${PTS.map(([x, y]) => `${x}px ${y}px`).join(',')}, 860px 900px, 0 900px)`;
  const Cara = (
    <div style={{width: 860, height: 900, background: PAPEL, padding: '60px 50px', textAlign: 'center'}}>
      <Big t="FITCUENTA" size={150} sub="CALCULA LA TUYA" />
      <div style={{margin: '36px 0'}}><Codigo n={40} seed={5} /></div>
      <Big t="580 → 8 KM" size={130} color={ROJO} />
    </div>
  );
  return (
    <div style={{position: 'absolute', left: X0, top: 700}}>
      {k > 0 && <div style={{position: 'absolute', left: 0, top: 340, width: 860, height: 220, background: LIMON, border: `8px solid ${TINTA}`, transform: `scale(${0.8 + k * 0.2})`, opacity: k, display: 'grid', placeItems: 'center', fontFamily: F.titulo, fontSize: 130, color: TINTA}}>♥</div>}
      <div style={{position: 'absolute', left: 0, top: 0, clipPath: sup, transform: `translate(${-k * 70}px, ${-k * 190}px) rotate(${-k * 14}deg)`, filter: 'drop-shadow(0 20px 20px #00000066)'}}>{Cara}</div>
      <div style={{position: 'absolute', left: 0, top: 0, clipPath: inf, transform: `translate(${k * 70}px, ${k * 260}px) rotate(${k * 12}deg)`, filter: 'drop-shadow(0 20px 20px #00000066)'}}>{Cara}</div>
    </div>
  );
};

export const HamTicket: React.FC = () => {
  const S = (id: string, cuerpo: React.ReactNode) => <Sequence key={id} from={s2f(T.E[id].de)} durationInFrames={len(id)}>{cuerpo}</Sequence>;
  const golpes = [['calorias', 'quinientas'], ['persona', 'setenta'], ['persona', 'unas'], ['tiempo', 'hora'], ['revela', 'ocho'], ['cta', 'FitCuenta']].map(([id, p]) => s2f(T.E[id].de) + c(id, p));
  const tRev = g('revela', 'ocho');
  const sal = (id: string) => len(id) - 14;
  return (
    <AbsoluteFill style={{background: ROJO}}>
      <Audio src={staticFile('sfx/ham-cama-ticket.wav')} volume={0.2} loop />
      <Cam golpes={golpes}>
        <Fondo />
        {S('gancho', <>
          <Recibo id="gancho" salida={sal('gancho')} lineas={[
            {t: -8, h: 340, n: <Big t="5:00" size={340} />},
            {t: c('gancho', 'Eso'), h: 130, n: <Codigo n={40} seed={3} />},
            {t: c('gancho', 'Quemarla'), h: 400, n: <Big t="¿???" size={340} color={ROJO} />},
          ]} />
          <Sx de={0} f="ham-impresora" vol={0.5} /><Sx de={c('gancho', 'Quemarla')} f="ham-golpe" vol={0.5} />
        </>)}
        {S('calorias', <>
          <Recibo id="cal" salida={sal('calorias')} lineas={[
            {t: -8, h: 360, n: <div><Capa col="#f08a2e" w={640} /><Capa col="#8a4a30" w={700} /><Capa col="#ffd000" w={590} /><Capa col="#f08a2e" w={640} /></div>},
            {t: c('calorias', 'quinientas'), h: 500, n: <Big t="580" size={470} color={ROJO} sub="KCAL" />},
            {t: c('calorias', 'Cada'), h: 120, n: <Codigo n={40} seed={4} />},
          ]} />
          <Sx de={0} f="ham-impresora" vol={0.45} /><Sx de={c('calorias', 'quinientas')} f="ham-caja" vol={0.6} />
          <Sello d={c('calorias', 'redondeando')} txt="≈" x={850} y={830} rot={10} size={170} />
        </>)}
        {S('regla', <>
          <Recibo id="reg" salida={sal('regla')} lineas={[
            {t: -8, h: 320, n: <Big t="1 KCAL" size={210} color={ROJO} />},
            {t: c('regla', 'kilo'), h: 250, n: <Big t="× 1 KG" size={190} />},
            {t: c('regla', 'kilómetro'), h: 300, n: <Big t="× 1 KM" size={190} />},
            {t: c('regla', 'kilómetro') + 12, h: 100, n: <Linea />},
          ]} />
          <Sx de={0} f="ham-impresora" vol={0.4} /><Sx de={c('regla', 'kilómetro')} f="ham-golpe" vol={0.55} />
        </>)}
        {S('persona', <>
          <Recibo id="per" salida={sal('persona')} lineas={[
            {t: -8, h: 470, n: <Big t="70 KG" size={330} />},
            {t: c('persona', 'Cada'), h: 260, n: <Fila a="1 KM" b="→" size={90} />},
            {t: c('persona', 'setenta') + 0 + (c('persona', 'unas') - c('persona', 'setenta')), h: 390, n: <Big t="70 KCAL" size={210} color={ROJO} />},
          ]} />
          <Sx de={0} f="ham-impresora" vol={0.45} /><Sx de={c('persona', 'unas')} f="ham-caja" vol={0.55} />
        </>)}
        {S('capas', <>
          <Recibo id="cap" salida={sal('capas')} lineas={[
            {t: -8, h: 240, n: <Big t="×4" size={230} />},
            {t: c('capas', 'pan,'), h: 120, n: <Capa col="#f08a2e" w={640} />},
            {t: c('capas', 'carne,'), h: 120, n: <Capa col="#8a4a30" w={700} />},
            {t: c('capas', 'queso,'), h: 120, n: <Capa col="#ffd000" w={590} />},
            {t: c('capas', 'salsa.'), h: 120, n: <Capa col="#e8352b" w={520} />},
            {t: c('capas', 'Cada'), h: 330, n: <div><Linea /><Big t="→ KM" size={200} color={ROJO} /></div>},
          ]} />
          <Sx de={0} f="ham-impresora" vol={0.45} /><Sx de={c('capas', 'Cada')} f="ham-golpe" vol={0.5} />
        </>)}
        {S('tiempo', <>
          <Recibo id="tie" salida={sal('tiempo')} lineas={[
            {t: -8, h: 330, n: <Big t="1:30" size={330} />},
            {t: c('tiempo', 'hora'), h: 200, n: <div style={{height: 70, margin: '40px 0', background: TINTA, borderRadius: 10, overflow: 'hidden'}}><div style={{width: '82%', height: '100%', background: ROJO}} /></div>},
            {t: c('tiempo', 'todavía'), h: 380, n: <Big t="¿???" size={300} color={ROJO} />},
          ]} />
          <Sx de={0} f="ham-impresora" vol={0.45} /><Sx de={sal('tiempo')} f="ham-arruga" vol={0.6} />
        </>)}
        {S('revela', <>
          <Recibo id="rev" lineas={[
            {t: -8, h: 300, n: <Big t="¿???" size={280} />},
            {t: c('revela', 'ocho'), h: 540, n: <Big t="8" size={560} color={ROJO} />},
            {t: c('revela', 'ocho') + 4, h: 350, n: <Big t="KM" size={340} color={ROJO} />},
          ]} />
          <Sx de={0} f="ham-impresora" vol={0.4} /><Sx de={c('revela', 'ocho')} f="ham-caja" vol={0.8} /><Sx de={c('revela', 'ocho')} f="ham-golpe" vol={0.9} />
          <Papelitos d={c('revela', 'ocho')} />
        </>)}
        {S('cta', <>
          <TicketRoto rip={c('cta', 'Guárdalo')} />
          <Sx de={c('cta', 'Guárdalo')} f="ham-rasga" vol={0.8} />
        </>)}
      </Cam>
      <Chip hasta={s2f(tRev)} fin={s2f(tRev) - 1} />
      {ORDEN.map((id) => <Esc key={id} id={id} e={SUB} claves={['580', '70', 'kg', 'kcal', '8', 'km', '1', 'h', 'FitCuenta', 'hamburguesa', 'ocho', 'tramo', 'camino', 'falta', 'Guárdalo']} />)}
      {ORDEN.slice(1).map((id) => <Snd key={id} f="whoosh" en={T.E[id].de - 0.08} vol={0.2} />)}
      <Snd f="ham-sub" en={tRev - 1.4} vol={0.5} />
      <Pie color="#fff" font={F.mono} />
      <Voces pre="ham" />
    </AbsoluteFill>
  );
};
