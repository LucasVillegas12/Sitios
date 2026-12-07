import React, {useMemo} from 'react';
import {AbsoluteFill, Sequence, Audio, staticFile, useCurrentFrame, interpolate, Easing} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import * as THREE from 'three';
import {TextGeometry} from 'three/examples/jsm/geometries/TextGeometry.js';
import {F, s2f, FPS, SFX} from './lib';
import {FuenteCtx, useFuente, sp, rnd} from './reel3d';

/* Estilo "noche" (referencia principal: reel @_mati.alvez "motor de contenido"):
   fondo negro con bokeh, grilla en perspectiva y confeti; paneles de app oscuros que entran con resorte;
   números gigantes extruidos (cara blanca, canto naranja) con halo; gente voxel en fila sobre una franja a cuadros;
   subtítulos de 1-2 palabras en blanco, la palabra clave en serif itálica dentro de una caja azul con manijas. */
export const N = {fondo: '#06070a', panel: '#14161b', borde: '#2a2d36', texto: '#f4f4f6', mut: '#8b8f9a', naranja: '#ff6b2c', rojo: '#e5372b', azul: '#1b2c7a', verde: '#2fd27a'};
const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
type Pal = {p: string; t: number};

/* ---------- fondo ---------- */
export const FondoNoche: React.FC<{seed?: number}> = ({seed = 1}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: `radial-gradient(120% 70% at 50% 35%, #12141b 0%, ${N.fondo} 70%)`, overflow: 'hidden'}}>
      {/* grilla en perspectiva */}
      <div style={{position: 'absolute', left: -600, right: -600, top: 1150, height: 1400, perspective: 600, perspectiveOrigin: '50% 0%'}}>
        <div style={{position: 'absolute', inset: 0, transform: 'rotateX(72deg)', transformOrigin: '50% 0%', backgroundImage: 'linear-gradient(rgba(120,130,160,.22) 2px, transparent 2px), linear-gradient(90deg, rgba(120,130,160,.22) 2px, transparent 2px)', backgroundSize: '110px 110px', backgroundPosition: `0 ${(f * 2) % 110}px`, maskImage: 'linear-gradient(transparent, #000 30%, #000 70%, transparent)'}} />
      </div>
      {/* bokeh */}
      {new Array(14).fill(0).map((_, i) => {
        const r = 30 + rnd(i, seed) * 110; const x = rnd(i, seed + 2) * 1080; const y = (rnd(i, seed + 3) * 1920 - f * (0.2 + rnd(i, 4) * 0.5)) % 1920;
        return <div key={i} style={{position: 'absolute', left: x, top: y < 0 ? y + 1920 : y, width: r, height: r, borderRadius: '50%', background: 'rgba(255,255,255,.07)', filter: `blur(${4 + rnd(i, 9) * 10}px)`}} />;
      })}
      {/* confeti */}
      {new Array(26).fill(0).map((_, i) => {
        const cols = [N.naranja, '#4fd1ff', '#ffd23f', '#7bff9e', '#fff'];
        const y = (rnd(i, seed + 7) * 1920 - f * (0.6 + rnd(i, 8))) % 1920;
        return <div key={'c' + i} style={{position: 'absolute', left: rnd(i, seed + 6) * 1080, top: y < 0 ? y + 1920 : y, width: 8, height: 8, background: cols[i % 5], opacity: 0.55, transform: `rotate(${f * 3 + i * 40}deg)`}} />;
      })}
    </AbsoluteFill>
  );
};

