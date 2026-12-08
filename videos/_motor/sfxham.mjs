// Sonidos propios (sin derechos) para las 3 versiones del reel de la hamburguesa. Uso: node sfxham.mjs
// Golpes puntuales por estilo (no bips repetidos) + una cama musical suave distinta para cada estilo.
import fs from 'fs';
const SR = 44100;
function wav(name, samples) {
  const b = Buffer.alloc(44 + samples.length * 2);
  b.write('RIFF', 0); b.writeUInt32LE(36 + samples.length * 2, 4); b.write('WAVE', 8); b.write('fmt ', 12);
  b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(1, 22); b.writeUInt32LE(SR, 24); b.writeUInt32LE(SR * 2, 28);
  b.writeUInt16LE(2, 32); b.writeUInt16LE(16, 34); b.write('data', 36); b.writeUInt32LE(samples.length * 2, 40);
  for (let i = 0; i < samples.length; i++) b.writeInt16LE(Math.max(-1, Math.min(1, samples[i])) * 32767, 44 + i * 2);
  fs.mkdirSync('public/sfx', {recursive: true});
  fs.writeFileSync('public/sfx/' + name + '.wav', b);
}
let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647) * 2 - 1;
const mk = (sec, fn) => { const n = Math.floor(SR * sec), o = new Float32Array(n); for (let i = 0; i < n; i++) o[i] = fn(i / SR, i / n); return o; };

// MAQUETA: pop de arcilla (burbuja que sube), squish (aplastar), golpe de madera
wav('ham-pop', mk(0.16, (t, k) => Math.sin(2 * Math.PI * (300 + 900 * k) * t) * Math.exp(-k * 7) * 0.7));
{ let lp = 0; wav('ham-squish', mk(0.35, (t, k) => { lp += (rnd() - lp) * 0.08; return (lp * 2.2 * Math.sin(Math.PI * k) + Math.sin(2 * Math.PI * (220 - 120 * k) * t) * 0.35) * Math.exp(-k * 3) * 0.8; })); }
wav('ham-madera', mk(0.22, (t, k) => (Math.sin(2 * Math.PI * 520 * t) * 0.5 + Math.sin(2 * Math.PI * 1310 * t) * 0.25 + rnd() * 0.15 * Math.exp(-k * 40)) * Math.exp(-k * 14)));
// TICKET: impresora térmica (ráfaga de pulsos), caja registradora (campana + clac), rasgado, arrugado
wav('ham-impresora', mk(0.9, (t, k) => { const pulso = Math.floor(t * 38) % 2; return (rnd() * 0.45 * pulso + Math.sin(2 * Math.PI * 1900 * t) * 0.12 * pulso) * Math.min(1, t * 30) * Math.min(1, (0.9 - t) * 12); }));
wav('ham-caja', mk(0.9, (t, k) => { const clac = t < 0.05 ? rnd() * 0.7 : 0; return clac + (Math.sin(2 * Math.PI * 2093 * t) * 0.35 + Math.sin(2 * Math.PI * 3136 * t) * 0.22 + Math.sin(2 * Math.PI * 4186 * t) * 0.1) * Math.exp(-k * 5) * (t > 0.05 ? 1 : 0); }));
{ let lp = 0; wav('ham-rasga', mk(0.55, (t, k) => { lp += (rnd() - lp) * 0.55; const sierra = 0.55 + 0.45 * Math.sin(t * 190 + Math.sin(t * 37) * 3); return lp * sierra * 1.6 * Math.sin(Math.PI * Math.min(1, k * 1.15)) * (k < 0.95 ? 1 : 0); })); }
{ let lp = 0; wav('ham-arruga', mk(0.6, (t, k) => { lp += (rnd() - lp) * 0.9; const crk = rnd() > 0.93 ? rnd() * 1.5 : 0; return (lp * 0.5 + crk * 0.5) * Math.exp(-k * 2.2) * (0.5 + 0.5 * Math.sin(t * 90)); })); }
// NEON: chispazo de tubo, subida grave (sub-bass), golpe sub
wav('ham-chispa', mk(0.4, (t, k) => { const z = Math.sin(2 * Math.PI * 100 * t) * (rnd() > 0 ? 1 : 0.3); return (rnd() * 0.6 * Math.exp(-k * 18) + z * 0.25 * Math.exp(-k * 9) + Math.sin(2 * Math.PI * (3200 - 2400 * k) * t) * 0.18 * Math.exp(-k * 12)); }));
{ let ph = 0; wav('ham-sub', mk(1.5, (t, k) => { ph += (2 * Math.PI * (38 + 70 * k * k)) / SR; return Math.sin(ph) * (0.15 + 0.85 * k ** 1.6) * 0.9 * Math.min(1, (1.5 - t) * 8 + 0.2); })); }
{ let ph = 0; wav('ham-golpe', mk(0.8, (t, k) => { ph += (2 * Math.PI * (55 - 25 * k)) / SR; return (Math.sin(ph) * 0.95 + rnd() * 0.25 * Math.exp(-k * 45)) * Math.exp(-k * 5); })); }

