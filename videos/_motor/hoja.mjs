// Hoja de contacto para la autoevaluación: 1 cuadro por segundo del mp4 en una grilla de 10 columnas.
// Uso: node hoja.mjs <video.mp4> <salida.png>
import fs from 'fs';
import {execFileSync} from 'child_process';
const [mp4, png] = process.argv.slice(2);
const dir = 'public/_hoja';
for (const f of fs.readdirSync(dir)) if (f.endsWith('.png')) fs.unlinkSync(`${dir}/${f}`);
// Un cuadro en cada segundo exacto 0, 1, 2… (ffmpeg de Remotion directo: no trae el filtro fps y `-r 1` corre las etiquetas ~1 s).
const win = process.platform === 'win32';
const bin = win ? 'node_modules/@remotion/compositor-win32-x64-msvc/' : 'node_modules/@remotion/compositor-linux-x64-gnu/';
const exe = win ? '.exe' : '';
const dur = parseFloat(execFileSync(bin + 'ffprobe' + exe, ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', mp4]).toString());
const n = Math.floor(dur) + 1;
for (let i = 0; i < n; i++) execFileSync(bin + 'ffmpeg' + exe, ['-v', 'error', '-ss', String(Math.min(i, dur - 0.05)), '-i', mp4, '-frames:v', '1', '-s', '270x480', `${dir}/f${String(i + 1).padStart(2, '0')}.png`], {stdio: 'inherit'});
execFileSync('npx', ['remotion', 'still', 'src/index.tsx', 'Hoja', `"${png}"`, `--props="{\\"n\\":${n},\\"desde\\":1,\\"cols\\":10}"`, '--log=error'], {shell: true, stdio: 'inherit'});
console.log('cuadros', n, '->', png);
