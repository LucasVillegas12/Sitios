// Genera efectos de sonido propios (sin derechos de autor): whoosh, pop y stamp. Uso: node sfx.mjs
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
let seed = 1; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647) * 2 - 1;
// whoosh: ruido filtrado con barrido y envolvente
{ const n = SR * 0.45, out = []; let lp = 0;
  for (let i = 0; i < n; i++) { const t = i / n; const a = 0.02 + 0.5 * Math.sin(Math.PI * t) ** 2; lp += (rnd() - lp) * (0.02 + 0.25 * t); out.push(lp * a * 2.2); }
  wav('whoosh', out); }
// pop: tono descendente corto
{ const n = SR * 0.12, out = []; let ph = 0;
  for (let i = 0; i < n; i++) { const t = i / n; const f = 900 - 600 * t; ph += (2 * Math.PI * f) / SR; out.push(Math.sin(ph) * Math.exp(-t * 6) * 0.6); }
  wav('pop', out); }
// stamp: golpe grave + ruido
{ const n = SR * 0.3, out = []; let ph = 0;
  for (let i = 0; i < n; i++) { const t = i / n; ph += (2 * Math.PI * (120 - 70 * t)) / SR; out.push((Math.sin(ph) * 0.8 + rnd() * 0.25 * Math.exp(-t * 30)) * Math.exp(-t * 9)); }
  wav('stamp', out); }
// tick: clic de contador
{ const n = SR * 0.03, out = [];
  for (let i = 0; i < n; i++) { const t = i / n; out.push(rnd() * Math.exp(-t * 20) * 0.35); }
  wav('tick', out); }
// musica: pad suave en loop (acordes Am-F-C-G) con pulso, 24 s
{ const dur = 24, n = SR * dur, out = new Float32Array(n);
  const chords = [[220, 261.6, 329.6], [174.6, 220, 261.6], [130.8, 196, 261.6], [196, 246.9, 293.7]];
  for (let i = 0; i < n; i++) { const t = i / SR; const c = chords[Math.floor(t / 2) % 4]; const beat = (t * 2) % 1;
    let s = 0; for (const f of c) s += Math.sin(2 * Math.PI * f * t) * 0.06 + Math.sin(2 * Math.PI * f * 2 * t) * 0.015;
    s *= 0.6 + 0.4 * Math.exp(-beat * 3);
    const tb = beat / 2; const kick = tb < 0.12 ? Math.sin(2 * Math.PI * (90 * tb - 150 * tb * tb)) * Math.exp(-tb * 35) * 0.35 : 0; // fase desde el inicio de cada golpe: tono fijo, no sube
    out[i] = (s + kick) * Math.min(1, t / 1, (dur - t) / 1.5); }
  wav('musica', Array.from(out)); }
// boom: impacto grave largo (para las cifras clave)
{ const n = SR * 0.7, out = []; let ph = 0;
  for (let i = 0; i < n; i++) { const t = i / n; ph += (2 * Math.PI * (70 - 45 * t)) / SR; out.push((Math.sin(ph) * 0.95 + rnd() * 0.3 * Math.exp(-t * 40)) * Math.exp(-t * 5.5)); }
  wav('boom', out); }
// riser: subida de tensión de 1,6 s (ruido filtrado + tono que sube)
{ const n = SR * 1.6, out = []; let lp = 0, ph = 0;
  for (let i = 0; i < n; i++) { const t = i / n; lp += (rnd() - lp) * (0.03 + 0.5 * t * t); ph += (2 * Math.PI * (180 + 1400 * t * t)) / SR;
    out.push((lp * 1.6 + Math.sin(ph) * 0.18) * (0.05 + 0.95 * t ** 1.8) * 0.8); }
  wav('riser', out); }
console.log('sfx ok');
