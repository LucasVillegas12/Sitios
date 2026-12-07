// Voz con tiempos por palabra (ElevenLabs /with-timestamps) para subtítulos palabra por palabra.
// Uso: node vozts.mjs <guion.json> <prefijo>  -> public/voz/<prefijo>/<id>.mp3 y src/voz-<prefijo>.json {id:{dur,texto,palabras:[{p,t}]}}
// La clave sale solo de la variable de entorno ELEVENLABS_API_KEY.
import fs from 'fs';
import {execFileSync} from 'child_process';
const g = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const pre = process.argv[3];
const KEY = process.env.ELEVENLABS_API_KEY;
if (!KEY) { console.error('Falta ELEVENLABS_API_KEY'); process.exit(1); }
const def = fs.existsSync('voces.json') ? JSON.parse(fs.readFileSync('voces.json', 'utf8')) : {};
const v = g.eleven || def.eleven;
fs.mkdirSync(`public/voz/${pre}`, {recursive: true});
const out = {};
for (const e of g.escenas) {
  const r = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${v.voice_id}/with-timestamps?output_format=mp3_44100_128`, {
    method: 'POST', headers: {'xi-api-key': KEY, 'Content-Type': 'application/json'},
    body: JSON.stringify({text: e.texto, model_id: v.model_id || 'eleven_multilingual_v2',
      voice_settings: {stability: v.stability ?? 0.35, similarity_boost: 0.8, style: v.style ?? 0.55, use_speaker_boost: true, speed: v.speed ?? 1.1}})});
  if (!r.ok) throw new Error(`ElevenLabs ${r.status}: ${await r.text()}`);
  const j = await r.json();
  const file = `public/voz/${pre}/${e.id}.mp3`;
  fs.writeFileSync(file, Buffer.from(j.audio_base64, 'base64'));
  const ch = j.alignment.characters, st = j.alignment.character_start_times_seconds;
  const palabras = []; let cur = '', t0 = 0;
  ch.forEach((c, i) => { if (/\s/.test(c)) { if (cur) palabras.push({p: cur, t: t0}); cur = ''; } else { if (!cur) t0 = st[i]; cur += c; } });
  if (cur) palabras.push({p: cur, t: t0});
  const dur = parseFloat(execFileSync('npx', ['remotion', 'ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', file], {shell: true}).toString().trim());
  out[e.id] = {dur, texto: e.texto, palabras};
  console.log(e.id, dur, palabras.length);
}
fs.writeFileSync(`src/voz-${pre}.json`, JSON.stringify(out, null, 1));