// CAMAS (loop 24 s)
const nota = (m) => 440 * Math.pow(2, (m - 69) / 12);
// maqueta: marimba / pizzicato pentatónico a 100 bpm, juguetón
{ const bpm = 100, paso = 60 / bpm / 2, pent = [60, 62, 64, 67, 69, 72, 69, 67], o = new Float32Array(SR * 24);
  for (let s = 0; s < Math.floor(24 / paso); s++) { if (s % 8 === 7 || s % 16 === 5) continue; const f = nota(pent[(s * 3 + (s >> 3)) % 8] - (s % 16 < 8 ? 0 : 5)), i0 = Math.floor(s * paso * SR);
    for (let i = 0; i < SR * 0.5 && i0 + i < o.length; i++) { const t = i / SR; o[i0 + i] += (Math.sin(2 * Math.PI * f * t) + 0.35 * Math.sin(2 * Math.PI * f * 4 * t) * Math.exp(-t * 30)) * Math.exp(-t * 9) * 0.1; }
    if (s % 4 === 0) for (let i = 0; i < SR * 0.4 && i0 + i < o.length; i++) { const t = i / SR; o[i0 + i] += Math.sin(2 * Math.PI * nota(36 + (s % 16 < 8 ? 0 : 7)) * t) * Math.exp(-t * 6) * 0.16; } }
  for (let i = 0; i < o.length; i++) o[i] *= Math.min(1, (24 - i / SR) / 0.5); wav('ham-cama-maqueta', o); }
// ticket: reloj/tic seco + bajo corto, 120 bpm
{ const bpm = 120, paso = 60 / bpm / 2, o = new Float32Array(SR * 24);
  for (let s = 0; s < Math.floor(24 / paso); s++) { const i0 = Math.floor(s * paso * SR), alt = s % 2;
    for (let i = 0; i < SR * 0.05 && i0 + i < o.length; i++) { const t = i / SR; o[i0 + i] += rnd() * Math.exp(-t * 90) * (alt ? 0.09 : 0.16); }
    if (s % 4 === 0) for (let i = 0; i < SR * 0.3 && i0 + i < o.length; i++) { const t = i / SR; o[i0 + i] += Math.sin(2 * Math.PI * nota([40, 40, 43, 38][(s >> 4) % 4]) * t) * Math.exp(-t * 7) * 0.22; } }
  for (let i = 0; i < o.length; i++) o[i] *= Math.min(1, (24 - i / SR) / 0.5); wav('ham-cama-ticket', o); }
// neón: bajo sintético + arpegio brillante, 110 bpm (24 s ≈ 44 pulsos)
{ const bpm = 110, paso = 60 / bpm / 4, o = new Float32Array(SR * 24), raiz = [33, 29, 36, 31], arp = [0, 7, 12, 15, 12, 7];
  for (let s = 0; s < Math.floor(24 / paso); s++) { const i0 = Math.floor(s * paso * SR), r = raiz[Math.floor(s / 16) % 4], f = nota(r + 12 + arp[s % 6]);
    for (let i = 0; i < SR * 0.22 && i0 + i < o.length; i++) { const t = i / SR; o[i0 + i] += (Math.sin(2 * Math.PI * f * t) + 0.5 * Math.sin(2 * Math.PI * f * 2 * t)) * Math.exp(-t * 14) * 0.05; }
    if (s % 4 === 0) for (let i = 0; i < SR * 0.4 && i0 + i < o.length; i++) { const t = i / SR, fb = nota(r); o[i0 + i] += (Math.sin(2 * Math.PI * fb * t) + 0.4 * Math.sin(2 * Math.PI * fb * 2 * t) + 0.2 * Math.sin(2 * Math.PI * fb * 3 * t)) * Math.exp(-t * 4) * 0.2; } }
  for (let i = 0; i < o.length; i++) o[i] *= Math.min(1, (24 - i / SR) / 0.5); wav('ham-cama-neon', o); }
console.log('sfx ham ok');
