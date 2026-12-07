import React, {useEffect, useMemo, useState} from 'react';
import {AbsoluteFill, Sequence, Audio, staticFile, useCurrentFrame, interpolate, spring, Easing, delayRender, continueRender} from 'remotion';
import opentype from 'opentype.js';
import {Font} from 'three/examples/jsm/loaders/FontLoader.js';
import {TextGeometry} from 'three/examples/jsm/geometries/TextGeometry.js';
import {ThreeCanvas} from '@remotion/three';
import {useThree} from '@react-three/fiber';
import * as THREE from 'three';
import {Papel, Camara, Encabezado, Titulo, Sticker, Progreso, SFX, F, P, fmt, s2f, FPS} from './lib';
import voz from './voz.json';

/* Reel 3D: sueldo neto (Plata clara). Escenas 3D reales (React Three Fiber) + titulares editoriales encima. */
type VZ = Record<string, {dur: number; texto: string}>;
const VOZ = voz as VZ;
type Esc = {de: number; a: number};
const ORDEN = ['gancho', 'recibo', 'descuentos', 'total', 'aguinaldo', 'calcu', 'cta'] as const;
const E: Record<string, Esc> = {};
let _t = 0;
for (const id of ORDEN) { const d = VOZ[id].dur + (id === 'cta' ? 1.4 : 0.3); E[id] = {de: _t, a: _t + d}; _t += d; }
export const DUR3D = _t;
const len = (id: string) => s2f(E[id].a - E[id].de);
/* momento estimado (s, relativo a la escena) en que la voz dice una palabra */
const w = (id: string, palabra: string) => { const t = VOZ[id].texto; const i = t.indexOf(palabra); return 0.08 + (i < 0 ? 0 : (i / t.length) * VOZ[id].dur); };
export const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
export const sp = (f: number, d: number, damping = 14, mass = 0.7) => spring({frame: f - d, fps: FPS, config: {damping, mass}});