/* ---------- subtítulos palabra por palabra ---------- */
const limpia = (s: string) => s.toLowerCase().replace(/[^a-záéíóúñü0-9$.]/gi, '');
export const Subtitulos: React.FC<{pal: Pal[]; claves?: string[]; top?: number}> = ({pal, claves = [], top = 1430}) => {
  const f = useCurrentFrame(); const t = f / FPS;
  /* bloques de hasta 2 palabras; una clave va sola */
  const bloques: {ws: Pal[]; t: number}[] = [];
  const esClave = (w: string) => claves.some((c) => limpia(w).includes(limpia(c)));
  pal.forEach((w) => { const ult = bloques[bloques.length - 1]; if (!ult || ult.ws.length >= 2 || esClave(w.p) || esClave(ult.ws[0].p)) bloques.push({ws: [w], t: w.t}); else ult.ws.push(w); });
  let i = -1; bloques.forEach((b, k) => { if (b.t <= t + 0.05) i = k; });
  if (i < 0) return null;
  const b = bloques[i]; const k = interpolate(t - b.t, [0, 0.12], [0.6, 1], {...cl, easing: Easing.out(Easing.back(2.5))});
  const clave = esClave(b.ws[0].p);
  const txt = b.ws.map((w) => w.p).join(' ');
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top, display: 'flex', justifyContent: 'center', transform: `scale(${k})`}}>
      {clave ? (
        <div style={{position: 'relative', background: N.azul, border: '3px solid #c9d4ff', padding: '6px 26px 12px', fontFamily: F.serif, fontStyle: 'italic', fontSize: 104, color: '#fff', lineHeight: 1.05}}>
          {txt}
          {[[-9, -9], [-9, 'r'], ['b', -9], ['b', 'r']].map(([a, c], j) => <div key={j} style={{position: 'absolute', width: 14, height: 14, background: '#fff', border: '2px solid #4a6cff', [a === 'b' ? 'bottom' : 'top']: -9, [c === 'r' ? 'right' : 'left']: -9}} />)}
        </div>
      ) : (
        <div style={{fontFamily: F.texto, fontWeight: 700, fontSize: 92, color: '#fff', textShadow: '0 6px 30px rgba(0,0,0,.8)', letterSpacing: '-0.02em'}}>{txt}</div>
      )}
    </div>
  );
};

/* ---------- panel de app oscuro ---------- */
export const Panel: React.FC<{x: number; y: number; w: number; d?: number; children: React.ReactNode; claro?: boolean; rot?: number}> = ({x, y, w, d = 0, children, claro, rot = 0}) => {
  const f = useCurrentFrame();
  const k = sp(f, d, 13, 0.7);
  const flota = Math.sin((f - d) / 25) * 6;
  return (
    <div style={{position: 'absolute', left: x, top: y + flota, width: w, perspective: 1400, opacity: Math.min(1, k * 1.5)}}>
      <div style={{background: claro ? '#f6f3ee' : N.panel, color: claro ? '#1d1b18' : N.texto, border: `2px solid ${claro ? '#e2ddd3' : N.borde}`, borderRadius: 26, padding: 30, fontFamily: F.texto, boxShadow: '0 40px 90px rgba(0,0,0,.6)', transform: `translateY(${(1 - k) * 160}px) rotateX(${(1 - k) * 35}deg) rotate(${rot}deg) scale(${0.9 + k * 0.1})`}}>{children}</div>
    </div>
  );
};
export const Kicker: React.FC<{txt: string; d?: number; top: number}> = ({txt, d = 0, top}) => {
  const f = useCurrentFrame(); const k = interpolate(f, [d, d + 10], [0, 1], cl);
  return <div style={{position: 'absolute', top, left: 0, right: 0, textAlign: 'center', fontFamily: F.texto, fontWeight: 600, fontSize: 40, letterSpacing: `${0.2 + (1 - k) * 0.4}em`, color: '#cfd3dc', opacity: k}}>{txt}</div>;
};
export const Pill: React.FC<{txt: string; x: number; y: number; d: number; color?: string; rot?: number}> = ({txt, x, y, d, color = N.naranja, rot = -4}) => {
  const f = useCurrentFrame(); const k = sp(f, d, 10, 0.5);
  return <div style={{position: 'absolute', left: x, top: y, transform: `scale(${k}) rotate(${rot}deg)`, background: color, color: '#fff', fontFamily: F.titulo, fontSize: 52, padding: '10px 26px', borderRadius: 14, boxShadow: `0 10px 40px ${color}88`}}>{txt}</div>;
};

