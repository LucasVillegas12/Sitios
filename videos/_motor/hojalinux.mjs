// Hoja de contacto en Linux (la nube): cuadros del mp4 en grilla con su segundo.
// Uso: node hojalinux.mjs <video.mp4> <salida.png> [s1,s2,...] [columnas]   (sin lista: 1 cuadro por segundo, 10 columnas)
import fs from 'fs';
import {execFileSync} from 'child_process';
const [mp4, png, lista, colsArg] = process.argv.slice(2);
const dir = 'public/_hoja';
fs.mkdirSync(dir, {recursive: true});
for (const f of fs.readdirSync(dir)) if (f.endsWith('.png')) fs.unlinkSync(`${dir}/${f}`);
const bin = 'node_modules/@remotion/compositor-linux-x64-gnu/';
const dur = parseFloat(execFileSync(bin + 'ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', mp4]).toString());
const segs = lista ? lista.split(',').map(Number) : Array.from({length: Math.floor(dur) + 1}, (_, i) => i);
const cols = Number(colsArg || (lista ? segs.length : 10));
segs.forEach((s, i) => execFileSync(bin + 'ffmpeg', ['-v', 'error', '-ss', String(Math.min(s, dur - 0.05)), '-i', mp4, '-frames:v', '1', '-s', '270x480', `${dir}/f${String(i + 1).padStart(2, '0')}.png`], {stdio: 'inherit'}));
const props = JSON.stringify({n: segs.length, desde: 1, cols, segs}).replace(/"/g, '\\"');
execFileSync('npx', ['remotion', 'still', 'src/index.tsx', 'Hoja', `"${png}"`, `--props="${props}"`, '--gl=swangle', '--log=error'], {shell: true, stdio: 'inherit'});
console.log('hoja de', segs.length, 'cuadros ->', png);