/* ---------- 3D base ---------- */
export const Cam: React.FC<{from: [number, number, number]; to: [number, number, number]; look?: [number, number, number]; dur: number}> = ({from, to, look = [0, 0, 0], dur}) => {
  const f = useCurrentFrame();
  const {camera} = useThree();
  const k = interpolate(f, [0, dur], [0, 1], {...cl, easing: Easing.inOut(Easing.cubic)});
  camera.position.set(from[0] + (to[0] - from[0]) * k, from[1] + (to[1] - from[1]) * k, from[2] + (to[2] - from[2]) * k);
  camera.lookAt(look[0], look[1], look[2]);
  return null;
};
/* fuente 3D (Impact local) para números extruidos */
/* convierte un .ttf a formato typeface de three (igual que TTFLoader, sin CDN) */
const ttfATypeface = (buf: ArrayBuffer) => {
  const font = opentype.parse(buf); const R = Math.round; const sc = 100000 / ((font.unitsPerEm || 2048) * 72);
  const glyphs: Record<string, {ha: number; x_min: number; x_max: number; o: string}> = {};
  for (let i = 0; i < font.glyphs.length; i++) {
    const g = font.glyphs.get(i); const us: number[] = g.unicodes?.length ? g.unicodes : g.unicode !== undefined ? [g.unicode] : [];
    if (!us.length) continue;
    const tk = {ha: R((g.advanceWidth || 0) * sc), x_min: R((g.xMin || 0) * sc), x_max: R((g.xMax || 0) * sc), o: ''};
    for (const cmd of g.path.commands as Array<Record<string, number | string>>) {
      let t = String(cmd.type).toLowerCase(); if (t === 'c') t = 'b'; tk.o += t + ' ';
      if (cmd.x !== undefined) tk.o += R(Number(cmd.x) * sc) + ' ' + R(Number(cmd.y) * sc) + ' ';
      if (cmd.x1 !== undefined) tk.o += R(Number(cmd.x1) * sc) + ' ' + R(Number(cmd.y1) * sc) + ' ';
      if (cmd.x2 !== undefined) tk.o += R(Number(cmd.x2) * sc) + ' ' + R(Number(cmd.y2) * sc) + ' ';
    }
    us.forEach((u) => { glyphs[String.fromCodePoint(u)] = tk; });
  }
  return {glyphs, familyName: 'Impact', ascender: R(font.ascender * sc), descender: R(font.descender * sc), underlinePosition: 0, underlineThickness: 0, boundingBox: {xMin: 0, yMin: 0, xMax: 0, yMax: 0}, resolution: 1000};
};
let fontP: Promise<Font> | null = null;
const cargarFuente = () => (fontP ??= fetch(staticFile('fonts/impact.ttf')).then((r) => r.arrayBuffer()).then((b) => new Font(ttfATypeface(b) as never)));
export const useFuente = () => {
  const [f, setF] = useState<Font | null>(null);
  const [h] = useState(() => delayRender('fuente 3D'));
  useEffect(() => { cargarFuente().then((x) => { setF(x); continueRender(h); }); }, [h]);
  return f;
};
export const FuenteCtx =React.createContext<Font | null>(null);
/* Texto 3D extruido pegado a la cámara (como un titular), entra con spring y gira apenas */
export const Texto3D: React.FC<{txt: string; d: number; y?: number; size?: number; color?: string; dist?: number; sombra?: boolean}> = ({txt, d, y = 1.05, size = 0.85, color = P.rojo, dist = 10, sombra = true}) => {
  const fuente = React.useContext(FuenteCtx);
  const f = useCurrentFrame();
  const {camera} = useThree();
  const geo = useMemo(() => { if (!fuente) return null; const g = new TextGeometry(txt, {font: fuente, size, depth: size * 0.32, height: size * 0.32, curveSegments: 6, bevelEnabled: true, bevelThickness: size * 0.04, bevelSize: size * 0.025, bevelSegments: 3} as never); g.center(); return g; }, [fuente, txt, size]);
  if (!geo) return null;
  const k = sp(f, d, 11, 0.7);
  if (k <= 0.001) return null;
  camera.updateMatrixWorld();
  const pos = camera.localToWorld(new THREE.Vector3(0, y, -dist));
  const q = camera.quaternion.clone().multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(-0.18 + (1 - k) * 1.2, Math.sin((f - d) / 22) * 0.22, -0.05)));
  return (
    <mesh geometry={geo} position={pos} quaternion={q} scale={[k, k, k]} castShadow={sombra}>
      <meshStandardMaterial color={color} roughness={0.3} metalness={0.15} emissive={color} emissiveIntensity={0.12} />
    </mesh>
  );
};
export const Mundo: React.FC<{children: React.ReactNode; foco?: [number, number, number]}> = ({children, foco = [0, -2.5, 0]}) => <MundoIn foco={foco} fuente={React.useContext(FuenteCtx)}>{children}</MundoIn>;
const MundoIn: React.FC<{children: React.ReactNode; foco: [number, number, number]; fuente: Font | null}> = ({children, foco, fuente}) => (
  <ThreeCanvas width={1080} height={1920} style={{position: 'absolute', inset: 0}} camera={{fov: 35, position: [0, 0, 14]}} shadows gl={{antialias: true, preserveDrawingBuffer: true}}>
    <ambientLight intensity={0.9} />
    <hemisphereLight args={['#fff6e6', '#c9b99f', 0.7]} />
    <directionalLight position={[4, 9, 7]} intensity={2.1} castShadow shadow-mapSize={[2048, 2048]} shadow-camera-left={-10} shadow-camera-right={10} shadow-camera-top={10} shadow-camera-bottom={-10} />
    <pointLight position={[-6, 3, 6]} intensity={30} color="#ffd9a8" />
    <fog attach="fog" args={['#efe8dc', 16, 34]} />
    <color attach="background" args={['#efe8dc']} />
    <FuenteCtx.Provider value={fuente}>{children}</FuenteCtx.Provider>
  </ThreeCanvas>
);
export const Piso: React.FC<{y: number}> = ({y}) => (
  <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, y, 0]} receiveShadow><planeGeometry args={[60, 60]} /><shadowMaterial opacity={0.22} /></mesh>
);

