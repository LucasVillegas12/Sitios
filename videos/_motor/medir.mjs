// Medibles del Revisor sobre voz-ham.json (mismos tiempos que hamlib.tsx). Uso: node medir.mjs
import fs from 'fs';
const V = JSON.parse(fs.readFileSync('src/voz-ham.json', 'utf8'));
const O = ['gancho', 'pan', 'relleno', 'vida', 'cuenta', 'aclara', 'revela', 'cta'];
let t = 0; const E = {};
O.forEach((id, i) => { E[id] = t; t += V[id].dur + (i === O.length - 1 ? 0.4 : 0.25); });
const w = (id, p) => E[id] + V[id].palabras.find((x) => x.p.toLowerCase().includes(p)).t;
const rev = w('revela', 'casi');
const finVoz = E.cta + V.cta.dur;
const palabrasCta = V.cta.texto.split(' ').length;
console.log(JSON.stringify({
  duracion: +t.toFixed(2),
  revelacion_s: +rev.toFixed(2), revelacion_pct: +(rev / t * 100).toFixed(1),
  cta_s: +V.cta.dur.toFixed(2), cta_pedidos: 2, palabras_cta: palabrasCta,
  silencio_final_s: +(t - finVoz).toFixed(2),
  escenas_s: Object.fromEntries(O.map((id) => [id, +E[id].toFixed(2)])),
}, null, 1));
