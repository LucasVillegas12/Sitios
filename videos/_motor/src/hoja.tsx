import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';

/* Hoja de contacto para la autoevaluación: muestra los cuadros extraídos (1 por segundo) en grilla con su segundo.
   1) npx remotion ffmpeg -i preview.mp4 -r 1 public/_hoja/f%02d.png
   2) npx remotion still src/index.tsx Hoja hoja.png --props='{"n":32,"desde":1}' */
// segs (opcional): segundo real de cada cuadro, para hojas con cuadros salteados (la del Revisor).
export const Hoja: React.FC<{n: number; desde?: number; cols?: number; segs?: number[]}> = ({n, desde = 1, cols = 8, segs}) => (
  <AbsoluteFill style={{background: '#222', display: 'flex', flexWrap: 'wrap', alignContent: 'flex-start', gap: 6, padding: 6}}>
    {new Array(n).fill(0).map((_, i) => {
      const k = desde + i;
      return (
        <div key={k} style={{position: 'relative', width: (1080 * 2 - 6 * (cols + 1)) / cols}}>
          <Img src={staticFile(`_hoja/f${String(k).padStart(2, '0')}.png`)} style={{width: '100%', display: 'block'}} />
          <div style={{position: 'absolute', left: 4, top: 4, background: '#e5372b', color: '#fff', font: 'bold 22px monospace', padding: '2px 6px'}}>{segs ? segs[i] : k - 1}s</div>
        </div>
      );
    })}
  </AbsoluteFill>
);
