// Fito 2: corre en GitHub Actions. Sincroniza las fichas con la app y responde los chats de cada agente.
// Uso: node fito/correr.mjs [chat|sync]
import fs from 'node:fs';
import { spawnSync } from 'node:child_process';

const URL_ = process.env.FITO_URL, KEY = process.env.FITO_KEY;
const DIR = 'fito/agentes';

async function api(m, p, b) {
  const r = await fetch(URL_ + p, { method: m, headers: { authorization: 'Bearer ' + KEY, 'content-type': 'application/json' }, body: b ? JSON.stringify(b) : undefined });
  if (!r.ok) throw new Error(`${m} ${p}: ${r.status}`);
  return r.json();
}
const leer = f => (fs.existsSync(f) ? fs.readFileSync(f, 'utf8') : '');
const equipo = () => JSON.parse(leer(`${DIR}/equipo.json`)).agentes;

// Borra lo que quedó del Fito viejo en la base: todo lo que no sea un agente actual o un chat con agente.
async function limpiar() {
  const ids = new Set(equipo().map(a => a.id));
  const { docs } = await api('GET', '/api/all?desde=0');
  for (const d of docs) {
    const ok = (d.path.startsWith('agentes/') && ids.has(d.path.slice(8))) || (d.path.startsWith('chat/') && ids.has(d.data.agente));
    if (!ok) await api('DELETE', '/api/doc/' + d.path);
  }
}

async function sync(extra = {}) {
  for (const a of equipo()) {
    const d = `${DIR}/${a.id}`;
    await api('PATCH', `/api/doc/agentes/${a.id}`, {
      ...a, ficha: leer(`${d}/ficha.md`), lecciones: leer(`${d}/lecciones.md`), ejemplos: leer(`${d}/ejemplos.md`),
      ...(extra[a.id] || {}),
    });
  }
}

function pensar(a, texto) {
  const prompt = `Sos ${a.nombre}, un agente del equipo de videos cortos de Lucas (Argentina).
Tus archivos están en ${DIR}/${a.id}/: ficha.md (quién sos y tus reglas), lecciones.md (lo aprendido) y ejemplos.md.
Los nichos están en fito/nichos/. Leé tus archivos antes de responder.

Lucas te escribe:
"""${texto}"""

Si te pide cambiar cómo trabajás, actualizá tu ficha.md (reglas claras y cortas) o lecciones.md. Solo podés editar archivos de tu carpeta.
Si necesitás datos que todavía no existen (por ejemplo métricas de videos publicados), decilo y anotá en tu ficha qué vas a hacer cuando los tengas.
Al final respondé a Lucas en español rioplatense, simple, de 1 a 3 oraciones, diciendo qué entendiste y qué cambiaste. Solo ese texto, sin títulos.`;
  const r = spawnSync('claude', ['-p', prompt, '--permission-mode', 'acceptEdits', '--allowedTools', 'Read,Edit,Write,Glob,Grep', '--output-format', 'text'],
    { encoding: 'utf8', timeout: 8 * 60 * 1000 });
  // Un agente solo toca su carpeta: se descarta cualquier otro cambio.
  spawnSync('bash', ['-c', `git diff --name-only | grep -v '^${DIR}/${a.id}/' | xargs -r git checkout --`]);
  return (r.stdout || '').trim() || 'No pude responder esta vez. Probá de nuevo en un rato.';
}

async function chat() {
  const { docs } = await api('GET', '/api/all?desde=0');
  const pend = docs.filter(d => d.path.startsWith('chat/') && d.data.rol === 'u' && !d.data.respondido).sort((x, y) => x.t - y.t);
  const ag = Object.fromEntries(equipo().map(a => [a.id, a]));
  for (const { path, data } of pend) {
    const a = ag[data.agente];
    if (!a) { await api('PATCH', '/api/doc/' + path, { respondido: true }); continue; }
    await api('PATCH', `/api/doc/agentes/${a.id}`, { estado: 'Pensando tu pedido' });
    const texto = pensar(a, data.texto);
    const t = Date.now();
    await api('PUT', `/api/doc/chat/${a.id}.a${t}`, { rol: 'a', agente: a.id, texto: texto.slice(0, 2000), t });
    await api('PATCH', '/api/doc/' + path, { respondido: true });
    await api('PATCH', `/api/doc/agentes/${a.id}`, { estado: 'Esperando' });
  }
}

if (!URL_ || !KEY) throw new Error('Faltan FITO_URL / FITO_KEY');
const motivo = process.argv[2] || 'sync';
await limpiar();
if (motivo === 'chat') await chat();
await sync();
