import React from 'react';
import {AbsoluteFill, Sequence, Audio, staticFile, useCurrentFrame, interpolate, Easing} from 'remotion';
import * as THREE from 'three';
import {Papel, Camara, Encabezado, Titulo, Sticker, Progreso, SFX, F, P, fmt, s2f, FPS} from './lib';
import {Cam, Mundo, Piso, Texto3D, Billete3D, Moneda, FuenteCtx, useFuente, texBillete, texCache, rnd, sp, cl} from './reel3d';
import voz from './voz-cafe.json';

/* Reel 3D: el café de todos los días cuesta $1.825.000 por año (Plata clara). Guion: videos/plata-clara/2026-12-06-cafe-anual */
type VZ = Record<string, {dur: number; texto: string}>;
const VOZ = voz as VZ;
const ORDEN = ['gancho', 'anio', 'cuenta', 'total', 'diez', 'giro', 'cta'] as const;
const E: Record<string, {de: number; a: number}> = {};
let _t = 0;
for (const id of ORDEN) { const d = VOZ[id].dur + (id === 'cta' ? 1.5 : 0.2); E[id] = {de: _t, a: _t + d}; _t += d; }
export const DUR_CAFE = _t;
const len = (id: string) => s2f(E[id].a - E[id].de);
/* momento estimado (s, relativo a la escena) en que la voz dice una palabra */
const w = (id: string, palabra: string) => { const t = VOZ[id].texto; const i = t.indexOf(palabra); return 0.08 + (i < 0 ? 0 : (i / t.length) * VOZ[id].dur); };
const g = (id: string, p: string) => s2f(w(id, p));

const BLANCO = '#fbf7f0', CAFE = '#4a2a17', CREMA = '#b9824f', DORADO = '#d9963a';
/* Piso chico: solo recibe sombras cerca de los objetos (los billetes que vuelan de fondo no manchan el cuadro) */
const PisoChico: React.FC<{w?: number; h?: number; z?: number}> = ({w = 7, h = 5, z = 0}) => (
  <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -3, z]} receiveShadow><planeGeometry args={[w, h]} /><shadowMaterial opacity={0.22} /></mesh>
);
/* Cifra 3D extruida, cerca de la cámara para que ningún objeto la tape */
const Cifra: React.FC<{txt: string; d: number; y?: number; size?: number; color?: string}> = ({txt, d, y = 1.05,size = 0.5, color}) => (
  <Texto3D txt={txt} d={d} y={y * 0.6} size={size * 0.6} dist={6} color={color} sombra={false} />
);

