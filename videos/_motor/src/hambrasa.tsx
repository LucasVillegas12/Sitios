import React from 'react';
import {AbsoluteFill, useCurrentFrame, interpolate, Easing} from 'remotion';
import {F, FPS} from './lib';
import {FuenteCtx, sp} from './reel3d';
import {useFuente} from './noche';
import {B, usarPaleta, Cuarto, Personaje, PanelB, Sello} from './brasa';
import {cl, Cuenta, Formulario, Enviar, Fuente} from './kit';
import {V, T, ORDEN, DUR_HAM, c, g, grupos, esClave, useGrupo, Montaje, Plano, cortes, Sonido, Burger3D, FUENTE, D} from './hamlib';

/* VIDEO 1 · estilo BRASA (paleta pulso): cuarto 3D fijo, hamburguesa 3D que se desarma por capas, personaje en el medio,
   paneles con borde brillante, subtítulos ARRIBA con caja en la cifra clave. Guion: videos/guiones/2026-12-08-fit-hamburguesa.json */
export const DUR_HAMB = DUR_HAM;
const GS = Object.fromEntries(ORDEN.map((id) => [id, grupos(id, 4)]));
const CLAVES: Record<string, string[]> = {gancho: ['hamburguesa'], pan: ['pan', 'hora'], relleno: ['larga', 'carne'], vida: ['día'], cuenta: ['cuenta', 'hora'], aclara: ['promedio', 'orden'], revela: ['horas', 'kilómetros'], cta: ['FitCuenta', 'Mándaselo']};

const SubB: React.FC<{id: string}> = ({id}) => {
  const x = useGrupo(id, GS[id]); if (!x) return null;
  return (
    <div style={{position: 'absolute', top: 200, left: 60, right: 60, display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0 18px', fontFamily: F.texto, fontSize: 64, color: '#f3ece6', textShadow: '0 4px 20px rgba(0,0,0,.9)'}}>
      {x.g.us.map((u, i) => {
        const k = interpolate(x.dt - i * 0.05, [0, 0.1], [0.7, 1], {...cl, easing: Easing.out(Easing.back(2))});
        return esClave(u, CLAVES[id]) ? (
          <span key={i} style={{position: 'relative', fontWeight: 900, background: B.resalta, color: '#0b0b0b', textShadow: 'none', borderRadius: 6, border: `3px solid ${B.resalta}`, padding: '0 12px', transform: `scale(${k})`, display: 'inline-block'}}>
            {u.txt}
            {[['top', 'left'], ['top', 'right'], ['bottom', 'left'], ['bottom', 'right']].map(([a, b]) => <i key={a + b} style={{position: 'absolute', [a]: -7, [b]: -7, width: 11, height: 11, background: '#fff', border: `2px solid ${B.resalta}`}} />)}
          </span>
        ) : <span key={i} style={{fontWeight: 500, transform: `scale(${k})`, display: 'inline-block'}}>{u.txt}</span>;
      })}
    </div>
  );
};

/* número gigante con brillo (cuenta de 0 al valor) */
const Gigante: React.FC<{valor: number; sufijo: string; top: number; size?: number; d?: number; n?: number; fmt?: (x: number) => string; color?: string}> = ({valor, sufijo, top, size = 330, d = -6, n = 18, fmt, color}) => {
  const f = useCurrentFrame(); const k = sp(f, d, 11, 0.6);
  return (
    <div style={{position: 'absolute', top, left: 0, right: 0, textAlign: 'center', transform: `scale(${0.7 + 0.3 * k})`, opacity: Math.min(1, k * 2)}}>
      <Cuenta de={0} a={valor} d={d} n={n} fmt={fmt} style={{fontFamily: F.texto, fontSize: size, fontWeight: 900, color: color ?? '#fff', textShadow: `0 0 70px ${B.naranja}, 0 12px 0 ${B.oscuro}`, letterSpacing: '-.04em'}} />
      <div style={{fontFamily: F.texto, fontSize: 70, fontWeight: 900, color: B.claro, letterSpacing: '.18em', marginTop: -20}}>{sufijo}</div>
    </div>
  );
};

/* camino: tramo del pan (corto) y tramo del resto (largo, oculto hasta que se pide) */
const Camino: React.FC<{d: number; resto?: number; oculto?: boolean; km?: number}> = ({d, resto = -1, oculto, km}) => {
  const f = useCurrentFrame();
  const W = 780, pan = (D.panKm / D.km) * W;
  const a = interpolate(f, [d, d + 16], [0, pan], {...cl, easing: Easing.out(Easing.cubic)});
  const b = resto < 0 ? 0 : interpolate(f, [resto, resto + 36], [0, W - pan], {...cl, easing: Easing.inOut(Easing.cubic)});
  return (
    <div>
      <div style={{position: 'relative', height: 70, borderRadius: 14, background: B.linea2, overflow: 'hidden'}}>
        <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: a, background: B.naranja, boxShadow: `0 0 30px ${B.naranja}`}} />
        <div style={{position: 'absolute', left: pan, top: 0, bottom: 0, width: b, background: B.resalta, boxShadow: `0 0 30px ${B.resalta}`}} />
        {oculto && <div style={{position: 'absolute', left: pan + 6, top: 0, bottom: 0, right: 0, display: 'grid', placeItems: 'center', fontSize: 44, fontWeight: 900, color: B.mut, letterSpacing: '.3em', opacity: 0.6 + Math.sin(f / 4) * 0.4}}>· · · · ·</div>}
        {new Array(13).fill(0).map((_, i) => <div key={i} style={{position: 'absolute', left: ((i + 1) / D.km) * W - 1, top: 50, width: 2, height: 20, background: '#0007'}} />)}
      </div>
      <div style={{display: 'flex', justifyContent: 'space-between', fontSize: 26, fontWeight: 800, color: B.mut, marginTop: 10}}><span>0 km</span><span>5</span><span>10</span><span style={{color: km ? B.resalta : B.mut}}>{km ? `${km} km` : '14'}</span></div>
    </div>
  );
};

