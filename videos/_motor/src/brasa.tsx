import React from 'react';
import {AbsoluteFill, Sequence, Audio, staticFile, useCurrentFrame, interpolate, Easing} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {F, s2f, FPS, SFX} from './lib';
import {FuenteCtx, sp} from './reel3d';
import {Numero, useFuente, N} from './noche';
import voz from './voz-cafeb.json';

/* Estilo "brasa" (referencia principal 2: reel @matheus.borges). Fondo 3D fijo de escritorio de noche,
   negro + naranja, paneles con borde naranja brillante, subtítulos ARRIBA con caja de selección,
   etiqueta naranja ABAJO, chip de marca, personaje solo en el medio. */
const BASE = {fondo: '#0d0907', panel: '#1a1210', borde: '#ff6a24', naranja: '#ff5a1f', claro: '#ff8a3d', resalta: '#ff5a1f', tinta: '#fff', texto: '#fff', mut: '#b39a8d', verde: '#38d27a', luz: '#ff9a4a', cielo: '#120b08', pared: '#2a1812', mesa: '#3a2218', pantalla: '#1c100b', oscuro: '#5a2a17', p1: '#24170f', p2: '#160e0b', linea: '#3a2419', linea2: '#2e1d15', input: '#100a08', ropa: '#c4552a', av0: '#c96a3d', av1: '#a8502a', av2: '#e08a4f', av3: '#7a3a1f'};
/* Paletas propias (investigacion/colores-y-atencion.md). "naranja" = acento principal; "resalta" = color de la caja de la palabra clave (complementario). */
export const PALETAS: Record<string, Partial<typeof BASE>> = {
  brasa: {},
  billete: {fondo: '#050d09', panel: '#0c1712', borde: '#19e07a', naranja: '#19e07a', claro: '#7dffb6', resalta: '#ffd400', tinta: '#03140a', mut: '#8fb3a1', luz: '#ffe7a0', cielo: '#06110c', pared: '#0f2219', mesa: '#1d2a22', pantalla: '#08140e', oscuro: '#0f4a2c', p1: '#10241a', p2: '#08130d', linea: '#1c3a2b', linea2: '#14291f', input: '#050c08', ropa: '#1f8f58', av0: '#19e07a', av1: '#0fa35a', av2: '#ffd400', av3: '#0b6b3c'},
  electrico: {fondo: '#05071a', panel: '#0b1030', borde: '#3d7bff', naranja: '#3d7bff', claro: '#9fbcff', resalta: '#ffe14a', mut: '#8e98c7', luz: '#9fb8ff', cielo: '#060920', pared: '#0d1435', mesa: '#151c3d', pantalla: '#070b24', oscuro: '#1b2c7a', p1: '#111a45', p2: '#080c26', linea: '#22306b', linea2: '#18224f', input: '#04061a', ropa: '#2f5fd8', av0: '#3d7bff', av1: '#2547b8', av2: '#ffe14a', av3: '#5b3dd8'},
  pulso: {fondo: '#0a0710', panel: '#160d1c', borde: '#ff2e63', naranja: '#ff2e63', claro: '#ff8fab', resalta: '#19d3ff', mut: '#b199b8', luz: '#ff7aa0', cielo: '#0c0713', pared: '#1d0f22', mesa: '#2a1530', pantalla: '#12081a', oscuro: '#5c1238', p1: '#22102a', p2: '#120916', linea: '#3a1a40', linea2: '#2a1330', input: '#0a050d', ropa: '#d8245a', av0: '#ff2e63', av1: '#19d3ff', av2: '#b02a8c', av3: '#7a1a4a'},
};
export const B = {...BASE};
export const usarPaleta = (n: string) => { Object.assign(B, BASE, PALETAS[n] || {}); N.naranja = B.naranja; };
const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
type V = Record<string, {dur: number; texto: string; palabras: {p: string; t: number}[]}>;
const VZ = voz as V;
const ORDEN = ['gancho', 'yo', 'dia', 'mes', 'anio', 'diez', 'giro', 'cta'];
const E: Record<string, {de: number; a: number}> = {};
let _t = 0;
for (const id of ORDEN) { const d = VZ[id].dur + (id === 'cta' ? 1.2 : 0.15); E[id] = {de: _t, a: _t + d}; _t += d; }
export const DUR_CAFEB = _t;
const w = (id: string, p: string) => s2f(VZ[id].palabras.find((x) => x.p.toLowerCase().includes(p.toLowerCase()))?.t ?? 0);

