// Recorta el final del mp4 (cola de silencio) con fundido corto de audio, sin volver a renderizar.
// Uso: node recortar.mjs <entrada.mp4> <salida.mp4> <duracion_s>
import {spawnSync} from 'child_process';
const [ent, sal, dur] = process.argv.slice(2);
const d = parseFloat(dur);
const win = process.platform === 'win32';
const ff = 'node_modules/@remotion/compositor-' + (win ? 'win32-x64-msvc/ffmpeg.exe' : 'linux-x64-gnu/ffmpeg');
const r = spawnSync(ff, ['-y', '-v', 'error', '-i', ent, '-t', String(d), '-c:v', 'libx264', '-crf', '17', '-preset', 'medium', '-pix_fmt', 'yuv420p', '-c:a', 'copy', '-movflags', '+faststart', sal], {encoding: 'utf8'});
console.log(r.status, String(r.stderr || '').slice(0, 400));
