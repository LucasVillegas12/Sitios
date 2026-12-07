// Hoja de 6 cuadros del Revisor: los segundos clave del reel (gancho, pregunta, medio, revelación, CTA) en una fila.
// Uso: node hoja6.mjs <video.mp4> <salida.png> <s1,s2,s3,s4,s5,s6>
import fs from 'fs';
import {execFileSync} from 'child_process';
const [mp4, png, lista] = process.argv.slice(2);
const segs = lista.split(',').map(Number);
const dir = 'public/_hoja';
for (const f of fs.readdirSync(dir)) if (f.endsWith('.png')) fs.unlinkSync(`${dir}/${f}`);
const bin = 'node_modules/@remotion/compositor-win32-x64-msvc/';
segs.forEach((s, i) => execFileSync(bin + 'ffmpeg.exe', ['-v', 'error', '-ss', String(s), '-i', mp4, '-frames:v', '1', '-s', '540x960', `${dir}/f${String(i + 1).padStart(2, '0')}.png`], {stdio: 'inherit'}));
const props = JSON.stringify({n: segs.length, desde: 1, cols: segs.length, segs}).replace(/"/g, '\\"');
execFileSync('npx', ['remotion', 'still', 'src/index.tsx', 'Hoja', `"${png}"`, `--props="${props}"`, '--log=error'], {shell: true, stdio: 'inherit'});
console.log('hoja de', segs.length, 'cuadros ->', png);