/* diez cuadritos: casi cuatro de cada diez */
const Diez: React.FC<{d: number}> = ({d}) => {
  const f = useCurrentFrame();
  return (
    <div style={{display: 'grid', gridTemplateColumns: 'repeat(10, 1fr)', gap: 10}}>
      {new Array(10).fill(0).map((_, i) => { const on = i < 4 && f > d + i * 4; const medio = i === 3; return (
        <div key={i} style={{height: 150, borderRadius: 12, background: B.linea2, overflow: 'hidden', transform: `scale(${on ? 1 : 0.92})`}}>
          <div style={{height: '100%', width: '100%', background: B.naranja, boxShadow: `0 0 20px ${B.naranja}`, transformOrigin: 'bottom', transform: `scaleY(${on ? (medio ? 0.8 : 1) : 0})`, marginTop: on && medio ? 30 : 0}} />
        </div>); })}
    </div>
  );
};

/* caminante: piso con rayas que corren a velocidad constante */
const Camina: React.FC<{d: number}> = ({d}) => {
  const f = useCurrentFrame();
  return (
    <div style={{position: 'relative', height: 200, overflow: 'hidden', borderRadius: 16, background: B.input}}>
      {new Array(9).fill(0).map((_, i) => <div key={i} style={{position: 'absolute', bottom: 40, left: ((i * 140 - (f - d) * 14) % 1260 + 1260) % 1260 - 150, width: 90, height: 12, borderRadius: 6, background: B.linea}} />)}
      <div style={{position: 'absolute', left: 340, bottom: 52, width: 90, height: 120, borderRadius: 40, background: B.ropa, transform: `translateY(${-Math.abs(Math.sin((f - d) / 4)) * 14}px) rotate(${Math.sin((f - d) / 8) * 5}deg)`, boxShadow: `0 0 30px ${B.naranja}66`}}>
        <div style={{position: 'absolute', top: -46, left: 20, width: 52, height: 52, borderRadius: 26, background: '#f0b994'}} />
      </div>
    </div>
  );
};

const Dato: React.FC<{k: string; v: string; color?: string}> = ({k, v, color}) => (
  <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', padding: '14px 0', borderBottom: `1px solid ${B.linea2}`}}>
    <span style={{fontSize: 34, color: B.mut, fontWeight: 700}}>{k}</span><span style={{fontSize: 58, fontWeight: 900, color: color ?? '#fff'}}>{v}</span>
  </div>
);

