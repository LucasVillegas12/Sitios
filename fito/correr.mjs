// Fito 2: corre en GitHub Actions. Sincroniza las fichas con la app y responde los chats de cada agente.
// Uso: node fito/correr.mjs [chat|sync]
import fs from 'node:fs';
import { spawnSync, execSync } from 'node:child_process';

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
    const ok = /^(videos|ideas)\//.test(d.path) || (d.path.startsWith('agentes/') && ids.has(d.path.slice(8))) || (d.path.startsWith('chat/') && ids.has(d.data.agente));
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

function claude(prompt, edita = false) {
  const r = spawnSync('claude', ['-p', prompt, '--permission-mode', 'acceptEdits', '--allowedTools', edita ? 'Read,Edit,Write,Glob,Grep,WebSearch' : 'Read,Glob,Grep,WebSearch', '--output-format', 'text'],
    { encoding: 'utf8', timeout: 10 * 60 * 1000 });
  return (r.stdout || '').trim();
}
const json = t => { const a = t.indexOf('{') < 0 ? t.indexOf('[') : Math.min(...['{', '['].map(c => t.indexOf(c)).filter(i => i >= 0)); return JSON.parse(t.slice(a, Math.max(t.lastIndexOf('}'), t.lastIndexOf(']')) + 1)); };
const NICHOS = ['fitcuenta', 'historias', 'psicologia'];
const estadoAg = (id, estado) => api('PATCH', `/api/doc/agentes/${id}`, { estado });

// Parte 3: el Buscador propone 3 ideas por nicho para que Lucas las apruebe.
async function ideas(soloNicho) {
  await estadoAg('buscador', 'Buscando ideas');
  for (const n of soloNicho ? [soloNicho] : NICHOS) {
    try {
      const out = claude(`Sos el Buscador de temas. Leé fito/agentes/buscador/ (ficha y lecciones) y fito/nichos/${n}.md.
Proponé 3 ideas de videos cortos para el nicho "${n}" que llamen la atención y retengan. Podés buscar en la web qué está funcionando.
Respondé SOLO un JSON: [{"titulo": "...", "gancho": "frase de los primeros 3 segundos", "angulo": "de qué va y por qué engancha"}]`);
      for (const [k, i] of json(out).slice(0, 3).entries()) {
        const id = `${new Date().toISOString().slice(0, 10)}-${n}-${Date.now().toString(36)}${k}`;
        await api('PUT', `/api/doc/ideas/${id}`, { ...i, nicho: n, estado: 'propuesta', t: Date.now() });
      }
    } catch (e) { console.log('ideas', n, e.message); }
  }
  await estadoAg('buscador', 'Esperando');
}

// Tip 2: resumen de los últimos videos para no repetir formato (regla de YouTube contra contenido "de plantilla").
function recientes(n = 10) {
  return fs.readdirSync('fito/videos').filter(f => f.endsWith('.json')).sort().slice(-n).map(f => {
    const g = JSON.parse(leer('fito/videos/' + f));
    return { titulo: g.titulo, nicho: g.nicho, color: g.color, musica: g.musica, gancho: g.partes?.[0]?.voz, escenas: (g.partes || []).map(p => p.tipo || p.escena).join('>') };
  });
}

function vozPara(nicho) {
  const v = JSON.parse(leer('fito/voces.json'));
  if (v.fija[nicho]) return v.fija[nicho];
  const hechos = fs.readdirSync('fito/videos').filter(f => f.endsWith('.json')).map(f => JSON.parse(leer('fito/videos/' + f))).filter(g => g.nicho === nicho).length;
  return v.prueba[hechos % v.prueba.length];
}