/* ---------- número gigante extruido (cara blanca, canto naranja) ---------- */
const NumeroMesh: React.FC<{txt: string; d: number; size: number}> = ({txt, d, size}) => {
  const fuente = React.useContext(FuenteCtx);
  const f = useCurrentFrame();
  const geo = useMemo(() => { if (!fuente) return null; const g = new TextGeometry(txt, {font: fuente, size, depth: size * 0.28, height: size * 0.28, curveSegments: 8, bevelEnabled: true, bevelThickness: size * 0.03, bevelSize: size * 0.02, bevelSegments: 3} as never); g.center(); return g; }, [fuente, txt, size]);
  if (!geo) return null;
  const k = sp(f, d, 11, 0.7);
  return (
    <mesh geometry={geo} scale={[k, k, k]} rotation={[0.12 + (1 - k) * 1.1, -0.28 + Math.sin((f - d) / 30) * 0.08, 0]}>
      <meshStandardMaterial attach="material-0" color="#ffffff" roughness={0.35} />
      <meshStandardMaterial attach="material-1" color={N.naranja} roughness={0.5} emissive={N.naranja} emissiveIntensity={0.25} />
    </mesh>
  );
};
export const Numero: React.FC<{txt: string; d: number; top?: number; size?: number}> = ({txt, d, top = 380, size = 1.6}) => {
  const fuente = React.useContext(FuenteCtx);
  const f = useCurrentFrame(); const g = interpolate(f, [d, d + 14], [0, 1], cl);
  return (
    <div style={{position: 'absolute', left: 0, top, width: 1080, height: 760}}>
      <div style={{position: 'absolute', left: 140, top: 160, width: 800, height: 440, borderRadius: '50%', background: `radial-gradient(closest-side, ${N.naranja}66, transparent)`, opacity: g, filter: 'blur(20px)'}} />
      <ThreeCanvas width={1080} height={760} style={{position: 'absolute', inset: 0}} camera={{fov: 30, position: [0, 0, 12]}} gl={{alpha: true, antialias: true}}>
        <ambientLight intensity={0.9} />
        <directionalLight position={[3, 5, 8]} intensity={2.2} />
        <pointLight position={[-4, -2, 4]} intensity={40} color={N.naranja} />
        <FuenteCtx.Provider value={fuente}><NumeroMesh txt={txt} d={d} size={size} /></FuenteCtx.Provider>
      </ThreeCanvas>
    </div>
  );
};

