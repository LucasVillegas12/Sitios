import React from 'react';
import {AbsoluteFill, Sequence, Audio, staticFile, useCurrentFrame, interpolate, Easing} from 'remotion';
import {F, P, s2f, SFX} from './lib';
import {Cam, Mundo, Piso, FuenteCtx, useFuente, sp, cl} from './reel3d';
import {Cafe3D, DUR_CAFE} from './cafe3d';

/* Escena con personas estilizadas (tipo "arcilla"): el cliente pide un café en la barra.
   Personas hechas con primitivas 3D para que combinen con el resto del reel (sin valle inquietante). */
export const DUR_BARRA = 2.6;

const Persona: React.FC<{pos: [number, number, number]; rotY?: number; ropa: string; piel?: string; brazo?: number; cabeza?: number; pelo?: string}> = ({pos, rotY = 0, ropa, piel = '#e8b991', brazo = 0, cabeza = 0, pelo = '#3b2a20'}) => (
  <group position={pos} rotation={[0, rotY, 0]}>
    {/* cuerpo */}
    <mesh position={[0, 1.15, 0]} castShadow><capsuleGeometry args={[0.55, 1.1, 8, 20]} /><meshStandardMaterial color={ropa} roughness={0.8} /></mesh>
    {/* cabeza */}
    <group position={[0, 2.55, 0]} rotation={[cabeza * 0.25, cabeza * 0.2, 0]}>
      <mesh castShadow><sphereGeometry args={[0.42, 32, 32]} /><meshStandardMaterial color={piel} roughness={0.7} /></mesh>
      <mesh position={[0, 0.16, -0.04]} castShadow><sphereGeometry args={[0.44, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2.1]} /><meshStandardMaterial color={pelo} roughness={0.9} /></mesh>
      <mesh position={[0.15, 0.02, 0.38]}><sphereGeometry args={[0.045, 12, 12]} /><meshStandardMaterial color="#1d1b18" /></mesh>
      <mesh position={[-0.15, 0.02, 0.38]}><sphereGeometry args={[0.045, 12, 12]} /><meshStandardMaterial color="#1d1b18" /></mesh>
    </group>
    {/* brazos: el derecho se levanta para pedir */}
    <group position={[0.62, 1.75, 0]} rotation={[-brazo * 2.2, 0, -0.12 - brazo * 0.3]}>
      <mesh position={[0, -0.5, 0]} castShadow><capsuleGeometry args={[0.15, 0.8, 6, 12]} /><meshStandardMaterial color={ropa} roughness={0.8} /></mesh>
      <mesh position={[0, -1.02, 0]} castShadow><sphereGeometry args={[0.16, 16, 16]} /><meshStandardMaterial color={piel} /></mesh>
    </group>
    <group position={[-0.62, 1.75, 0]} rotation={[0, 0, 0.12]}>
      <mesh position={[0, -0.5, 0]} castShadow><capsuleGeometry args={[0.15, 0.8, 6, 12]} /><meshStandardMaterial color={ropa} roughness={0.8} /></mesh>
      <mesh position={[0, -1.02, 0]} castShadow><sphereGeometry args={[0.16, 16, 16]} /><meshStandardMaterial color={piel} /></mesh>
    </group>
  </group>
);

const Taza: React.FC<{pos: [number, number, number]}> = ({pos}) => (
  <group position={pos}>
    <mesh position={[0, -0.1, 0]} receiveShadow castShadow><cylinderGeometry args={[0.5, 0.5, 0.05, 32]} /><meshStandardMaterial color="#fffdf8" /></mesh>
    <mesh position={[0, 0.2, 0]} castShadow><cylinderGeometry args={[0.3, 0.24, 0.55, 32]} /><meshStandardMaterial color="#fffdf8" roughness={0.3} /></mesh>
    <mesh position={[0, 0.47, 0]}><cylinderGeometry args={[0.27, 0.27, 0.02, 32]} /><meshStandardMaterial color="#6b3e1f" /></mesh>
    <mesh position={[0.34, 0.22, 0]} rotation={[0, 0, Math.PI / 2]} castShadow><torusGeometry args={[0.13, 0.04, 10, 20]} /><meshStandardMaterial color="#fffdf8" /></mesh>
  </group>
);