/* ---------- objetos 3D del tema ---------- */
/* Taza con plato, asa, café con crema y vapor */
const Taza: React.FC<{pos?: [number, number, number]; s?: number; rot?: [number, number, number]; vapor?: boolean}> = ({pos = [0, 0, 0], s = 1, rot = [0, 0, 0], vapor = true}) => {
  const f = useCurrentFrame();
  return (
    <group position={pos} scale={s} rotation={rot}>
      <mesh position={[0, 0.04, 0]} castShadow receiveShadow><cylinderGeometry args={[1.15, 0.75, 0.09, 48]} /><meshStandardMaterial color={BLANCO} roughness={0.35} /></mesh>
      <mesh position={[0, 0.62, 0]} castShadow receiveShadow><cylinderGeometry args={[0.72, 0.5, 1.05, 48, 1, true]} /><meshStandardMaterial color={BLANCO} roughness={0.3} side={THREE.DoubleSide} /></mesh>
      <mesh position={[0, 0.11, 0]} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[0.5, 40]} /><meshStandardMaterial color={BLANCO} /></mesh>
      <mesh position={[0, 0.98, 0]} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[0.68, 48]} /><meshStandardMaterial color={CAFE} roughness={0.2} /></mesh>
      <mesh position={[0, 0.985, 0]} rotation={[-Math.PI / 2, 0, 0]}><ringGeometry args={[0.16, 0.42, 40]} /><meshStandardMaterial color={CREMA} roughness={0.5} /></mesh>
      <mesh position={[0.7, 0.62, 0]} rotation={[0, 0, -Math.PI / 2]} castShadow><torusGeometry args={[0.26, 0.07, 14, 28, Math.PI]} /><meshStandardMaterial color={BLANCO} roughness={0.3} /></mesh>
      <mesh position={[0, 0.9, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.66, 0.03, 10, 48]} /><meshStandardMaterial color={P.rojo} roughness={0.4} /></mesh>
      {vapor && new Array(7).fill(0).map((_, i) => {
        const ciclo = ((f + i * 11) % 70) / 70;
        return (
          <mesh key={i} position={[Math.sin(i * 2.1 + f / 14) * 0.2, 1.1 + ciclo * 1.6, Math.cos(i * 1.3) * 0.15]} scale={0.07 + ciclo * 0.13}>
            <sphereGeometry args={[1, 16, 12]} /><meshStandardMaterial color="#ffffff" transparent opacity={0.28 * Math.sin(ciclo * Math.PI)} depthWrite={false} />
          </mesh>
        );
      })}
    </group>
  );
};
/* Medialuna: toro abierto, dorado */
const Medialuna: React.FC<{pos: [number, number, number]; s?: number; rot?: [number, number, number]}> = ({pos, s = 1, rot = [0, 0, 0]}) => (
  <group position={pos} scale={s} rotation={rot}>
    <mesh rotation={[-Math.PI / 2, 0, Math.PI * 0.4]} scale={[1, 1, 0.7]} castShadow receiveShadow>
      <torusGeometry args={[0.5, 0.22, 18, 40, Math.PI * 1.15]} /><meshStandardMaterial color={DORADO} roughness={0.55} emissive="#7a3d0a" emissiveIntensity={0.08} />
    </mesh>
  </group>
);
/* Taza chica (un solo mesh: lados blancos, tapa de café) para las grillas */
const Tacita: React.FC<{pos: [number, number, number]; s?: number; rot?: [number, number, number]; color?: string}> = ({pos, s = 1, rot = [0, 0, 0], color = BLANCO}) => (
  <mesh position={pos} scale={s} rotation={rot} castShadow>
    <cylinderGeometry args={[0.3, 0.22, 0.4, 20]} />
    <meshStandardMaterial attach="material-0" color={color} roughness={0.35} />
    <meshStandardMaterial attach="material-1" color={CAFE} roughness={0.2} />
    <meshStandardMaterial attach="material-2" color={color} />
  </mesh>
);
/* Fajo de billetes con faja de papel */
const Fajo: React.FC<{pos: [number, number, number]; rot?: [number, number, number]; s?: number; txt?: string}> = ({pos, rot = [0, 0, 0], s = 1, txt = '$100.000'}) => {
  const tex = texBillete(txt, '#9fd6ad', '#1e5a31');
  return (
    <group position={pos} rotation={rot} scale={s}>
      <mesh castShadow receiveShadow>
        <boxGeometry args={[2.4, 0.26, 1.12]} />
        <meshStandardMaterial attach="material-0" color="#86c596" />
        <meshStandardMaterial attach="material-1" color="#86c596" />
        <meshStandardMaterial attach="material-2" map={tex} roughness={0.75} />
        <meshStandardMaterial attach="material-3" color="#78b688" />
        <meshStandardMaterial attach="material-4" color="#7dbd8e" />
        <meshStandardMaterial attach="material-5" color="#7dbd8e" />
      </mesh>
      <mesh><boxGeometry args={[0.34, 0.28, 1.14]} /><meshStandardMaterial color="#f4efe6" roughness={0.8} /></mesh>
    </group>
  );
};
/* Ticket de cafetería */
const texTicket = () => {
  if (texCache.ticket) return texCache.ticket;
  const c = document.createElement('canvas'); c.width = 600; c.height = 900; const x = c.getContext('2d')!;
  x.fillStyle = '#fffdf8'; x.fillRect(0, 0, 600, 900);
  x.fillStyle = '#7a7268'; x.font = '30px monospace'; x.textAlign = 'center'; x.fillText('TICKET · CAFETERÍA', 300, 80);
  x.fillText('- - - - - - - - - - - - -', 300, 130);
  x.textAlign = 'left'; x.fillStyle = '#1d1b18'; x.font = 'bold 42px monospace';
  x.fillText('Café + medialuna', 40, 220); x.textAlign = 'right'; x.fillText('$5.000', 560, 290);
  x.textAlign = 'left'; x.font = '40px monospace'; x.fillStyle = '#7a7268'; x.fillText('x 365 días', 40, 390);
  x.strokeStyle = '#1d1b18'; x.setLineDash([12, 10]); x.lineWidth = 3; x.beginPath(); x.moveTo(40, 450); x.lineTo(560, 450); x.stroke();
  x.setLineDash([]); x.fillStyle = '#e5372b'; x.font = 'bold 50px monospace'; x.fillText('TOTAL', 40, 540); x.textAlign = 'right'; x.fillText('$1.825.000', 560, 620);
  x.textAlign = 'center'; x.fillStyle = '#7a7268'; x.font = '28px monospace'; x.fillText('¡gracias por su visita!', 300, 740);
  for (let i = 0; i < 26; i++) { x.fillStyle = '#1d1b18'; x.fillRect(110 + i * 15, 790, 4 + (i % 3) * 3, 70); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; texCache.ticket = t; return t;
};
const Ticket: React.FC<{d: number; pos: [number, number, number]}> = ({d, pos}) => {
  const f = useCurrentFrame();
  const k = sp(f, d, 14, 0.9);
  if (k <= 0.001) return null;
  return (
    <group position={[pos[0] + (1 - k) * 5, pos[1] + (1 - k) * 3, pos[2]]} rotation={[-0.15, -0.35 + (1 - k) * 1.6 + Math.sin(f / 30) * 0.05, 0.08 + (1 - k) * 0.6]}>
      <mesh castShadow><boxGeometry args={[2.2, 3.3, 0.02]} />
        <meshStandardMaterial attach="material-4" map={texTicket()} roughness={0.85} />
        {[0, 1, 2, 3, 5].map((m) => <meshStandardMaterial key={m} attach={`material-${m}`} color="#f2ede4" />)}
      </mesh>
    </group>
  );
};

/* ---------- escenas 3D ---------- */
/* 1. Taza en primer plano; llueven billetes que se apilan alrededor */
const EscGancho: React.FC<{dur: number; num: number}> = ({dur, num}) => {
  const f = useCurrentFrame();
  return (
    <Mundo>
      <Cam from={[0.8, 1.4, 10.5]} to={[-1.2, 2.2, 11.5]} look={[0, -1.2, 0]} dur={dur} />
      <PisoChico w={6} h={5} />
      <Cifra txt="$1.825.000" d={num} />
      <Taza pos={[0, -3, 1.2]} s={1.15} rot={[0, -0.5 + f / 160, 0]} />
      {/* detrás de la taza se apila la plata que se va en café */}
      {new Array(11).fill(0).map((_, i) => {
        const d = i * 3.2; const k = interpolate(f, [d, d + 10], [0, 1], {...cl, easing: Easing.out(Easing.cubic)});
        if (k <= 0) return null;
        return <Fajo key={i} s={0.8} pos={[(rnd(i) - 0.5) * 0.2, -2.9 + i * 0.21 + (1 - k) * 5, -1.4 + (rnd(i, 2) - 0.5) * 0.2]} rot={[0, 0.3 + (rnd(i, 3) - 0.5) * 0.4 + (1 - k) * 1.4, 0]} />;
      })}
      {new Array(8).fill(0).map((_, i) => {
        const v = 0.09 + rnd(i, 5) * 0.05; const y = 6 - ((f * v + rnd(i, 6) * 10) % 10);
        return <Billete3D key={i} s={0.5} pos={[(rnd(i, 7) - 0.5) * 4.4, y, -2.5 - rnd(i, 8) * 3]} rot={[f * 0.03 + i, f * 0.02 * (i % 2 ? 1 : -1), f * 0.025 + i * 2]} />;
      })}
    </Mundo>
  );
};
/* 2. Fila de tazas que aparecen una por día y se pierden en el fondo */
const EscAnio: React.FC<{dur: number; d365: number}> = ({dur, d365}) => {
  const f = useCurrentFrame();
  return (
    <Mundo>
      <Cam from={[3.2, 1.6, 7]} to={[1.2, 2.6, 4.2]} look={[-0.4, -1.4, -6]} dur={dur} />
      <Piso y={-3} />
      <Cifra txt="365 DÍAS" d={d365} size={0.55} />
      {new Array(30).fill(0).map((_, i) => {
        const k = sp(f, i * 3.2, 11, 0.5);
        if (k <= 0.001) return null;
        return <Tacita key={i} s={1.7 * k} pos={[Math.sin(i * 0.5) * 0.7, -3 + 0.34 * 1.7 * k + (1 - k) * 1.5, 2 - i * 1.25]} rot={[0, i * 0.4, 0]} />;
      })}
    </Mundo>
  );
};
/* 3. Primer plano de taza + medialuna ($5.000), después se abre la grilla de 365 tazas */
const EscCuenta: React.FC<{dur: number; d5: number; d365: number}> = ({dur, d5, d365}) => {
  const f = useCurrentFrame();
  const abre = interpolate(f, [d365 - 6, d365 + 26], [0, 1], {...cl, easing: Easing.inOut(Easing.cubic)});
  const cols = 19;
  return (
    <Mundo foco={[0, -3, 0]}>
      <Cam from={[0, 1.0 + abre * 9, 9.5 + abre * 4]} to={[0.8, 1.6 + 10, 10 + 4]} look={[0, -1.9 - abre * 1.7, -abre * 3.5]} dur={dur} />
      <Piso y={-3} />
      {f < d365 ? <Cifra txt="$5.000" d={d5} size={0.7} /> : <Cifra txt="× 365" d={d365} size={0.75} />}
      {abre < 0.99 && <group scale={1 - abre} position={[0, 0, abre * 2]}>
        <Taza pos={[-0.55, -3, 0.6]} s={1.0} rot={[0, 0.6 + f / 200, 0]} />
        <Medialuna pos={[1.0, -2.85, 1.3]} s={0.85} rot={[0, -0.3, 0]} />
      </group>}
      {f > d365 - 8 && new Array(365).fill(0).map((_, i) => {
        const cx = (i % cols) - (cols - 1) / 2, cz = Math.floor(i / cols);
        const k = sp(f, d365 + (Math.abs(cx) + cz) * 0.8, 12, 0.5);
        if (k <= 0.001) return null;
        return <Tacita key={i} s={0.85} pos={[cx * 0.62, -3 + 0.17 + (1 - k) * 4, -1.2 - cz * 0.62]} rot={[0, rnd(i) * 3, 0]} />;
      })}
    </Mundo>
  );
};
/* 4. Torre de 18 fajos de $100.000 + 1 de $25.000 que se apila al lado de la taza */
const EscTotal: React.FC<{dur: number; num: number}> = ({dur, num}) => {
  const f = useCurrentFrame();
  const n = 19;
  return (
    <Mundo>
      <Cam from={[3.2, 0.4, 12.5]} to={[2.2, 2.8, 13.5]} look={[0.1, -0.7, 0]} dur={dur} />
      <Piso y={-3} />
      <Cifra txt="$1.825.000" d={num} />
      <Taza pos={[-1.05, -3, 1.7]} s={0.72} rot={[0, 0.5 + f / 150, 0]} />
      {new Array(n).fill(0).map((_, i) => {
        const d = i * 2.6; const k = interpolate(f, [d, d + 10], [0, 1], {...cl, easing: Easing.out(Easing.cubic)});
        if (k <= 0) return null;
        const chico = i === n - 1;
        return <Fajo key={i} txt={chico ? '$25.000' : '$100.000'} s={chico ? 0.75 : 0.9} pos={[0.7 +(rnd(i) - 0.5) * 0.15, -2.88 + i * 0.25 + (1 - k) * 4, (rnd(i, 2) - 0.5) * 0.15]} rot={[0, (rnd(i, 3) - 0.5) * 0.35 + (1 - k) * 1.5, 0]} />;
      })}
    </Mundo>
  );
};
/* 5. Diez torres (una por año) que crecen en fila mientras la cámara vuela */
const EscDiez: React.FC<{dur: number; num: number}> = ({dur, num}) => {
  const f = useCurrentFrame();
  return (
    <Mundo>
      <Cam from={[-3, 4.5, 11]} to={[4.5, 6.5, 12]} look={[0, -0.6, -2]} dur={dur} />
      <Piso y={-3} />
      <Cifra txt="$18.250.000" d={num} size={0.42} />
      {new Array(10).fill(0).map((_, t) => {
        const x = (t - 4.5) * 1.35; const z = -Math.abs(t - 4.5) * 0.55 - 1;
        return new Array(10).fill(0).map((_, i) => {
          const d = t * 3 + i * 1.3 - 10; /* arranca con torres a medio armar: no hay cuadro vacío */ const k = interpolate(f, [d, d + 9], [0, 1], {...cl, easing: Easing.out(Easing.cubic)});
          if (k <= 0) return null;
          return <Fajo key={t + '-' + i} s={0.5} pos={[x, -2.93 + i * 0.13 + (1 - k) * 3, z]} rot={[0, (rnd(t * 10 + i) - 0.5) * 0.4, 0]} />;
        });
      })}
    </Mundo>
  );
};
/* 6. El giro: la taza tranquila y el ticket que entra con la cuenta */
const EscGiro: React.FC<{dur: number; dt: number}> = ({dur, dt}) => {
  const f = useCurrentFrame();
  return (
    <Mundo>
      <Cam from={[-1.6, 1.6, 11]} to={[1.0, 1.2, 10.4]} look={[0.1, -1.3, 0]} dur={dur} />
      <Piso y={-3} />
      <Taza pos={[-0.8, -3, 0.9]} s={0.95} rot={[0, f / 120, 0]} />
      <Medialuna pos={[0.5, -2.86, 2.0]} s={0.75} rot={[0, 0.6, 0]} />
      <Ticket d={dt} pos={[0.75, -1.0, -0.9]} />
      {[0, 1, 2, 3, 4].map((i) => <Moneda key={i} r={0.3} pos={[1.2 + i * 0.04, -2.93 + i * 0.13, 1.1]} rot={[0, 0, 0]} />)}
    </Mundo>
  );
};
/* 7. CTA: tres tazas caen en fila (tres por día) y llueven billetes de fondo */
const EscCta: React.FC<{dur: number; d3: number}> = ({dur, d3}) => {
  const f = useCurrentFrame();
  return (
    <Mundo>
      <Cam from={[0, 1.4, 11]} to={[0, 0.9, 10]} look={[0, -2.3, 0]} dur={dur} />
      <PisoChico w={5} h={2.4} />
      {[-1.25, 0, 1.25].map((x, i) => {
        const k = sp(f, d3 + i * 6, 10, 0.6);
        return <Taza key={i} pos={[x, -3 + (1 - k) * 8, 0.2 - Math.abs(i - 1) * 0.4]} s={0.6} rot={[0, -0.4 + i * 0.3 + f / 200, (1 - k) * 0.8]} vapor={k > 0.95} />;
      })}
      {new Array(14).fill(0).map((_, i) => {
        const v = 0.08 + rnd(i, 5) * 0.06; const y = 7 - ((f * v + rnd(i, 6) * 14) % 14);
        return <Billete3D key={i} s={0.7} pos={[(rnd(i, 7) - 0.5) * 9, y, -4 - rnd(i, 8) * 5]} rot={[f * 0.03 + i, f * 0.02 * (i % 2 ? 1 : -1), f * 0.025 + i * 2]} />;
      })}
    </Mundo>
  );
};

/* ---------- 2D encima ---------- */
/* Velo de papel arriba: el texto del encabezado nunca queda sobre objetos 3D */
const Velo: React.FC = () => <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 440, background: `linear-gradient(${P.papel} 0%, ${P.papel} 70%,rgba(239,232,220,0) 100%)`}} />;
const Contador: React.FC<{label: string; de: number; a: number; d0: number; d1: number; dinero?: boolean; color?: string; x?: number; top?: number; rot?: number; entra?: number}> = ({label, de, a, d0, d1, dinero = true, color = P.rojo, x = 70, top = 1300, rot = -3, entra}) => {
  const f = useCurrentFrame();
  const k = sp(f, entra ?? d0 - 6, 14, 0.7);
  const v = interpolate(f, [d0, d1], [de, a], {...cl, easing: Easing.out(Easing.cubic)});
  return (
    <div style={{position: 'absolute', left: x, top, background: '#fffdf8', borderRadius: 26, padding: '20px 30px', boxShadow: '0 30px 60px rgba(60,40,20,.25)', transform: `rotate(${rot}deg) translateY(${(1 - k) * 260}px)`, opacity: Math.min(1, k * 2)}}>
      <div style={{fontFamily: F.mono, fontSize: 28, color: P.mut}}>{label}</div>
      <div style={{fontFamily: F.titulo, fontSize: 104, color, lineHeight: 1}}>{dinero ? fmt(v) : Math.round(v)}</div>
    </div>
  );
};
/* Hoja de compartir: "Enviar a" con contactos y botón que se toca */
const Compartir: React.FC<{d: number}> = ({d}) => {
  const f = useCurrentFrame();
  const k = sp(f, d, 14, 0.7);
  const toque = f > d + 30;
  const ini = ['MA', 'JP', 'LU', 'SO'];
  return (
    <div style={{position: 'absolute', left: 90, top: 1210, width: 900, background: '#fff', borderRadius: 34, padding: 30, boxShadow: '0 30px 60px rgba(60,40,20,.25)', fontFamily: F.texto, transform: `translateY(${(1 - k) * 420}px)`, opacity: Math.min(1, k * 2)}}>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 32, color: P.mut, marginBottom: 20}}><span>Enviar a…</span><span style={{fontSize: 30, color: toque ? P.verde : P.mut, fontWeight: 700}}>{toque ? '✓ Guardado' : '☐ Guardar'}</span></div>
      <div style={{display: 'flex', gap: 26, alignItems: 'center'}}>
        {ini.map((t, i) => {
          const sel = toque && i === 1;
          return <div key={t} style={{width: 112, height: 112, borderRadius: 56, background: ['#f6c26b', '#8fc3f0', '#f2a49c', '#b9e0c1'][i], display: 'grid', placeItems: 'center', fontSize: 40, fontWeight: 800, color: P.tinta, outline: sel ? `6px solid ${P.azul}` : 'none', outlineOffset: 4}}>{t}</div>;
        })}
        <div style={{flex: 1, background: P.azul, color: '#fff', borderRadius: 24, padding: '28px 0', textAlign: 'center', fontSize: 40, fontWeight: 800, transform: `scale(${toque ? 1 + 0.08 * Math.max(0, 1 - (f - d - 30) / 10) : 1})`}}>{toque ? 'Enviado' : 'Enviar'}</div>
      </div>
    </div>
  );
};
const Num: React.FC<{n: number}> = ({n}) => (
  <div style={{position: 'absolute', right: 70, bottom: 150, fontFamily: F.mono, fontSize: 26, color: P.mut}}>{String(n).padStart(2, '0')} / 07 · plata clara</div>
);
const Esc: React.FC<{id: string; children: React.ReactNode; whip?: boolean}> = ({id, children, whip = true}) => (
  <Sequence from={s2f(E[id].de)} durationInFrames={len(id)}>
    <Camara dur={len(id)} whip={whip} hasta={1.04}>{children}<Num n={ORDEN.indexOf(id as typeof ORDEN[number]) + 1} /></Camara>
  </Sequence>
);
const TOP = 170;