const PLANOS: Record<string, Plano[]> = {
  gancho: [
    [0, <><Burger3D sep={0} escala={0.72} top={380} alto={1000} /><Gigante valor={762} sufijo="KCAL" top={1320} size={200} d={-6} n={20} /></>],
    ['doble', <><Burger3D sep={0.25} escala={0.95} top={380} alto={1000} rot={0.6} tilt={0.5} /></>],
    ['setecientas', <><Gigante valor={762} sufijo="CALORÍAS" top={470} size={360} d={-6} n={22} /><Burger3D sep={0} escala={0.7} top={1150} alto={650} /></>],
    ['calorías', <><Sello txt="¡762 KCAL!" d={-4} top={620} /><Burger3D sep={0.5} escala={0.85} top={900} alto={900} rot={1.2} /></>],
  ],
  pan: [
    [0, <><Burger3D sep={0.5} escala={0.78} top={400} alto={1100} tilt={0.18} /></>],
    ['El', <><Burger3D sep={0.5} escala={0.8} top={400} alto={1100} foco={['pan']} tilt={0.18} rot={0.5} /></>],
    ['ciento', <><PanelB titulo="SOLO EL PAN" chip="USDA" y={520} d={-6}><Dato k="Pan de hamburguesa" v="44 g" /><div style={{textAlign: 'center', paddingTop: 10}}><Cuenta de={0} a={D.pan} d={-6} n={14} style={{fontSize: 230, fontWeight: 900, color: B.claro, textShadow: `0 0 50px ${B.naranja}`}} /><div style={{fontSize: 52, fontWeight: 900, color: B.mut}}>KCAL</div></div></PanelB></>],
    ['Media', <><PanelB titulo="CAMINATA" chip="PRIMER TRAMO" y={560} d={-6}><div style={{fontSize: 150, fontWeight: 900, textAlign: 'center', color: '#fff', textShadow: `0 0 40px ${B.naranja}`}}>28 MIN</div><Camino d={-6} /></PanelB><Sello txt="2,3 KM" d={8} top={1160} /></>],
  ],
  relleno: [
    [0, <><Burger3D sep={0.5} escala={0.8} top={400} alto={1100} foco={['carne']} tilt={0.18} rot={0.3} /></>],
    ['queso', <><Burger3D sep={0.5} escala={0.8} top={400} alto={1100} foco={['queso', 'salsa']} tilt={0.18} rot={-0.4} /></>],
    ['seiscientas', <><PanelB titulo="EL RESTO" chip="CARNE · QUESO · SALSA" y={520} d={-6}><div style={{textAlign: 'center'}}><span style={{fontSize: 90, fontWeight: 900, color: B.claro}}>+ </span><Cuenta de={0} a={D.resto} d={-6} n={16} style={{fontSize: 250, fontWeight: 900, color: '#fff', textShadow: `0 0 50px ${B.naranja}`}} /><div style={{fontSize: 52, fontWeight: 900, color: B.mut}}>KCAL</div></div></PanelB></>],
    ['Esa', <><PanelB titulo="CAMINATA" chip="LA PARTE LARGA" y={560} d={-6}><Camino d={-30} resto={-4} oculto /></PanelB><Sello txt="LA MÁS LARGA" d={22} top={1000} /></>],
  ],
  vida: [
    [0, <><PanelB titulo="TU DÍA" chip="4 DE CADA 10" y={520} d={-6}><Diez d={-6} /><div style={{textAlign: 'center', fontSize: 70, fontWeight: 900, marginTop: 20, color: B.claro}}>38 %</div></PanelB></>],
    ['día', <><PanelB titulo="UN DÍA DE 2.000 KCAL" chip="REFERENCIA FDA" y={520} d={-6}><div style={{height: 120, borderRadius: 18, background: B.linea2, overflow: 'hidden'}}><div style={{width: '38%', height: '100%', background: B.naranja, boxShadow: `0 0 40px ${B.naranja}`}} /></div><div style={{display: 'flex', justifyContent: 'space-between', fontSize: 44, fontWeight: 900, marginTop: 14}}><span style={{color: B.claro}}>762</span><span style={{color: B.mut}}>2.000</span></div></PanelB></>],
    ['solo', <><Burger3D sep={0} escala={1.2} top={440} alto={1000} rot={0.4} /><div style={{position: 'absolute', top: 1330, left: 140, right: 140, height: 40, borderRadius: 20, background: '#fff', opacity: 0.9, boxShadow: '0 20px 40px #000a'}} /></>],
  ],
  cuenta: [
    [0, <><PanelB titulo="LA CUENTA" chip="KCAL ÷ KCAL POR HORA" y={540} d={-6}><div style={{fontSize: 130, fontWeight: 900, textAlign: 'center'}}>762 <span style={{color: B.claro}}>÷</span> <span style={{color: B.resalta}}>?</span></div></PanelB></>],
    ['persona', <><Personaje d={-6} taza={false} /><PanelB titulo="PESO" chip="REFERENCIA" y={1130} d={-2} x={220} w={640}><div style={{textAlign: 'center', fontSize: 120, fontWeight: 900}}>70 KG</div></PanelB></>],
    ['caminando', <><PanelB titulo="RITMO" chip="MET 3,8" y={560} d={-6}><Camina d={-6} /><div style={{textAlign: 'center', fontSize: 150, fontWeight: 900, marginTop: 10, color: B.claro}}>5 KM/H</div></PanelB></>],
    ['gasta', <><PanelB titulo="GASTO" chip="3,8 × 70 KG" y={520} d={-6}><div style={{textAlign: 'center'}}><Cuenta de={0} a={D.kcalHora} d={-6} n={20} style={{fontSize: 250, fontWeight: 900, color: '#fff', textShadow: `0 0 50px ${B.resalta}`}} /><div style={{fontSize: 52, fontWeight: 900, color: B.mut}}>KCAL CADA HORA</div></div></PanelB></>],
  ],
  aclara: [
    [0, <><PanelB titulo="OJO" y={560} d={-6}><div style={{textAlign: 'center', fontSize: 120, fontWeight: 900}}>PROMEDIO</div><div style={{textAlign: 'center', fontSize: 40, color: B.mut, fontWeight: 700}}>70 kg · 5 km/h</div></PanelB></>],
    ['no', <><PanelB titulo="OJO" y={560} d={-6}><div style={{textAlign: 'center', fontSize: 100, fontWeight: 900}}><span style={{textDecoration: 'line-through', color: B.mut}}>ORDEN</span></div></PanelB></>],
    ['comer', <><Burger3D sep={0} escala={1.0} top={500} alto={900} rot={0.5} /><Sello txt="ESTÁ BIEN ✓" d={-4} top={1300} /></>],
  ],
  revela: [
    [0, <><PanelB titulo="LA DIVISIÓN" chip="CALORÍAS ÷ POR HORA" y={540} d={-6}><div style={{fontSize: 140, fontWeight: 900, textAlign: 'center'}}>762 <span style={{color: B.claro}}>÷</span> 266</div></PanelB></>],
    ['casi', <><Gigante valor={2.9} sufijo="HORAS" top={430} size={400} d={-6} n={22} fmt={(x) => (x >= 2.85 ? '≈3' : x.toFixed(1).replace('.', ','))} color={B.claro} /><Sello txt="2 H 52 MIN" d={10} top={1180} /></>],
    ['Catorce', <><PanelB titulo="CAMINO RECORRIDO" chip="A 5 KM/H" y={520} d={-6}><div style={{fontSize: 210, fontWeight: 900, textAlign: 'center', textShadow: `0 0 50px ${B.naranja}`}}>14 KM</div><Camino d={-40} resto={-30} km={14} /></PanelB></>],
  ],
  cta: [
    [0, <><PanelB titulo="FITCUENTA" chip="CALCULADORA" y={500} d={-6}><Formulario campo="Tu comida" valor="762 kcal" boton="Calcular camino" d={-6} dBoton={c('cta', 'FitCuenta')} /></PanelB></>],
    ['Mándaselo', <><PanelB titulo="ENVIAR" chip="UN AMIGO" y={500} d={-6}><Enviar d={-2} nombres={['Un amigo', 'Mi hermano', 'El grupo']} paso={7} /></PanelB></>],
  ],
};

export const HamBrasa: React.FC = () => {
  usarPaleta('pulso');
  const fuente = useFuente();
  const cs = cortes(PLANOS);
  return (
    <FuenteCtx.Provider value={fuente}>
      <AbsoluteFill style={{background: B.fondo}}>
        <Cuarto />
        {ORDEN.map((id) => <Montaje key={id} id={id} planos={PLANOS[id].map(([en, el]) => [en, <AbsoluteFill style={{transform: 'translateY(230px)'}}>{el}</AbsoluteFill>] as Plano)} sub={<SubB id={id} />} flash />)}
        <Sonido musica="musica" vol={0.15} cortes={cs}
          stamps={[g('gancho', 'setecientas'), g('pan', 'ciento'), g('relleno', 'seiscientas'), g('cuenta', 'doscientas'), g('revela', 'casi'), g('revela', 'Catorce')]}
          pops={[g('pan', 'Media'), g('vida', 'cuatro'), g('cuenta', 'persona'), g('cuenta', 'caminando'), g('aclara', 'orden'), g('cta', 'Mándaselo')]} />
      </AbsoluteFill>
    </FuenteCtx.Provider>
  );
};
