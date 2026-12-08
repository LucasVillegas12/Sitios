// Mide la voz real: dónde termina el habla de cada escena (campo "fin" de src/voz-<pre>.json) y los tiempos del guion.
// Uso: node medir.mjs <guion.json> <prefijo> [cola_final_s]
// Escribe "fin" en src/voz-<pre>.json e imprime revelación (% del video), CTA y silencio final.
import fs from 'fs';
import {execFileSync} from 'child_process';
const [guion, pre, colaArg] = process.argv.slice(2);
const cola = parseFloat(colaArg ?? '0.4');
const g = JSON.parse(fs.readFileSync(guion, 'utf8'));
const f = `src/voz-${pre}.json`;
const V = JSON.parse(fs.readFileSync(f, 'utf8'));
for (const e of g.escenas) {
  const mp3 = `public/voz/${pre}/${e.id}.mp3`;
  let out = '';
  try { execFileSync('npx', ['remotion', 'ffmpeg', '-i', mp3, '-af', 'silencedetect=n=-38dB:d=0.06', '-f', 'null', '-'], {stdio: ['ignore', 'pipe', 'pipe']}); } catch (x) { out = String(x.stderr || ''); }
  if (!out) { try { out = execFileSync('npx', ['remotion', 'ffmpeg', '-i', mp3, '-af', 'silencedetect=n=-38dB:d=0.06', '-f', 'null', '-'], {stdio: ['ignore', 'pipe', 'pipe']}).toString(); } catch (x) { out = String(x.stderr || ''); } }
  const ini = [...out.matchAll(/silence_start: ([\d.]+)/g)].map((m) => parseFloat(m[1]));
  const ult = ini.length ? ini[ini.length - 1] : V[e.id].dur;
  /* si el último silencio llega hasta el final del archivo, ahí termina el habla */
  V[e.id].fin = +Math.min(V[e.id].dur, ult + 0.04).toFixed(3);
}
fs.writeFileSync(f, JSON.stringify(V, null, 1));
let t = 0; const E = {};
g.escenas.forEach((e, i) => { const d = V[e.id].fin + (i === g.escenas.length - 1 ? cola : 0.25); E[e.id] = [+t.toFixed(2), +(t + d).toFixed(2)]; t += d; });
console.log('duracion', t.toFixed(2)); console.log(JSON.stringify(E));
const rev = V.revela.palabras.find((w) => /siete/i.test(w.p));
const sRev = E.revela[0] + rev.t;
console.log('revelacion', sRev.toFixed(2), 's =', (sRev / t * 100).toFixed(1), '%  (80-85 % => ', (0.8 * t).toFixed(1), '-', (0.85 * t).toFixed(1), 's, tolerancia 2,5 s)');
const ct = V.cta; console.log('cta voz', ct.fin, 's');
console.log('silencio final tras la voz', (V.cta.dur - V.cta.fin + cola).toFixed(2), 's (cola', cola, ')');