const Barra: React.FC<{dur: number}> = ({dur}) => {
  const f = useCurrentFrame();
  const brazo = sp(f, 4, 10, 0.6) - sp(f, 44, 14, 0.7) * 0.6;
  const taza = sp(f, 34, 13, 0.8);
  return (
    <Mundo foco={[0, 0, 0]}>
      <Cam from={[9.5, 3.2, 6.5]} to={[7.8, 2.6, 5.2]} look={[0, 0.9, 0]} dur={dur} />
      <Piso y={-1.1} />
      {/* barra */}
      <mesh position={[0, -0.15, 0]} castShadow receiveShadow><boxGeometry args={[9, 1.9, 1.6]} /><meshStandardMaterial color="#8a5a3b" roughness={0.6} /></mesh>
      <mesh position={[0, 0.86, 0]} castShadow receiveShadow><boxGeometry args={[9.4, 0.12, 1.9]} /><meshStandardMaterial color="#f4efe6" roughness={0.3} /></mesh>
      {/* máquina de café */}
      <mesh position={[-2.6, 1.62, -0.3]} castShadow><boxGeometry args={[1.6, 1.4, 0.9]} /><meshStandardMaterial color="#c9ccd1" metalness={0.7} roughness={0.25} /></mesh>
      <mesh position={[-2.6, 2.4, -0.3]}><boxGeometry args={[1.7, 0.12, 1]} /><meshStandardMaterial color="#1d1b18" /></mesh>
      {/* barista detrás, cliente adelante */}
      <Persona pos={[-0.9, -1.1, -1.8]} ropa="#1d1b18" piel="#c98d63" pelo="#1d1b18" cabeza={Math.sin(f / 9) * 0.3} />
      <mesh position={[-0.9, 0.5, -1.25]}><boxGeometry args={[1.1, 1.1, 0.05]} /><meshStandardMaterial color={P.rojo} /></mesh>
      <Persona pos={[1.0, -1.1, 1.7]} rotY={Math.PI - 0.2} ropa={P.azul} brazo={brazo} cabeza={-0.4} />
      <Taza pos={[-0.7 + taza * 1.4, 1.05, -0.2 + taza * 0.6]} />
    </Mundo>
  );
};

const Globo: React.FC<{d: number}> = ({d}) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [d, d + 6], [0, 1], {...cl, easing: Easing.out(Easing.back(2))});
  return (
    <div style={{position: 'absolute', left: 120, top: 420, transform: `scale(${k}) rotate(-4deg)`, transformOrigin: '80% 100%', background: '#fff', borderRadius: 40, padding: '26px 40px', boxShadow: '0 24px 50px rgba(60,40,20,.25)', fontFamily: F.serif, fontSize: 66, color: P.tinta}}>
      ¡Un cortado, por favor!
      <div style={{position: 'absolute', right: 70, bottom: -26, width: 0, height: 0, borderLeft: '22px solid transparent', borderRight: '22px solid transparent', borderTop: '30px solid #fff'}} />
    </div>
  );
};

export const CafePersonas: React.FC = () => {
  const fuente = useFuente();
  const nb = s2f(DUR_BARRA);
  return (
    <FuenteCtx.Provider value={fuente}>
      <AbsoluteFill style={{background: P.papel}}>
        <Sequence durationInFrames={nb}>
          <Barra dur={nb} />
          <Globo d={6} />
          <div style={{position: 'absolute', left: 70, top: 120, fontFamily: F.mono, fontSize: 30, color: P.mut}}>// todos los días, 8:30</div>
          <Sequence from={4} layout="none"><Audio src={staticFile('voz/barra/pedido.mp3')} /></Sequence>
          <Audio src={staticFile('sfx/musica.wav')} volume={0.15} />
          <SFX tipo="pop" en={6 / 30} />
          <SFX tipo="whoosh" en={DUR_BARRA - 0.15} vol={0.5} />
        </Sequence>
        <Sequence from={nb}><Cafe3D /></Sequence>
      </AbsoluteFill>
    </FuenteCtx.Provider>
  );
};
export const DUR_CAFE_PERSONAS = DUR_BARRA + DUR_CAFE;
