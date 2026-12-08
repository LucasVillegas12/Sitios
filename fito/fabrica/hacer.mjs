// Fito 2 · fábrica: guion JSON -> voz (ElevenLabs) -> render (Remotion) -> sube el MP4 a la app.
// Uso: node fito/fabrica/hacer.mjs fito/videos/<id>.json
import fs from 'node:fs';
import { execSync } from 'node:child_process';

const g = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const DIR = 'fito/fabrica', KEY = process.env.ELEVENLABS_API_KEY;
const URL_ = process.env.FITO_URL, FK = process.env.FITO_KEY;
const app = (m, p, b, h = {}) => fetch(URL_ + p, { method: m, headers: { authorization: 'Bearer ' + FK, 'content-type': 'application/json', ...h }, body: b });
const estado = (estado, extra = {}) => URL_ && app('PATCH', '/api/doc/videos/' + g.id, JSON.stringify({ titulo: g.titulo, nicho: g.nicho, voz: g.voz, estado, ...extra })).catch(() => {});

await estado('Grabando la voz');
const texto = g.partes.map(p => p.voz).join(' ');
const r = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${g.voz_id}/with-timestamps`, {
  method: 'POST', headers: { 'xi-api-key': KEY, 'content-type': 'application/json' },
  body: JSON.stringify({ text: texto, model_id: 'eleven_multilingual_v2', voice_settings: { stability: 0.45, similarity_boost: 0.8, style: 0.3 } }),
});
if (!r.ok) { await estado('Falló: voz (' + r.status + ')'); throw new Error('ElevenLabs ' + r.status + ' ' + await r.text()); }
const j = await r.json();
fs.mkdirSync(`${DIR}/public`, { recursive: true });
fs.writeFileSync(`${DIR}/public/voz.mp3`, Buffer.from(j.audio_base64, 'base64'));
const { characters: ch, character_start_times_seconds: ini, character_end_times_seconds: fin } = j.alignment;

// Palabras con tiempos
const palabras = []; let cur = null;
ch.forEach((c, i) => {
  if (/\s/.test(c)) { if (cur) palabras.push(cur); cur = null; return; }
  if (!cur) cur = { w: '', ini: ini[i], fin: fin[i] };
  cur.w += c; cur.fin = fin[i];
});
if (cur) palabras.push(cur);
// Escenas: cada parte dura lo que tarda en decirse
let pos = 0;
const escenas = g.partes.map((p, k) => {
  const a = pos, b = pos + p.voz.length - 1; pos += p.voz.length + 1;
  const sig = k < g.partes.length - 1 ? ini[Math.min(pos, ini.length - 1)] : fin[fin.length - 1] + 0.8;
  return { desde: ini[a], hasta: sig, etiqueta: p.etiqueta, grande: p.grande, iconos: p.iconos, frase: p.frase };
});
const dur = fin[fin.length - 1];

// Música y whoosh (ElevenLabs). Si fallan, el video sale igual.
async function sonido(url, body, archivo) {
  try {
    const r = await fetch(url, { method: 'POST', headers: { 'xi-api-key': KEY, 'content-type': 'application/json' }, body: JSON.stringify(body) });
    if (!r.ok) { console.log('sonido', archivo, r.status, (await r.text()).slice(0, 200)); return false; }
    fs.writeFileSync(`${DIR}/public/${archivo}`, Buffer.from(await r.arrayBuffer())); return true;
  } catch (e) { console.log('sonido', archivo, e.message); return false; }
}
const musica = await sonido('https://api.elevenlabs.io/v1/music', { prompt: g.musica || 'dark minimal suspense background, soft pulsing synth, no vocals, steady tension', music_length_ms: Math.ceil(dur + 2) * 1000 }, 'musica.mp3');
const whoosh = await sonido('https://api.elevenlabs.io/v1/sound-generation', { text: 'quick soft cinematic whoosh transition', duration_seconds: 0.8 }, 'whoosh.mp3');
const clave = g.partes.flatMap(p => p.clave || []);
fs.writeFileSync(`${DIR}/props.json`, JSON.stringify({ palabras, escenas, dur, color: g.color, clave, musica, whoosh }));

await estado('Armando el video');
const out = `out/${g.id}.mp4`;
execSync(`npx remotion render src/index.jsx Reel ${out} --props=props.json --concurrency=2`, { cwd: DIR, stdio: 'inherit' });

if (URL_) {
  await estado('Subiendo');
  const up = await fetch(`${URL_}/_blob/videos-${g.id}.mp4`, { method: 'PUT', headers: { authorization: 'Bearer ' + FK, 'content-type': 'video/mp4' }, body: fs.readFileSync(`${DIR}/${out}`) });
  await estado(up.ok ? 'Listo para revisar' : 'Falló: subida', { musica, whoosh, url: '/_blob/videos-' + g.id + '.mp4', dur: Math.round(dur), fuentes: g.fuentes, t: Date.now() });
}
console.log('Listo', out, Math.round(dur) + 's');