/* ---------- gente voxel ---------- */
const ROPA = ['#3d6fd8', '#8a5cc7', '#2e9e6a', '#c9a14a', '#d14b6b', '#4aa6c9', '#7c7f88', '#c76d3d'];
const PIEL = ['#f1c9a5', '#c98d63', '#8d5a3b', '#e8b991', '#a8714b'];
const PELO = ['#1d1b18', '#3b2a20', '#7a4a22', '#c9a14a', '#2a2a2a'];
const Voxel: React.FC<{pos: [number, number, number]; i: number; prota?: boolean; salto?: number; f: number}> = ({pos, i, prota, salto = 0, f}) => {
  const ropa = prota ? N.naranja : ROPA[i % ROPA.length]; const piel = PIEL[(i * 3) % PIEL.length]; const pelo = PELO[(i * 7) % PELO.length];
  const bob = Math.abs(Math.sin((f + i * 7) / 9)) * 0.06;
  const s = prota ? 1.25 : 1;
  return (
    <group position={[pos[0], pos[1] + bob + salto, pos[2]]} scale={[s, s, s]}>
      <mesh position={[-0.17, 0.35, 0]}><boxGeometry args={[0.28, 0.7, 0.3]} /><meshStandardMaterial color="#2b2f3a" /></mesh>
      <mesh position={[0.17, 0.35, 0]}><boxGeometry args={[0.28, 0.7, 0.3]} /><meshStandardMaterial color="#2b2f3a" /></mesh>
      <mesh position={[0, 1.05, 0]}><boxGeometry args={[0.72, 0.72, 0.4]} /><meshStandardMaterial color={ropa} /></mesh>
      <mesh position={[-0.47, 1.0, 0]}><boxGeometry args={[0.2, 0.62, 0.26]} /><meshStandardMaterial color={ropa} /></mesh>
      <mesh position={[0.47, 1.0, 0]}><boxGeometry args={[0.2, 0.62, 0.26]} /><meshStandardMaterial color={ropa} /></mesh>
      <mesh position={[0, 1.72, 0]}><boxGeometry args={[0.62, 0.62, 0.56]} /><meshStandardMaterial color={piel} /></mesh>
      <mesh position={[0, 2.06, -0.03]}><boxGeometry args={[0.66, 0.16, 0.62]} /><meshStandardMaterial color={pelo} /></mesh>
      <mesh position={[-0.14, 1.76, 0.285]}><boxGeometry args={[0.08, 0.1, 0.02]} /><meshStandardMaterial color="#111" /></mesh>
      <mesh position={[0.14, 1.76, 0.285]}><boxGeometry args={[0.08, 0.1, 0.02]} /><meshStandardMaterial color="#111" /></mesh>
    </group>
  );
};
const texCuadros = (() => { let t: THREE.CanvasTexture | null = null; return () => { if (t) return t; const c = document.createElement('canvas'); c.width = 512; c.height = 64; const g = c.getContext('2d')!; for (let i = 0; i < 16; i++) for (let j = 0; j < 2; j++) { g.fillStyle = (i + j) % 2 ? '#111' : '#f2f2f2'; g.fillRect(i * 32, j * 32, 32, 32); } t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.magFilter = THREE.NearestFilter; return t; }; })();
export const Gente: React.FC<{filas?: number; cols?: number; d?: number; salta?: number; top?: number; alto?: number; zoom?: number}> = ({filas = 1, cols = 7, d = 0, salta = -1, top = 820, alto = 560, zoom = 1}) => {
  const f = useCurrentFrame();
  const z = 11 - (zoom - 1) * 4 - interpolate(f, [0, 120], [0, 0.8], cl);
  return (
    <div style={{position: 'absolute', left: 0, top, width: 1080, height: alto}}>
      <ThreeCanvas width={1080} height={alto} style={{position: 'absolute', inset: 0}} camera={{fov: 30, position: [0, 2.4, z]}} gl={{alpha: true, antialias: true}}>
        <ambientLight intensity={1.1} />
        <directionalLight position={[2, 6, 6]} intensity={1.8} />
        <group position={[0, -1.4, 0]} rotation={[0.08, 0, 0]}>
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0.2]}><planeGeometry args={[16, 1]} /><meshBasicMaterial map={texCuadros()} /></mesh>
          {new Array(filas).fill(0).flatMap((_, r) => new Array(cols).fill(0).map((__, c) => {
            const i = r * cols + c; const x = (c - (cols - 1) / 2) * 1.15; const zz = -r * 1.1;
            const k = sp(f, d + i * 1.2, 12, 0.5);
            const prota = r === 0 && c === Math.floor(cols / 2);
            const salto = prota && salta >= 0 ? Math.max(0, Math.sin(Math.min(Math.PI, Math.max(0, (f - salta) / 7)))) * 0.7 : 0;
            return <Voxel key={i} i={i} f={f} prota={prota} salto={salto + (1 - k) * 3} pos={[x, 0, zz]} />;
          }))}
        </group>
      </ThreeCanvas>
    </div>
  );
};
export {useFuente};
