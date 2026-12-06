// Genera la voz de cada escena con edge-tts y guarda duraciones en src/voz.json.
// Uso: node voz.mjs <guion.json>   (guion: {voz, rate, escenas:[{id, texto}]})
import fs from 'fs';
import {execFileSync} from 'child_process';
const g = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const py = process.env.FITO_PY || `${process.env.LOCALAPPDATA}\\Programs\\Python\\Python312\\python.exe`;
fs.mkdirSync('public/voz', {recursive: true});
const out = {};
for (const e of g.escenas) {
  const file = `public/voz/${e.id}.mp3`;
  execFileSync(py, ['-m', 'edge_tts', '--voice', g.voz || 'es-AR-TomasNeural', `--rate=${g.rate || '+12%'}`, '--text', e.texto, '--write-media', file]);
  const probe = execFileSync('npx', ['remotion', 'ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', file], {shell: true}).toString().trim();
  out[e.id] = {dur: parseFloat(probe), texto: e.texto};
  console.log(e.id, out[e.id].dur);
}
fs.writeFileSync('src/voz.json', JSON.stringify(out, null, 1));