/* textura de billete dibujada en canvas (se crea una vez) */
export const texCache:Record<string, THREE.CanvasTexture> = {};
export const texBillete = (txt: string, fondo: string, tinta: string) => {
  const k = txt + fondo;
  if (texCache[k]) return texCache[k];
  const c = document.createElement('canvas'); c.width = 640; c.height = 300;
  const g = c.getContext('2d')!;
  g.fillStyle = fondo; g.fillRect(0, 0, 640, 300);
  g.strokeStyle = tinta; g.lineWidth = 8; g.globalAlpha = 0.5; g.strokeRect(18, 18, 604, 264); g.globalAlpha = 0.25;
  for (let i = 0; i < 9; i++) { g.beginPath(); g.arc(520, 150, 20 + i * 12, 0, Math.PI * 2); g.stroke(); }
  g.globalAlpha = 1; g.fillStyle = tinta; g.font = 'bold 92px Anton, Impact, sans-serif'; g.textBaseline = 'middle'; g.fillText(txt, 50, 150);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  texCache[k] = t; return t;
};
export const Billete3D: React.FC<{pos: [number, number, number]; rot?: [number, number, number]; rojo?: boolean; txt?: string; s?: number}> = ({pos, rot = [0, 0, 0], rojo, txt = '$100.000', s = 1}) => {
  const tex = texBillete(txt, rojo ? '#f2a49c' : '#9fd6ad', rojo ? '#8a1c14' : '#1e5a31');
  return (
    <mesh position={pos} rotation={rot} scale={s} castShadow receiveShadow>
      <boxGeometry args={[3.2, 0.03, 1.5]} />
      <meshStandardMaterial attach="material-0" color={rojo ? '#e98d84' : '#86c596'} />
      <meshStandardMaterial attach="material-1" color={rojo ? '#e98d84' : '#86c596'} />
      <meshStandardMaterial attach="material-2" map={tex} roughness={0.75} />
      <meshStandardMaterial attach="material-3" color={rojo ? '#d97a70' : '#78b688'} />
      <meshStandardMaterial attach="material-4" color={rojo ? '#e98d84' : '#86c596'} />
      <meshStandardMaterial attach="material-5" color={rojo ? '#e98d84' : '#86c596'} />
    </mesh>
  );
};
export const Moneda: React.FC<{pos: [number, number, number]; rot?: [number, number, number]; color?: string; r?: number}> = ({pos, rot = [0, 0, 0], color = '#e9b949', r = 0.42}) => (
  <mesh position={pos} rotation={rot} castShadow receiveShadow>
    <cylinderGeometry args={[r, r, 0.14, 40]} />
    <meshStandardMaterial color={color} metalness={0.55} roughness={0.32} />
  </mesh>
);
/* pseudo-aleatorio determinístico */
export const rnd = (i: number, s = 1) => { const x = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return x - Math.floor(x); };