/* ---------- fondo 3D: escritorio de noche, cálido y desenfocado ---------- */
const Cuarto: React.FC = () => {
  const f = useCurrentFrame();
  const z = 9.5 - f * 0.004; const x = Math.sin(f / 140) * 0.35;
  return (
    <AbsoluteFill style={{filter: 'blur(5px) brightness(.8)'}}>
      <ThreeCanvas width={1080} height={1920} camera={{fov: 52, position: [x, 1.0, z], rotation: [0.14, 0, 0]}} gl={{antialias: true}}>
        <color attach="background" args={[B.cielo]} />
        <fog attach="fog" args={[B.cielo, 6, 16]} />
        <ambientLight intensity={0.25} color={B.luz} />
        <pointLight position={[-2.2, 2.4, 0.6]} intensity={30} color={B.luz} distance={9} />
        <pointLight position={[0.3, 1.6, -0.6]} intensity={12} color={B.naranja} distance={6} />
        {/* pared + ventana con luna */}
        <mesh position={[0, 3, -2.5]}><planeGeometry args={[20, 10]} /><meshStandardMaterial color={B.pared} /></mesh>
        <mesh position={[2.6, 3.4, -2.45]}><planeGeometry args={[2.2, 2.6]} /><meshBasicMaterial color="#0e1a3a" /></mesh>
        <mesh position={[3.1, 4.1, -2.4]}><circleGeometry args={[0.22, 32]} /><meshBasicMaterial color="#ffe2a8" /></mesh>
        {/* escritorio */}
        <mesh position={[0, 0.4, 0]}><boxGeometry args={[7, 0.18, 2.6]} /><meshStandardMaterial color={B.mesa} roughness={0.6} /></mesh>
        {/* monitor con paneles naranjas */}
        <mesh position={[0.3, 1.75, -0.8]}><boxGeometry args={[2.8, 1.7, 0.1]} /><meshStandardMaterial color="#0a0706" /></mesh>
        <mesh position={[0.3, 1.75, -0.74]}><planeGeometry args={[2.6, 1.5]} /><meshBasicMaterial color={B.pantalla} /></mesh>
        {[0, 1, 2, 3].map((i) => <mesh key={i} position={[-0.35 + (i % 2) * 1.2, 2.05 - Math.floor(i / 2) * 0.6, -0.73]}><planeGeometry args={[1, 0.45]} /><meshBasicMaterial color={i === 0 ? B.naranja : B.oscuro} /></mesh>)}
        <mesh position={[0.3, 0.75, -0.8]}><boxGeometry args={[0.2, 0.6, 0.2]} /><meshStandardMaterial color="#111" /></mesh>
        {/* teclado, taza, lámpara, planta */}
        <mesh position={[0.3, 0.52, 0.3]}><boxGeometry args={[1.8, 0.06, 0.55]} /><meshStandardMaterial color="#1a1413" /></mesh>
        <mesh position={[-1.6, 0.68, 0.5]}><cylinderGeometry args={[0.2, 0.18, 0.4, 24]} /><meshStandardMaterial color="#e9ddd0" /></mesh>
        <mesh position={[-2.4, 0.55, -0.4]}><cylinderGeometry args={[0.3, 0.35, 0.1, 24]} /><meshStandardMaterial color="#222" /></mesh>
        <mesh position={[-2.4, 1.4, -0.4]}><cylinderGeometry args={[0.04, 0.04, 1.7, 8]} /><meshStandardMaterial color="#222" /></mesh>
        <mesh position={[-2.2, 2.3, -0.2]} rotation={[0.3, 0, -0.5]}><coneGeometry args={[0.35, 0.5, 24, 1, true]} /><meshStandardMaterial color={B.claro} emissive={B.claro} emissiveIntensity={1.2} side={2} /></mesh>
        <mesh position={[2.6, 0.75, 0.3]}><cylinderGeometry args={[0.25, 0.2, 0.5, 16]} /><meshStandardMaterial color="#6b3a24" /></mesh>
        {[0, 1, 2, 3, 4].map((i) => <mesh key={'h' + i} position={[2.6 + Math.sin(i * 1.3) * 0.25, 1.15 + (i % 3) * 0.15, 0.3 + Math.cos(i * 1.3) * 0.25]}><sphereGeometry args={[0.22, 12, 12]} /><meshStandardMaterial color="#2f4a25" /></mesh>)}
      </ThreeCanvas>
      <AbsoluteFill style={{background: 'radial-gradient(90% 60% at 50% 45%, transparent 30%, rgba(8,5,4,.85) 100%)'}} />
    </AbsoluteFill>
  );
};

