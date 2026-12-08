// Mide el mp4 final: duración, pico/promedio de audio y silencio final (voz + música).
// Uso: node medirmp4.mjs <video.mp4>
import {spawnSync} from 'child_process';
const mp4 = process.argv[2];
const bin = 'node_modules/@remotion/compositor-' + (process.platform === 'win32' ? 'win32-x64-msvc/' : 'linux-x64-gnu/');
const exe = process.platform === 'win32' ? '.exe' : '';
const run = (b, a) => { const r = spawnSync(bin + b + exe, a, {encoding: 'utf8'}); return String(r.stdout || '') + String(r.stderr || ''); };
console.log(run('ffprobe', ['-v', 'error', '-show_entries', 'stream=codec_name,width,height,r_frame_rate,sample_rate:format=duration', '-of', 'default=nw=1', mp4]));
const vol = run('ffmpeg', ['-i', mp4, '-af', 'volumedetect', '-vn', '-f', 'null', '-']);
console.log(vol.split('\n').filter((l) => /max_volume|mean_volume/.test(l)).join('\n'));
for (const n of ['-45dB', '-35dB']) {
  const s = run('ffmpeg', ['-i', mp4, '-af', `silencedetect=n=${n}:d=0.1`, '-vn', '-f', 'null', '-']);
  console.log(n, s.split('\n').filter((l) => /silence_(start|end)/.test(l)).slice(-4).map((l) => l.replace(/.*\] /, '')).join(' | '));
}