/* ---------- escenas 3D ---------- */
/* 1. Pila de 10 billetes de 100 mil cae; 1,7 se vuelven rojos y salen volando */
const PilaGancho: React.FC<{dur: number; vuela: number}> = ({dur, vuela}) => {
  const f = useCurrentFrame();
  return (
    <Mundo>
      <Cam from={[0, 3, 11]} to={[2.6, 4.4, 8.8]} look={[0, -3.2, 0]} dur={dur} />
      <Piso y={-4.2} />
      <Texto3D txt="830 MIL" d={vuela} y={1.15} size={0.62} />
      {new Array(10).fill(0).map((_, i) => {
        const d = i * 2.2; const k = sp(f, d, 12, 0.6);
        const y = -4.1 + i * 0.16; const fly = i >= 8 ? sp(f, vuela + (i - 8) * 4, 16, 0.9) : 0;
        const rojo = i >= 8 && f > vuela - 3;
        return <Billete3D key={i} rojo={rojo} pos={[(rnd(i) - 0.5) * 0.3 + fly * (i === 9 ? 6 : 5), y + (1 - k) * 9 + fly * (4 + i * 0.3), (rnd(i, 2) - 0.5) * 0.3 - fly * 2]} rot={[fly * 1.2, (rnd(i, 3) - 0.5) * 0.5 + fly * 2.4, (1 - k) * 0.6 + fly * 0.9]} />;
      })}
    </Mundo>
  );
};