/* ---------- personaje 3D estilo animación, con el café en la mano ---------- */
const Personaje: React.FC<{d?: number}> = ({d = 0}) => {
  const f = useCurrentFrame();
  const k = sp(f, d, 12, 0.6);
  const sorbo = Math.max(0, Math.sin((f - d - 25) / 14)) * 0.35;
  return (
    <div style={{position: 'absolute', left: 0, top: 300, width: 1080, height: 1150, opacity: Math.min(1, k * 1.4)}}>
      <ThreeCanvas width={1080} height={1120} camera={{fov: 30, position: [0, 1.9, 10.5]}} gl={{alpha: true, antialias: true}}>
        <ambientLight intensity={0.5} color={B.luz} />
        <directionalLight position={[-3, 4, 4]} intensity={2.2} color={B.luz} />
        <pointLight position={[2.5, 1.5, 2]} intensity={25} color={B.naranja} />
        <group position={[0, -1.7 + (1 - k) * -1.5, 0]} rotation={[0, -0.25 + Math.sin(f / 50) * 0.05, 0]}>
          <mesh position={[0, 1.1, 0]}><capsuleGeometry args={[0.75, 1.1, 8, 24]} /><meshStandardMaterial color={B.ropa} roughness={0.8} /></mesh>
          <mesh position={[0, 2.95, 0]}><sphereGeometry args={[0.72, 40, 40]} /><meshStandardMaterial color="#f0b994" roughness={0.55} /></mesh>
          <mesh position={[0, 3.22, -0.12]} scale={[1.02, 0.7, 1]}><sphereGeometry args={[0.76, 32, 32, 0, Math.PI * 2, 0, Math.PI / 2]} /><meshStandardMaterial color="#4a2c1c" /></mesh>
          <mesh position={[0, 2.68, 0.62]} rotation={[0.2, 0, Math.PI]}><torusGeometry args={[0.18, 0.035, 8, 24, Math.PI]} /><meshStandardMaterial color="#7a2e1e" /></mesh>
          {[-0.24, 0.24].map((x) => <group key={x}><mesh position={[x, 3.07, 0.6]}><sphereGeometry args={[0.13, 16, 16]} /><meshStandardMaterial color="#fff" /></mesh><mesh position={[x, 3.07, 0.72]}><sphereGeometry args={[0.065, 16, 16]} /><meshStandardMaterial color="#1a1110" /></mesh></group>)}
          <mesh position={[0, 2.88, 0.72]}><sphereGeometry args={[0.11, 16, 16]} /><meshStandardMaterial color="#d8946c" /></mesh>
          {/* brazo con la taza */}
          <group position={[0.7, 1.9, 0.2]} rotation={[-0.9 - sorbo, 0, 0.35]}>
            <mesh position={[0, -0.45, 0]}><capsuleGeometry args={[0.2, 0.7, 6, 16]} /><meshStandardMaterial color={B.ropa} /></mesh>
            <mesh position={[0, -1.05, 0.05]}><cylinderGeometry args={[0.24, 0.2, 0.42, 24]} /><meshStandardMaterial color="#f2ebe2" /></mesh>
            <mesh position={[0, -0.85, 0.05]} rotation={[Math.PI / 2, 0, 0]}><circleGeometry args={[0.21, 24]} /><meshStandardMaterial color="#5b3420" /></mesh>
          </group>
          <mesh position={[-0.78, 1.5, 0]} rotation={[0, 0, -0.15]}><capsuleGeometry args={[0.2, 0.9, 6, 16]} /><meshStandardMaterial color={B.ropa} /></mesh>
        </group>
      </ThreeCanvas>
    </div>
  );
};