export const Cafe3D: React.FC = () => {
  const fuente = useFuente();
  const at = (id: string, t: number) => E[id].de + t;
  const m = {
    num: g('gancho', 'millón'), pesos: g('gancho', 'pesos'),
    d365a: g('anio', 'un año'), todos: g('anio', 'todos'),
    d5: g('cuenta', 'cinco'), d365: g('cuenta', 'trescientos'),
    tot: g('total', 'Un millón'), sin: g('total', 'Sin'),
    diez: g('diez', 'diez años'), dieci: g('diez', 'dieciocho'), precio: g('diez', 'precio'),
    dejes: g('giro', 'dejes'), sepas: g('giro', 'sepas'),
    guarda: g('cta', 'Guardalo'), manda: g('cta', 'mandáselo'), tres: g('cta', 'tres'),
  };
  return (
    <FuenteCtx.Provider value={fuente}>
      <AbsoluteFill>
        <Papel />
        {/* musica.wav dura 24 s: va en loop y se apaga en el último segundo */}
        <Audio src={staticFile('sfx/musica.wav')} loop volume={(fr) => interpolate(fr, [s2f(DUR_CAFE) - 30, s2f(DUR_CAFE)], [0.2, 0], cl)} />
        <Esc id="gancho" whip={false}>
          <EscGancho dur={len('gancho')} num={2} /><Velo />
          <Encabezado kicker="// plata · el café de todos los días" frase={VOZ.gancho.texto} clave={['café', 'millón']} dur={len('gancho')} top={TOP} />
          <Sticker texto="¿¡un café!?" x={600} y={860} rot={7} d={m.pesos} fondo={P.tinta} />
        </Esc>
        <Esc id="anio">
          <EscAnio dur={len('anio')} d365={m.d365a} /><Velo />
          <Encabezado kicker="// la trampa · todos los días" frase={VOZ.anio.texto} clave={['año', 'todos']} dur={len('anio')} top={TOP} />
          <Sticker texto="no hoy" x={110} y={1020} rot={-8} d={3} fondo={P.tinta} size={70} />
          <Contador label="día" de={1} a={365} d0={m.d365a} d1={len('anio') - 4} dinero={false} color={P.tinta} top={1240} entra={8} />
          <Sticker texto="todos los días" x={470} y={1290} rot={-6} d={m.todos} fondo={P.azul} size={62} />
        </Esc>
        <Esc id="cuenta">
          <EscCuenta dur={len('cuenta')} d5={m.d5} d365={m.d365} /><Velo />
          <Encabezado kicker="// la cuenta" frase={VOZ.cuenta.texto} clave={['cinco', 'trescientos']} dur={len('cuenta')} top={TOP} />
          <Sticker texto="café + medialuna" x={300} y={1400} rot={4} d={8} fondo={P.azul} size={58} />
          <Sticker texto="365 tazas" x={110} y={1180} rot={-7} d={m.d365 + 18} size={64} />
        </Esc>
        <Esc id="total">
          <EscTotal dur={len('total')} num={m.tot} /><Velo />
          <Encabezado kicker="// en un año" frase={VOZ.total.texto} clave={['millón', 'Sin']} dur={len('total')} top={TOP} />
          <Contador label="te gastaste" de={0} a={1825000} d0={m.tot} d1={m.tot + 40} top={1280} />
          <Sticker texto="sin darte cuenta" x={480} y={1200} rot={6} d={m.sin} fondo={P.tinta} size={58} />
        </Esc>
        <Esc id="diez">
          <EscDiez dur={len('diez')} num={m.dieci} /><Velo />
          <Encabezado kicker="// en diez años" frase={VOZ.diez.texto} clave={['diez', 'dieciocho']} dur={len('diez')} top={TOP} />
          <Sticker texto="10 años" x={90} y={1290} rot={-6} d={m.diez} fondo={P.azul} size={64} />
          <Sticker texto="a precio de hoy" x={470} y={1330} rot={5} d={m.precio} fondo={P.tinta} size={56} />
        </Esc>
        <Esc id="giro">
          <EscGiro dur={len('giro')} dt={8} /><Velo />
          <Encabezado kicker="// ojo, no es un sermón" frase={VOZ.giro.texto} clave={['dejes', 'cuánto']} dur={len('giro')} top={TOP} />
          <Sticker texto="no lo dejes" x={90} y={1250} rot={-6} d={m.dejes} fondo={P.azul} size={62} />
          <Sticker texto="sabé cuánto cuesta" x={330} y={1380} rot={4} d={m.sepas + 10} size={58} />
        </Esc>
        <Esc id="cta">
          <EscCta dur={len('cta')} d3={4} /><Velo />
          <Encabezado kicker="// guardalo" frase={VOZ.cta.texto} clave={['Guardalo', 'tres']} dur={s2f(VOZ.cta.dur + 0.2)} top={TOP} />
          <Titulo texto="Mandáselo" d={m.manda} size={170} top={500} />
          <Sticker texto="3 por día = $5.475.000 al año" x={100} y={775} rot={-4} d={m.tres + 6} fondo={P.rojo} size={48} />
          <Compartir d={m.guarda + 4} />
        </Esc>
        {/* sonido: whoosh en cada corte, pop en stickers, stamp en cifras 3D y títulos */}
        {ORDEN.slice(1).map((id) => <SFX key={'w' + id} tipo="whoosh" en={E[id].de - 0.12} vol={0.5} />)}
        {[at('gancho', m.pesos / FPS), at('anio', 3 / FPS), at('anio', m.todos / FPS), at('cuenta', 8 / FPS), at('cuenta', (m.d365 + 18) / FPS), at('total', m.sin / FPS), at('diez', m.diez / FPS), at('diez', m.precio / FPS), at('giro', m.dejes / FPS), at('giro', (m.sepas + 10) / FPS), at('cta', (m.tres + 6) / FPS), at('cta', (m.guarda + 34) / FPS)].map((t, i) => <SFX key={'p' + i} tipo="pop" en={t} />)}
        {[at('gancho', 6 / FPS), at('anio', m.d365a / FPS), at('cuenta', m.d5 / FPS), at('cuenta', m.d365 / FPS), at('total', m.tot / FPS), at('diez', m.dieci / FPS), at('cta', m.manda / FPS)].map((t, i) => <SFX key={'s' + i} tipo="stamp" en={t} vol={0.65} />)}
        {[0, 1, 2].map((i) => <SFX key={'t' + i} tipo="tick" en={at('cta', (4 + i * 6 + 8) / FPS)} vol={0.5} />)}
        {ORDEN.map((id) => <Sequence key={'v' + id} from={s2f(E[id].de + 0.08)} layout="none"><Audio src={staticFile('voz/cafe/' + id + '.mp3')} volume={1} /></Sequence>)}
        <Progreso total={s2f(DUR_CAFE)} />
        <div style={{position: 'absolute', bottom: 60, left: 80, right: 80, fontFamily: F.mono, fontSize: 22, color: P.mut}}>supuesto: café con medialuna $5.000 (prom. café CABA jul-26: $3.800, iProfesional) · 5.000 × 365 · 10 años a precio de hoy</div>
      </AbsoluteFill>
    </FuenteCtx.Provider>
  );
};