/* 2. Recibo 3D que se despliega hacia cámara */
const texRecibo = () => {
  if (texCache.recibo) return texCache.recibo;
  const c = document.createElement('canvas'); c.width = 600; c.height = 900; const g = c.getContext('2d')!;
  g.fillStyle = '#fffdf8'; g.fillRect(0, 0, 600, 900);
  g.fillStyle = '#7a7268'; g.font = '28px monospace'; g.fillText('RECIBO DE HABERES · NOV', 40, 70);
  g.fillStyle = '#1d1b18'; g.font = 'bold 44px monospace'; g.fillText('Bruto', 40, 160); g.fillText('$1.000.000', 300, 160);
  const filas = [['Jubilación 11%', '-110.000'], ['PAMI 3%', '-30.000'], ['Obra social 3%', '-30.000']];
  g.font = '34px monospace';
  filas.forEach(([a, b], i) => { g.fillStyle = '#1d1b18'; g.fillText(a, 40, 270 + i * 90); g.fillStyle = '#e5372b'; g.fillText(b, 390, 270 + i * 90); g.strokeStyle = '#d8d0c2'; g.setLineDash([10, 8]); g.beginPath(); g.moveTo(40, 300 + i * 90); g.lineTo(560, 300 + i * 90); g.stroke(); });
  g.setLineDash([]); g.fillStyle = '#1f9d55'; g.font = 'bold 56px monospace'; g.fillText('Neto  $830.000', 40, 620);
  for (let i = 0; i < 8; i++) { g.fillStyle = '#efe8dc'; g.fillRect(40, 690 + i * 24, 300 + rnd(i) * 200, 10); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; texCache.recibo = t; return t;
};
const Recibo3D: React.FC<{dur: number}> = ({dur}) => {
  const f = useCurrentFrame();
  const k = sp(f, 0, 15, 0.9);
  const tex = texRecibo();
  return (
    <Mundo>
      <Cam from={[-3, 1.5, 19]} to={[1.5, 0.8, 16.5]} look={[0, -1.2, 0]} dur={dur} />
      <Piso y={-5.5} />
      <group position={[0, -2.6 - (1 - k) * 5, 0]} rotation={[-1.25 * (1 - k) - 0.12, 0.35 * (1 - k) + 0.12, -0.08 + (1 - k) * 0.3]}>
        <mesh castShadow receiveShadow><boxGeometry args={[5.2, 7.8, 0.04]} /><meshStandardMaterial attach="material-4" map={tex} roughness={0.85} /><meshStandardMaterial attach="material-5" color="#efe8dc" /><meshStandardMaterial attach="material-0" color="#fff" /><meshStandardMaterial attach="material-1" color="#fff" /><meshStandardMaterial attach="material-2" color="#fff" /><meshStandardMaterial attach="material-3" color="#fff" /></mesh>
      </group>
      {[0, 1, 2, 3, 4].map((i) => <Moneda key={i} pos={[-3 + i * 1.5, -5.3 + 0.07, 2 + rnd(i) * 1.5]} rot={[0, 0, 0]} />)}
    </Mundo>
  );
};

/* 3. Columna del bruto: se cortan las rebanadas 11% / 3% / 3% y caen */
const Columna: React.FC<{dur: number; marcas: number[]}> = ({dur, marcas}) => {
  const f = useCurrentFrame();
  const H = 4.6, base = -5.6;
  const partes = [{p: 0.83, c: P.verde}, {p: 0.11, c: P.rojo}, {p: 0.03, c: '#f2735f'}, {p: 0.03, c: '#ff9a7a'}];
  let y = base;
  const k0 = sp(f, 0, 15, 0.8);
  return (
    <Mundo>
      <Cam from={[-5, 3, 17]} to={[3.5, 3.8, 15.5]} look={[1.4, -1.8, 0]} dur={dur} />
      <Piso y={base} />
      <Texto3D txt="$1.000.000" d={4} y={1.45} size={0.5} color={P.verde} />
      {partes.map((pt, i) => {
        const h = H * pt.p * k0; const cy = y + h / 2; y += h;
        const m = i > 0 ? marcas[i - 1] : 1e9; const s = i > 0 ? sp(f, m, 13, 0.8) : 0;
        const caida = i > 0 ? interpolate(f, [m + 8, m + 30], [0, 1], {...cl, easing: Easing.in(Easing.quad)}) : 0;
        return (
          <mesh key={i} castShadow receiveShadow position={[1.6 + s * 2.2, cy - caida * (cy - base - 0.3), -s * 1.2]} rotation={[0, -s * 0.35, -caida * 0.25]}>
            <boxGeometry args={[2.6, Math.max(0.01, h - 0.02), 2.6]} />
            <meshStandardMaterial color={pt.c} roughness={0.4} metalness={0.05} />
          </mesh>
        );
      })}
      {/* columna fantasma del bruto original */}
      <mesh position={[1.6, base + (H * k0) / 2, 0]}><boxGeometry args={[2.66, H * k0, 2.66]} /><meshStandardMaterial color="#1d1b18" transparent opacity={0.06} /></mesh>
    </Mundo>
  );
};

/* 4. Grilla de 100 monedas: 17 se ponen rojas y se levantan */
const Grilla: React.FC<{dur: number; d: number}> = ({dur, d}) => {
  const f = useCurrentFrame();
  return (
    <Mundo>
      <Cam from={[0, 15, 10]} to={[2, 13.5, 12]} look={[0, -3, -2.6]} dur={dur} />
      <Piso y={-3.2} />
      <Texto3D txt="17 DE 100" d={d} y={1.1} size={0.55} />
      {new Array(100).fill(0).map((_, i) => {
        const x = (i % 10) - 4.5, z = Math.floor(i / 10) - 4.5;
        const k = sp(f, i * 0.35, 12, 0.5);
        const roja = (i * 37) % 100 < 17;
        const up = roja ? sp(f, d + ((i * 37) % 17) * 1.2, 11, 0.7) : 0;
        return <Moneda key={i} r={0.4} color={roja && f > d - 6 ? P.rojo : '#e9b949'} pos={[x * 0.95, -3.1 + (1 - k) * 6 + up * (2.2 + rnd(i) * 1.2), z * 0.95 - 2]} rot={[up * 1.4, up * rnd(i, 4) * 3, up * 0.6]} />;
      })}
    </Mundo>
  );
};

/* 5. Aguinaldo: dos pilas de monedas (JUN / DIC), a cada una le sacan la parte roja */
const Aguinaldo3D: React.FC<{dur: number; d: number}> = ({dur, d}) => {
  const f = useCurrentFrame();
  return (
    <Mundo>
      <Cam from={[0, 2.5, 20]} to={[-2.5, 4, 18]} look={[0, -1.6, 0]} dur={dur} />
      <Piso y={-4.5} />
      {[-1.9, 1.9].map((x, s) => new Array(14).fill(0).map((_, i) => {
        const k = sp(f, s * 6 + i * 1.3, 13, 0.5);
        const roja = i >= 12; const up = roja ? sp(f, d + s * 5 + (i - 12) * 3, 12, 0.7) : 0;
        return <Moneda key={s + '-' + i} r={0.95} color={roja && f > d - 8 ? P.rojo : '#e9b949'} pos={[x + up * (s ? 2.5 : -2.5), -4.43 + i * 0.15 + (1 - k) * 8 + up * 3, up * 1.5]} rot={[up * 1.6, 0, up * (s ? -0.8 : 0.8)]} />;
      }))}
    </Mundo>
  );
};

/* 6/7. Lluvia de billetes y monedas al fondo */
const Lluvia: React.FC<{dur: number; n?: number}> = ({dur, n = 22}) => {
  const f = useCurrentFrame();
  return (
    <Mundo>
      <Cam from={[0, 0, 14]} to={[0, -0.6, 12]} look={[0, -0.5, 0]} dur={dur} />
      {new Array(n).fill(0).map((_, i) => {
        const v = 0.09 + rnd(i, 5) * 0.08; const y = 8 - ((f * v + rnd(i, 6) * 18) % 18);
        const pos: [number, number, number] = [(rnd(i, 7) - 0.5) * 11, y, -3 - rnd(i, 8) * 7];
        const rot: [number, number, number] = [f * 0.03 + i, f * 0.02 * (i % 2 ? 1 : -1), f * 0.025 + i * 2];
        return i % 3 ? <Billete3D key={i} pos={pos} rot={rot} /> : <Moneda key={i} pos={pos} rot={rot} r={0.6} />;
      })}
    </Mundo>
  );
};

/* ---------- 2D encima ---------- */
const Neto: React.FC<{marcas: number[]}> = ({marcas}) => {
  const f = useCurrentFrame();
  const pasos = [110000, 30000, 30000];
  let v = 1000000;
  marcas.forEach((m, i) => { v -= interpolate(f, [m, m + 12], [0, pasos[i]], {...cl, easing: Easing.out(Easing.cubic)}); });
  const pulso = marcas.reduce((a, m) => a + Math.max(0, 1 - Math.abs(f - m - 6) / 8), 0);
  return (
    <div style={{position: 'absolute', left: 70, bottom: 250, background: '#fffdf8', borderRadius: 26, padding: '22px 30px', boxShadow: '0 30px 60px rgba(60,40,20,.25)', transform: `rotate(-3deg) scale(${1 + pulso * 0.06})`}}>
      <div style={{fontFamily: F.mono, fontSize: 28, color: P.mut}}>te queda</div>
      <div style={{fontFamily: F.titulo, fontSize: 120, color: v < 999999 ? P.verde : P.tinta, lineHeight: 1}}>{fmt(v)}</div>
    </div>
  );
};
const Telefono: React.FC<{d: number}> = ({d}) => {
  const f = useCurrentFrame();
  const k = sp(f, d, 14, 0.8);
  const typed = '1.000.000'.slice(0, Math.max(0, Math.floor((f - d - 10) / 2.5)));
  const res = f > d + 42;
  const ry = interpolate(f, [d, d + 90], [28, -10], cl);
  return (
    <div style={{position: 'absolute', left: 250, top: 600, perspective: 1600}}>
      <div style={{width: 580, height: 1120, borderRadius: 86, background: '#111', padding: 20, boxShadow: '0 70px 110px rgba(60,40,20,.4)', transform: `translateY(${(1 - k) * 900}px) rotateY(${ry}deg) rotateX(8deg) rotateZ(-4deg)`}}>
        <div style={{width: '100%', height: '100%', borderRadius: 68, background: '#f2f2f7', padding: '100px 40px', fontFamily: F.texto}}>
          <div style={{fontSize: 32, color: P.mut}}>Plata clara</div>
          <div style={{fontSize: 58, fontWeight: 800, margin: '6px 0 44px'}}>Sueldo neto</div>
          <div style={{background: '#fff', borderRadius: 24, padding: 30}}>
            <div style={{fontSize: 28, color: P.mut}}>Sueldo bruto</div>
            <div style={{fontSize: 62, fontWeight: 700}}>${typed}<span style={{opacity: f % 20 < 10 ? 1 : 0}}>|</span></div>
          </div>
          <div style={{background: res ? '#34c759' : '#0a84ff', color: '#fff', borderRadius: 24, padding: 30, textAlign: 'center', fontSize: 38, fontWeight: 700, marginTop: 26, transform: `scale(${res ? 1 + 0.08 * Math.max(0, 1 - (f - d - 42) / 10) : 1})`}}>{res ? 'Te quedan $830.000' : 'Calcular'}</div>
        </div>
      </div>
    </div>
  );
};
const Comentario: React.FC<{d: number}> = ({d}) => {
  const f = useCurrentFrame();
  const k = sp(f, d - 6, 14, 0.7);
  const txt = 'SUELDO'.slice(0, Math.max(0, Math.floor((f - d) / 3)));
  return (
    <div style={{position: 'absolute', left: 90, top: 1180, width: 900, background: '#fff', borderRadius: 30, padding: 30, boxShadow: '0 30px 60px rgba(60,40,20,.25)', fontFamily: F.texto, transform: `translateY(${(1 - k) * 300}px)`, opacity: k}}>
      <div style={{fontSize: 30, color: P.mut, marginBottom: 14}}>Comentarios</div>
      <div style={{display: 'flex', gap: 14, alignItems: 'center', border: '2px solid #e5e5ea', borderRadius: 44, padding: '18px 26px', fontSize: 44}}>
        <span style={{flex: 1}}>{txt}<span style={{opacity: f % 16 < 8 ? 1 : 0}}>|</span></span><b style={{color: P.azul}}>Publicar</b>
      </div>
    </div>
  );
};
const Num: React.FC<{n: number}> = ({n}) => (
  <div style={{position: 'absolute', right: 70, bottom: 120, fontFamily: F.mono, fontSize: 26, color: P.mut}}>{String(n).padStart(2, '0')} / 07 · plata clara</div>
);
const Esc3: React.FC<{id: string; children: React.ReactNode; whip?: boolean}> = ({id, children, whip = true}) => (
  <Sequence from={s2f(E[id].de)} durationInFrames={len(id)}>
    <Camara dur={len(id)} whip={whip} hasta={1.04}>{children}<Num n={ORDEN.indexOf(id as typeof ORDEN[number]) + 1} /></Camara>
  </Sequence>
);

export const SueldoNeto3D: React.FC = () => {
  const g = (id: string, p: string) => s2f(w(id, p));
  const marcas = [g('descuentos', 'once'), g('descuentos', 'tres de PAMI'), g('descuentos', 'tres de obra')];
  const at = (id: string, t: number) => E[id].de + t;
  const fuente = useFuente();
  return (
    <FuenteCtx.Provider value={fuente}>
    <AbsoluteFill>
      <Papel />
      <Audio src={staticFile('sfx/musica.wav')} volume={0.2} />
      <Esc3 id="gancho" whip={false}>
        <PilaGancho dur={len('gancho')} vuela={g('gancho', 'ochocientos')} />
        <Encabezado kicker="// sueldo · el gancho" frase={VOZ.gancho.texto} clave={['millón']} dur={len('gancho')} />
        <Sticker texto="¿y el resto?" x={560} y={860} rot={7} d={g('gancho', '¿Y')} fondo={P.tinta} />
      </Esc3>
      <Esc3 id="recibo">
        <Recibo3D dur={len('recibo')} />
        <Encabezado kicker="// paso 1 · el recibo" frase={VOZ.recibo.texto} clave={['recibo']} dur={len('recibo')} />
      </Esc3>
      <Esc3 id="descuentos">
        <Columna dur={len('descuentos')} marcas={marcas} />
        <Encabezado kicker="// paso 2 · los descuentos" frase={VOZ.descuentos.texto} clave={['aportes']} dur={len('descuentos')} />
        <Sticker texto="-11% jubilación" x={560} y={720} rot={6} d={marcas[0]} size={56} />
        <Sticker texto="-3% PAMI" x={600} y={840} rot={-5} d={marcas[1]} fondo={P.azul} size={56} />
        <Sticker texto="-3% obra social" x={520} y={960} rot={4} d={marcas[2]} fondo={P.azul} size={56} />
        <Neto marcas={marcas} />
      </Esc3>
      <Esc3 id="total">
        <Grilla dur={len('total')} d={g('total', 'diecisiete')} />
        <Encabezado kicker="// la cuenta" frase={VOZ.total.texto} clave={['cien']} dur={len('total')} />
      </Esc3>
      <Esc3 id="aguinaldo">
        <Aguinaldo3D dur={len('aguinaldo')} d={g('aguinaldo', 'mismo')} />
        <Encabezado kicker="// ojo con esto" frase={VOZ.aguinaldo.texto} clave={['aguinaldo']} dur={len('aguinaldo')} />
        <Titulo texto="el mismo 17%" d={g('aguinaldo', 'mismo')} size={190} top={580} />
        <Sticker texto="JUN" x={150} y={1500} rot={-6} d={10} fondo={P.azul} size={60} />
        <Sticker texto="DIC" x={760} y={1500} rot={6} d={16} fondo={P.azul} size={60} />
      </Esc3>
      <Esc3 id="calcu">
        <Lluvia dur={len('calcu')} n={16} />
        <Encabezado kicker="// hacelo con tu sueldo" frase={VOZ.calcu.texto} clave={['bruto']} dur={len('calcu')} />
        <Telefono d={4} />
      </Esc3>
      <Esc3 id="cta">
        <Lluvia dur={len('cta')} n={26} />
        <Encabezado kicker="// guardalo" frase={VOZ.cta.texto} clave={['SUELDO']} dur={len('cta')} />
        <Titulo texto="Comentá" d={g('cta', 'SUELDO') - 8} size={220} top={620} />
        <Sticker texto="SUELDO" x={500} y={880} rot={-6} d={g('cta', 'SUELDO')} size={130} />
        <Comentario d={g('cta', 'SUELDO') + 14} />
      </Esc3>
      {ORDEN.slice(1).map((id) => <SFX key={'w' + id} tipo="whoosh" en={E[id].de - 0.12} vol={0.5} />)}
      {[at('gancho', w('gancho', '¿Y')), ...[0, 1, 2].map((i) => at('descuentos', marcas[i] / FPS)), at('aguinaldo', 10 / FPS), at('cta', w('cta', 'SUELDO'))].map((t, i) => <SFX key={'p' + i} tipo="pop" en={t} />)}
      {[at('gancho', w('gancho', 'ochocientos')), at('total', w('total', 'diecisiete')), at('aguinaldo', w('aguinaldo', 'mismo'))].map((t, i) => <SFX key={'s' + i} tipo="stamp" en={t} vol={0.7} />)}
      {ORDEN.map((id) => <Sequence key={'v' + id} from={s2f(E[id].de + 0.08)} layout="none"><Audio src={staticFile('voz/' + id + '.mp3')} volume={1} /></Sequence>)}
      <Progreso total={s2f(DUR3D)} />
      <div style={{position: 'absolute', bottom: 60, left: 80, fontFamily: F.mono, fontSize: 24, color: P.mut}}>aportes: ley 24.241, 19.032 y 23.660 · sin ganancias</div>
    </AbsoluteFill>
    </FuenteCtx.Provider>
  );
};
