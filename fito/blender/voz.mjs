// Voz con emoción (ElevenLabs v3, etiquetas de audio). Una pista por parte; mide duraciones y arma plan.json.
import fs from 'fs'; import { execSync } from 'child_process';
const g = JSON.parse(fs.readFileSync(process.argv[2], 'utf8')); const OUT = process.argv[3]; fs.mkdirSync(OUT, { recursive: true });
const KEY = process.env.ELEVENLABS_API_KEY; const plan = { ...g, partes: [] }; let t = 0.3;
for (const [i, p] of g.partes.entries()) {
  const r = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${g.voz_id}?output_format=mp3_44100_128`, {
    method: 'POST', headers: { 'xi-api-key': KEY, 'content-type': 'application/json' },
    body: JSON.stringify({ text: p.voz, model_id: process.env.MODELO || 'eleven_v3', voice_settings: { stability: 0.5 } }) });
  if (!r.ok) throw new Error('voz ' + r.status + ' ' + await r.text());
  const f = `${OUT}/v${i}.mp3`; fs.writeFileSync(f, Buffer.from(await r.arrayBuffer()));
  const d = parseFloat(execSync(`ffprobe -v error -show_entries format=duration -of csv=p=0 ${f}`).toString());
  plan.partes.push({ ...p, archivo: `v${i}.mp3`, de: t, a: t + d }); t += d + 0.25;
}
plan.dur = t + 0.6; plan.cuadros = Math.ceil(plan.dur * 30);
fs.writeFileSync(`${OUT}/plan.json`, JSON.stringify(plan, null, 1)); console.log('dur', plan.dur, 'cuadros', plan.cuadros);