// Partes 4 y 5: por cada idea aprobada, Guionista + Verificador/Revisor escriben el guion y la fábrica arma el video.
async function videos() {
  const { docs } = await api('GET', '/api/all?desde=0');
  const aprob = docs.filter(d => d.path.startsWith('ideas/') && d.data.estado === 'aprobada');
  if (aprob.length) execSync('npm install --no-audit --no-fund --loglevel=error', { cwd: 'fito/fabrica', stdio: 'inherit' });
  for (const { path, data: i } of aprob) {
    const id = path.slice(6), voz = vozPara(i.nicho), archivo = `fito/videos/${id}.json`;
    try {
      await api('PATCH', '/api/doc/' + path, { estado: 'en producción' });
      await estadoAg('guionista', `Escribiendo "${i.titulo}"`);
      const ej = leer('fito/videos/2026-12-08-zeigarnik-v3.json');
      const prev = JSON.stringify(recientes(), null, 1);
      const variar = `Últimos videos hechos (NO repetir): ${prev}
Este video tiene que verse distinto: otro tipo de gancho, otra secuencia de escenas, otro color y otra música que los anteriores.`;
      const g = json(claude(`Sos el Guionista. Leé fito/agentes/guionista/ (ficha y lecciones), fito/agentes/verificador/ficha.md y fito/nichos/${i.nicho}.md.
Escribí el guion de este video: título "${i.titulo}", gancho "${i.gancho}", ángulo: ${i.angulo}.
Verificá cada dato con una fuente seria (podés buscar en la web). Si un dato no tiene fuente, no lo uses.
Leé también fito/agentes/arte/ficha.md (tipos de escena). Respondé SOLO un JSON con el mismo formato que este ejemplo (cada parte: voz, tipo de escena y sus datos, clave; 6 a 8 partes; unos 30 segundos; la primera y la última con "frase"; final en loop). El ejemplo es solo de formato, no copies su estructura.
${variar}
${ej}`));
      await estadoAg('guionista', 'Esperando'); await estadoAg('revisor', `Revisando "${i.titulo}"`);
      const rev = json(claude(`Sos el Revisor. Leé fito/agentes/revisor/ y fito/agentes/guionista/ficha.md. Revisá este guion: gancho en los primeros 3 segundos, frases cortas, datos con fuente, sin cierre que invite al sitio, 30 a 45 segundos.
Revisá también el parecido: si la secuencia de escenas, el tipo de gancho, el color o la música se parecen a alguno de estos, cambialos.
${variar}
Si hay que corregir, corregilo vos. Respondé SOLO el JSON final del guion, mismo formato:
${JSON.stringify(g)}`));
      await estadoAg('revisor', 'Esperando');
      Object.assign(rev, { id, nicho: i.nicho, voz: voz.nombre, voz_id: voz.id, color: rev.color || '#c6ff3d' });
      fs.writeFileSync(archivo, JSON.stringify(rev, null, 1));
      await estadoAg('voz', `Grabando con ${voz.nombre}`); await estadoAg('editor', `Armando "${i.titulo}"`);
      execSync(`node fito/fabrica/hacer.mjs ${archivo}`, { stdio: 'inherit' });
      await api('PATCH', '/api/doc/' + path, { estado: 'hecha' });
    } catch (e) {
      console.log('video', id, e.message);
      await api('PATCH', '/api/doc/' + path, { estado: 'falló', motivo: String(e.message).slice(0, 200) });
    }
    for (const a of ['guionista', 'revisor', 'voz', 'editor']) await estadoAg(a, 'Esperando');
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
${a.id === 'director' ? 'Si Lucas te pide buscar ideas, escribí al final de tu respuesta [[IDEAS]] (o [[IDEAS:nicho]]). Si te pide hacer o producir videos, escribí [[VIDEOS]]: se hacen los videos de las ideas aprobadas.\n' : ''}Al final respondé a Lucas en español rioplatense, simple, de 1 a 3 oraciones, diciendo qué entendiste y qué cambiaste. Solo ese texto, sin títulos.`;
  const r = spawnSync('claude', ['-p', prompt, '--permission-mode', 'acceptEdits', '--allowedTools', 'Read,Edit,Write,Glob,Grep', '--output-format', 'text'],
    { encoding: 'utf8', timeout: 8 * 60 * 1000 });
  // Un agente solo toca su carpeta: se descarta cualquier otro cambio.
  spawnSync('bash', ['-c', `git diff --name-only | grep -v '^${DIR}/${a.id}/' | xargs -r git checkout --`]);
  return (r.stdout || '').trim() || 'No pude responder esta vez. Probá de nuevo en un rato.';
}

const acciones = [];
async function chat() {
  const { docs } = await api('GET', '/api/all?desde=0');
  const pend = docs.filter(d => d.path.startsWith('chat/') && d.data.rol === 'u' && !d.data.respondido).sort((x, y) => x.t - y.t);
  const ag = Object.fromEntries(equipo().map(a => [a.id, a]));
  for (const { path, data } of pend) {
    const a = ag[data.agente];
    if (!a) { await api('PATCH', '/api/doc/' + path, { respondido: true }); continue; }
    await api('PATCH', `/api/doc/agentes/${a.id}`, { estado: 'Pensando tu pedido' });
    let texto = pensar(a, data.texto);
    const acc = [...texto.matchAll(/\[\[(IDEAS|VIDEOS)(?::(\w+))?\]\]/g)];
    texto = texto.replace(/\[\[[^\]]+\]\]/g, '').trim();
    acciones.push(...acc.map(m => [m[1], m[2]]));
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
for (const [q, n] of acciones) { if (q === 'IDEAS') await ideas(NICHOS.includes(n) ? n : null); else motivo === 'video' || await videos(); }
if (motivo === 'ideas') await ideas();
if (motivo === 'video' || motivo === 'noche') { await estadoAg('director', 'Coordinando la noche'); await videos(); await estadoAg('director', 'Esperando'); }
await sync();
