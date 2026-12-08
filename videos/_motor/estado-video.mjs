// Actualiza t y el estado del agente video al terminar (sin tocar nada más).
import fs from 'fs';
const f = '../../agentes/salida/video-fit-10000-pasos.json';
const v = JSON.parse(fs.readFileSync(f)); v.t = Date.now(); fs.writeFileSync(f, JSON.stringify(v, null, 1) + '\n');
const g = '../../agentes/salida/video.json';
const j = JSON.parse(fs.readFileSync(g));
Object.assign(j, {estado: 'listo', haciendo: 'Esperando al Revisor para fit-10000-pasos v2',
  ultimo: 'fit-10000-pasos v2 (borrador, 33,0 s): revelación 84,5 %, CTA 2 pedidos 3,42 s, 47 % en un bloque, chip sin rayita, silencio final 0,34 s, voz de Fernando, swangle',
  lecciones: 19, leccion: 'Medir con medir.mjs tras regenerar la voz; sin fuentes CJK en la nube; las entradas de cada beat con delay negativo', t: Date.now()});
fs.writeFileSync(g, JSON.stringify(j, null, 1) + '\n');
console.log(j.estado);
