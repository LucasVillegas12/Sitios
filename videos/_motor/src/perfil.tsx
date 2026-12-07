import React from 'react';
import {AbsoluteFill} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {FuenteCtx} from './reel3d';
import {useFuente} from './noche';
import {TextGeometry} from 'three/examples/jsm/geometries/TextGeometry.js';

/* Profile picture for Guita fácil: an extruded 3D "$" coin with a green glow, readable even very small. */
const Signo: React.FC = () => {
  const fuente = React.useContext(FuenteCtx);
  const geo = React.useMemo(() => { if (!fuente) return null; const g = new TextGeometry('$', {font: fuente, size: 2.6, depth: 0.7, height: 0.7, curveSegments: 12, bevelEnabled: true, bevelThickness: 0.08, bevelSize: 0.05, bevelSegments: 4} as never); g.center(); return g; }, [fuente]);
  return (
    <group rotation={[0.12, -0.38, 0.04]}>
      {/* coin */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, -0.55]}><cylinderGeometry args={[2.55, 2.55, 0.5, 96]} /><meshStandardMaterial color="#19e07a" roughness={0.3} metalness={0.25} /></mesh>
      <mesh position={[0, 0, -0.29]}><torusGeometry args={[2.3, 0.09, 16, 96]} /><meshStandardMaterial color="#0b7a43" roughness={0.4} /></mesh>
      {geo && <mesh geometry={geo} position={[0, 0, 0.1]}>
        <meshStandardMaterial attach="material-0" color="#04170c" roughness={0.35} />
        <meshStandardMaterial attach="material-1" color="#ffd400" roughness={0.35} emissive="#ffb000" emissiveIntensity={0.15} />
      </mesh>}
    </group>
  );
};
export const PerfilGF: React.FC = () => {
  const fuente = useFuente();
  return (
    <AbsoluteFill style={{background: 'radial-gradient(60% 60% at 50% 45%, #0f3a24 0%, #050d09 70%)'}}>
      <div style={{position: 'absolute', inset: 120, borderRadius: '50%', background: 'radial-gradient(closest-side, #19e07a55, transparent)', filter: 'blur(30px)'}} />
      <ThreeCanvas width={1080} height={1080} camera={{fov: 30, position: [0, 0, 13]}} gl={{alpha: true, antialias: true}}>
        <ambientLight intensity={0.7} />
        <directionalLight position={[-4, 6, 8]} intensity={2.6} />
        <pointLight position={[4, -3, 5]} intensity={40} color="#ffd400" />
        <FuenteCtx.Provider value={fuente}><Signo /></FuenteCtx.Provider>
      </ThreeCanvas>
    </AbsoluteFill>
  );
};
