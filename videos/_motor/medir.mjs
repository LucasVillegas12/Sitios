// Medibles del Revisor sobre voz-ham.json (mismos tiempos que hamlib.tsx). Uso: node medir.mjs
import fs from 'fs';
const V = JSON.parse(fs.readFileSync('src/voz-ham.json', 'utf8'));
const O = ['gancho', 'pan', 'relleno', 'vida', 'cuenta', 'aclara', 'revela', 'cta'];
let t = 0; const E = {};
g.escenas.forEach((e, i) => { const d = V[e.id].fin + (i === g.escenas.length - 1 ? cola : 0.25); E[e.id] = [+t.toFixed(2), +(t + d).toFixed(2)]; t += d; });
console.log('duracion', t.toFixed(2)); console.log(JSON.stringify(E));
const rev = V.revela.palabras.find((w) => new RegExp(process.argv[5] ?? 'siete', 'i').test(w.p)); /* 5.º argumento: palabra de la revelación */
const sRev = E.revela[0] + rev.t;
console.log('revelacion', sRev.toFixed(2), 's =', (sRev / t * 100).toFixed(1), '%  (80-85 % => ', (0.8 * t).toFixed(1), '-', (0.85 * t).toFixed(1), 's, tolerancia 2,5 s)');
const ct = V.cta; console.log('cta voz', ct.fin, 's');
console.log('silencio final tras la voz', (V.cta.dur - V.cta.fin + cola).toFixed(2), 's (cola', cola, ')');
