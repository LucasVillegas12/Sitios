// Genera la voz de cada escena y guarda duraciones en src/voz.json.
// Uso: node voz.mjs <guion.json> [prefijo]   (guion: {voz, rate, eleven?:{voice_id, stability, style}, escenas:[{id, texto}]})
// Con prefijo, escribe public/voz/<prefijo>/<id>.mp3 y src/voz-<prefijo>.json (así cada reel tiene sus voces y no pisa las de otro).
// Si existe ELEVENLABS_API_KEY (variable de entorno, nunca en archivos) y el guion o voces.json tiene voice_id, usa ElevenLabs; si no, edge-tts.
import fs from 'fs';
import {execFileSync} from 'child_process';
const g = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const pre = process.argv[3];
const dirVoz = pre ? `public/voz/${pre}` : 'public/voz';
const py = process.env.FITO_PY || `${process.env.LOCALAPPDATA}\\Programs\\Python\\Python312\\python.exe`;
const KEY = process.env.ELEVENLABS_API_KEY;
const def = fs.existsSync('voces.json') ? JSON.parse(fs.readFileSync('voces.json', 'utf8')) : {};
const el = g.eleven || def.eleven;
fs.mkdirSync(dirVoz, {recursive: true});
export async function eleven(texto, file, v) {
  const r = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${v.voice_id}?output_format=mp3_44100_128`, {
    method: 'POST', headers: {'xi-api-key': KEY, 'Content-Type': 'application/json'},
    body: JSON.stringify({text: texto, model_id: v.model_id || 'eleven_multilingual_v2',
      voice_settings: {stability: v.stability ?? 0.35, similarity_boost: 0.8, style: v.style ?? 0.55, use_speaker_boost: true, speed: v.speed ?? 1.1}})});
  if (!r.ok) throw new Error(`ElevenLabs ${r.status}: ${await r.text()}`);
  fs.writeFileSync(file, Buffer.from(await r.arrayBuffer()));
}
const out = {};
for (const e of g.escenas) {
  const file = `${dirVoz}/${e.id}.mp3`;
  if (KEY && el?.voice_id) await eleven(e.texto, file, el);
  else execFileSync(py, ['-m', 'edge_tts', '--voice', g.voz || 'es-AR-TomasNeural', `--rate=${g.rate || '+12%'}`, '--text', e.texto, '--write-media', file]);
  const probe = execFileSync('npx', ['remotion', 'ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', file], {shell: true}).toString().trim();
  out[e.id] = {dur: parseFloat(probe), texto: e.texto};
  console.log(e.id, out[e.id].dur);
}
fs.writeFileSync(pre ? `src/voz-${pre}.json` : 'src/voz.json', JSON.stringify(out, null, 1));