/* ---------- subtítulos ARRIBA: la frase se arma, la palabra clave en caja de selección ---------- */
const limpia = (s: string) => s.toLowerCase().replace(/[^a-záéíóúñü0-9$.]/gi, '');
const SubArriba: React.FC<{id: string; claves: string[]}> = ({id, claves}) => {
  const t = useCurrentFrame() / FPS;
  const pal = VZ[id].palabras;
  /* ventana de hasta 4 palabras que se va armando */
  const vis = pal.filter((p) => p.t <= t + 0.03);
  if (!vis.length) return null;
  const ini = Math.floor((vis.length - 1) / 4) * 4;
  const ws = vis.slice(ini);
  return (
    <div style={{position: 'absolute', top: 210, left: 60, right: 60, display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0 18px', fontFamily: F.texto, fontSize: 58, color: '#f3ece6', textShadow: '0 4px 20px rgba(0,0,0,.9)'}}>
      {ws.map((p, i) => {
        const clave = claves.some((c) => limpia(p.p).includes(limpia(c)));
        const k = interpolate(t - p.t, [0, 0.1], [0.7, 1], {...cl, easing: Easing.out(Easing.back(2))});
        return clave ? (
          <span key={i} style={{position: 'relative', fontWeight: 800, background: B.resalta, color: '#0b0b0b', textShadow: 'none', borderRadius: 6, border: `3px solid ${B.resalta}`, padding: '0 10px', transform: `scale(${k})`, display: 'inline-block'}}>
            {p.p}
            {[['top', 'left'], ['top', 'right'], ['bottom', 'left'], ['bottom', 'right']].map(([a, b]) => <i key={a + b} style={{position: 'absolute', [a]: -7, [b]: -7, width: 11, height: 11, background: '#fff', border: `2px solid ${B.resalta}`}} />)}
          </span>
        ) : <span key={i} style={{fontWeight: 500, transform: `scale(${k})`, display: 'inline-block'}}>{p.p}</span>;
      })}
    </div>
  );
};

/* ---------- piezas ---------- */
const PanelB: React.FC<{titulo: string; chip?: string; x?: number; y: number; w?: number; d?: number; children: React.ReactNode}> = ({titulo, chip, x = 120, y, w: ancho = 840, d = 0, children}) => {
  const f = useCurrentFrame(); const k = sp(f, d, 12, 0.65);
  return (
    <div style={{position: 'absolute', left: x, top: y + Math.sin((f - d) / 30) * 5, width: ancho, opacity: Math.min(1, k * 1.5), transform: `scale(${0.82 + k * 0.18}) rotate(${(1 - k) * -4}deg)`}}>
      <div style={{background: `linear-gradient(180deg,${B.p1},${B.p2})`, border: `2px solid ${B.borde}`, borderRadius: 22, boxShadow: `0 0 40px ${B.naranja}55, 0 30px 80px rgba(0,0,0,.7)`, fontFamily: F.texto, color: B.texto, overflow: 'hidden'}}>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '18px 26px', borderBottom: `1px solid ${B.linea}`, fontSize: 26, fontWeight: 800, letterSpacing: '.14em'}}>
          <span><span style={{color: B.naranja}}>●</span> {titulo}</span>
          {chip && <span style={{color: B.claro, fontSize: 22, border: `1px solid ${B.naranja}88`, borderRadius: 10, padding: '4px 12px'}}>● {chip}</span>}
        </div>
        <div style={{padding: 26}}>{children}</div>
      </div>
    </div>
  );
};
const Etiqueta: React.FC<{txt: string; d: number}> = ({txt, d}) => {
  const f = useCurrentFrame(); const k = sp(f, d, 10, 0.5);
  return <div style={{position: 'absolute', top: 1470, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}><div style={{transform: `scale(${k})`, background: B.naranja, color: B.tinta, fontFamily: F.texto, fontWeight: 900, fontSize: 44, letterSpacing: '.03em', padding: '14px 34px', borderRadius: 16, boxShadow: `0 0 50px ${B.naranja}aa`}}>{txt}</div></div>;
};
const Sello: React.FC<{txt: string; d: number; top: number}> = ({txt, d, top}) => {
  const f = useCurrentFrame(); const k = interpolate(f, [d, d + 6], [2.2, 1], {...cl, easing: Easing.out(Easing.cubic)}); const o = interpolate(f, [d, d + 3], [0, 1], cl);
  return <div style={{position: 'absolute', top, left: 0, right: 0, display: 'flex', justifyContent: 'center', opacity: o}}><div style={{transform: `scale(${k}) rotate(-6deg)`, background: B.naranja, color: B.tinta, fontFamily: F.texto, fontWeight: 900, fontSize: 64, padding: '10px 30px', borderRadius: 12, border: '4px solid #fff', boxShadow: '0 20px 50px rgba(0,0,0,.6)'}}>{txt}</div></div>;
};
const Marca: React.FC = () => <div style={{position: 'absolute', bottom: 120, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}><div style={{background: '#1a1210cc', border: `1px solid ${B.linea}`, borderRadius: 20, padding: '8px 22px', fontFamily: F.texto, fontWeight: 700, fontSize: 26, color: '#e8dcd3'}}><span style={{color: B.naranja}}>●</span> Plata clara</div></div>;
const Fila: React.FC<{l: string; n: string; v: string; on?: boolean}> = ({l, n, v, on = true}) => (
  <div style={{display: 'flex', alignItems: 'center', gap: 18, padding: '12px 0', borderBottom: `1px solid ${B.linea2}`, opacity: on ? 1 : 0.25}}>
    <div style={{width: 54, height: 54, borderRadius: 27, background: B.naranja, display: 'grid', placeItems: 'center', fontWeight: 900, fontSize: 28}}>{l}</div>
    <span style={{flex: 1, fontSize: 36, fontWeight: 700}}>{n}</span><span style={{fontSize: 34, color: B.claro, fontWeight: 700}}>{v}</span>
  </div>
);
const peso = (n: number) => '$' + Math.round(n).toLocaleString('es-AR');

const Chat: React.FC = () => {
  const f = useCurrentFrame(); const q = '¿Cuánto gasto en café por año?'; const n = Math.floor(interpolate(f, [8, 50], [0, q.length], cl));
  const pct = Math.round(interpolate(f, [40, 95], [0, 50], cl));
  return (<>
    {[0.9, 0.7, 0.8, 0.5].map((x, i) => <div key={i} style={{height: 16, borderRadius: 8, background: B.linea, marginBottom: 14, width: `${x * 100}%`, overflow: 'hidden'}}><div style={{height: '100%', width: `${interpolate(f, [30 + i * 8, 70 + i * 8], [0, 100], cl)}%`, background: B.naranja}} /></div>)}
    <div style={{fontSize: 44, fontWeight: 900, color: B.naranja, textAlign: 'center', margin: '6px 0 14px'}}>{pct}%</div>
    <div style={{background: B.input, border: `1px solid ${B.linea}`, borderRadius: 14, padding: '18px 20px', fontSize: 34}}>{q.slice(0, n)}<span style={{opacity: f % 16 < 8 ? 1 : 0}}>|</span></div>
  </>);
};
const Mes: React.FC<{d: number}> = ({d}) => {
  const f = useCurrentFrame(); const n = Math.round(interpolate(f, [d, d + 40], [1, 30], cl));
  return (<>
    <div style={{display: 'grid', gridTemplateColumns: 'repeat(7,1fr)', gap: 10}}>{new Array(30).fill(0).map((_, i) => <div key={i} style={{aspectRatio: '1.3', borderRadius: 8, background: i < n ? B.naranja : B.linea2, boxShadow: i < n ? `0 0 14px ${B.naranja}88` : 'none'}} />)}</div>
    <div style={{display: 'flex', justifyContent: 'space-between', marginTop: 20, fontSize: 40, fontWeight: 800}}><span>Día {n}</span><span style={{color: B.claro}}>{peso(n * 5000)}</span></div>
  </>);
};
const Diez: React.FC<{d: number}> = ({d}) => {
  const f = useCurrentFrame();
  return (<div style={{display: 'flex', alignItems: 'flex-end', gap: 12, height: 380}}>
    {new Array(10).fill(0).map((_, i) => { const k = interpolate(f, [d + i * 3, d + i * 3 + 10], [0, 1], cl); return <div key={i} style={{flex: 1, textAlign: 'center'}}><div style={{height: ((i + 1) / 10) * 330 * k, background: i === 9 ? B.naranja : B.oscuro, borderRadius: '8px 8px 3px 3px', boxShadow: i === 9 ? `0 0 30px ${B.naranja}` : 'none'}} /><div style={{color: B.mut, fontSize: 24, marginTop: 8}}>{i + 1}</div></div>; })}
  </div>);
};
const Enviar: React.FC<{d: number}> = ({d}) => {
  const f = useCurrentFrame();
  return (<>{['@el.que.toma.3', '@cafetero_ok', '@tu_amigo', '@mamá'].map((n, i) => { const on = f > d + i * 8; return (
    <div key={n} style={{display: 'flex', alignItems: 'center', gap: 18, padding: '12px 0', borderBottom: `1px solid ${B.linea2}`}}>
      <div style={{width: 54, height: 54, borderRadius: 27, background: [B.av0, B.av1, B.av2, B.av3][i]}} />
      <span style={{flex: 1, fontSize: 36, fontWeight: 700}}>{n}</span>
      <span style={{background: on ? B.verde : B.naranja, borderRadius: 12, padding: '8px 20px', fontSize: 28, fontWeight: 800}}>{on ? 'Enviado ✓' : 'Enviar'}</span>
    </div>); })}</>);
};

const Escena: React.FC<{id: string; claves: string[]; children: React.ReactNode}> = ({id, claves, children}) => {
  const n = s2f(E[id].a - E[id].de);
  return <Sequence from={s2f(E[id].de)} durationInFrames={n}>{children}<SubArriba id={id} claves={claves} /></Sequence>;
};

export const CafeBrasa: React.FC<{paleta?: string}> = ({paleta = 'brasa'}) => {
  usarPaleta(paleta);
  const fuente = useFuente();
  const at = (id: string) => E[id].de;
  return (
    <FuenteCtx.Provider value={fuente}>
      <AbsoluteFill style={{background: B.fondo}}>
        <Cuarto />
        <Audio src={staticFile('sfx/musica.wav')} volume={0.16} loop />
        <Escena id="gancho" claves={['nunca', 'cuenta']}>
          <PanelB titulo="CHAT CON FITO" chip="CALCULANDO" y={470} d={0}><Chat /></PanelB>
          <Etiqueta txt="NUNCA HICISTE LA CUENTA" d={w('gancho', 'nunca')} />
        </Escena>
        <Escena id="yo" claves={['anoche']}>
          <Personaje d={0} />
          <Etiqueta txt="ANOCHE" d={w('yo', 'anoche')} />
        </Escena>
        <Escena id="dia" claves={['cinco']}>
          <PanelB titulo="TICKET · CAFETERÍA" chip="HOY" y={470} d={0}>
            <Fila l="C" n="Café" v="$3.200" /><Fila l="M" n="Medialuna" v="$1.800" />
            <div style={{display: 'flex', justifyContent: 'space-between', marginTop: 18, fontSize: 48, fontWeight: 900}}><span>Total</span><span style={{color: B.naranja}}>$5.000</span></div>
          </PanelB>
          <Sello txt="POR DÍA" d={w('dia', 'cinco')} top={1080} />
          <Etiqueta txt="PARECE NADA" d={w('dia', 'parece')} />
        </Escena>
        <Escena id="mes" claves={['ciento']}>
          <PanelB titulo="ESTE MES" chip="SUMANDO" y={470} d={0}><Mes d={3} /></PanelB>
          <Etiqueta txt="$150.000 AL MES" d={w('mes', 'ciento')} />
        </Escena>
        <Escena id="anio" claves={['millón']}>
          <Numero txt="$1.825.000" d={2} top={460} size={1.05} />
          <Etiqueta txt="EN UN AÑO" d={w('anio', 'año')} />
        </Escena>
        <Escena id="diez" claves={['dieciocho']}>
          <PanelB titulo="TU CAFÉ · 10 AÑOS" chip="A PRECIO DE HOY" y={470} d={0}><Diez d={4} /></PanelB>
          <Sello txt="+$18.250.000" d={w('diez', 'dieciocho')} top={1120} />
        </Escena>
        <Escena id="giro" claves={['cuesta']}>
          <Personaje d={0} />
          <Etiqueta txt="CUÁNTO TE CUESTA" d={w('giro', 'cuesta')} />
        </Escena>
        <Escena id="cta" claves={['mandáselo', 'tres']}>
          <PanelB titulo="ENVIAR A" chip="GUARDADO" y={470} d={0}><Enviar d={w('cta', 'mandáselo')} /></PanelB>
          <Etiqueta txt="TOCÁ ABAJO ↓" d={w('cta', 'próximo')} />
        </Escena>
        <Marca />
        {ORDEN.slice(1).map((id) => <SFX key={'w' + id} tipo="whoosh" en={at(id) - 0.08} vol={0.35} />)}
        {[at('dia') + w('dia', 'cinco') / FPS, at('diez') + w('diez', 'dieciocho') / FPS].map((t, i) => <SFX key={'s' + i} tipo="stamp" en={t} vol={0.7} />)}
        {[at('gancho') + w('gancho', 'nunca') / FPS, at('mes') + w('mes', 'ciento') / FPS, at('anio') + w('anio', 'millón') / FPS, at('cta') + w('cta', 'mandáselo') / FPS].map((t, i) => <SFX key={'p' + i} tipo="pop" en={t} />)}
        {ORDEN.map((id) => <Sequence key={'v' + id} from={s2f(E[id].de + 0.05)} layout="none"><Audio src={staticFile('voz/cafeb/' + id + '.mp3')} /></Sequence>)}
        <div style={{position: 'absolute', bottom: 50, left: 60, right: 60, textAlign: 'center', fontFamily: F.mono, fontSize: 20, color: B.mut}}>supuesto: café con medialuna $5.000 · a precio de hoy</div>
      </AbsoluteFill>
    </FuenteCtx.Provider>
  );
};
