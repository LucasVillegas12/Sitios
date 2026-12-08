// Dos camas musicales propias (sin derechos): "noche" (bajo y arpegio oscuro, 110 bpm) y "papel" (pulsos tipo marimba, 96 bpm). Uso: node musica2.mjs
import fs from 'fs';
const SR = 44100;
function wav(name, samples) {
  const b = Buffer.alloc(44 + samples.length * 2);
  b.write('RIFF', 0); b.writeUInt32LE(36 + samples.length * 2, 4); b.write('WAVE', 8); b.write('fmt ', 12);
  b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(1, 22); b.writeUInt32LE(SR, 24); b.writeUInt32LE(SR * 2, 28);
  b.writeUInt16LE(2, 32); b.writeUInt16LE(16, 34); b.write('data', 36); b.writeUInt32LE(samples.length * 2, 40);
  samples.forEach((s, i) => b.writeInt16LE(Math.max(-1, Math.min(1, s)) * 32767, 44 + i * 2));
  fs.mkdirSync('public/sfx', {recursive: true});
  fs.writeFileSync('public/sfx/' + name + '.wav', b);
}
let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647) * 2 - 1;
const mid = (n) => 440 * 2 ** ((n - 69) / 12);
// noche: 110 bpm, Am-F-C-G, bajo con kick, arpegio de dientes de sierra suaves, hi-hat
{ const dur = 28, n = SR * dur, out = new Float32Array(n), bpm = 110, beat = 60 / bpm;
  const raiz = [45, 41, 36, 43];
  for (let i = 0; i < n; i++) { const t = i / SR; const bar = Math.floor(t / (beat * 4)) % 4; const bt = (t / beat) % 1; const step = Math.floor(t / (beat / 2));
    const r = mid(raiz[bar]); let s = Math.sin(2 * Math.PI * r * t) * 0.22 * (0.7 + 0.3 * Math.exp(-bt * 2));
    const arp = [0, 7, 12, 7, 15, 12, 7, 3][step % 8] + raiz[bar] + 24; const at = (t / (beat / 2)) % 1;
    const f = mid(arp); let saw = 0; for (let h = 1; h < 6; h++) saw += Math.sin(2 * Math.PI * f * h * t) / h; s += saw * 0.045 * Math.exp(-at * 3.5);
    const kick = bt < 0.2 ? Math.sin(2 * Math.PI * (55 - bt * 120) * t) * Math.exp(-bt * 22) * 0.5 : 0;
    const hat = (at < 0.08 && step % 2 === 1) ? rnd() * Math.exp(-at * 60) * 0.12 : 0;
    out[i] = (s + kick + hat) * Math.min(1, t / 0.5, (dur - t) / 1.2); }
  wav('musica-noche', Array.from(out)); }
// papel: 96 bpm, escala pentatónica, notas pinzadas tipo marimba con bajo suave
{ const dur = 28, n = SR * dur, out = new Float32Array(n), bpm = 96, beat = 60 / bpm;
  const mel = [0, 4, 7, 9, 7, 4, 2, 4, 0, 2, 4, 7, 9, 12, 9, 7]; const base = [48, 48, 43, 45];
  for (let i = 0; i < n; i++) { const t = i / SR; const step = Math.floor(t / (beat / 2)); const at = (t / (beat / 2)) % 1; const bar = Math.floor(t / (beat * 4)) % 4;
    const f = mid(60 + mel[step % 16] + (bar === 2 ? -5 : 0)); let s = (Math.sin(2 * Math.PI * f * t) + 0.35 * Math.sin(2 * Math.PI * f * 4 * t) * Math.exp(-at * 8)) * 0.16 * Math.exp(-at * 5);
    const bt = (t / beat) % 1; s += Math.sin(2 * Math.PI * mid(base[bar]) * t) * 0.18 * Math.exp(-bt * 3);
    const shaker = (step % 2 === 1 && at < 0.1) ? rnd() * Math.exp(-at * 45) * 0.09 : 0;
    out[i] = (s + shaker) * Math.min(1, t / 0.5, (dur - t) / 1.2); }
  wav('musica-papel', Array.from(out)); }
console.log('musica ok');
