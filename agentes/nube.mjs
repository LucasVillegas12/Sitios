// Runs Fito's team in GitHub Actions and keeps the app (fito-nube) up to date.
// Use: node agentes/nube.mjs <motivo>   (motivo: chat | iniciar | noche | manual)
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const URL_ = process.env.FITO_URL, KEY = process.env.FITO_KEY;
const motivo = process.argv[2] || 'manual';
const RAIZ = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Z]:)/, '$1')), '..');
const SAL = path.join(RAIZ, 'agentes', 'salida');
const TOPE_MIN = +(process.env.FITO_TOPE_MIN || 1700); // monthly GitHub minutes we allow ourselves (free plan: 2000)
const t0 = Date.now();

const api = async (m, p, b) => {
  const r = await fetch(URL_ + p, { method: m, headers: { authorization: 'Bearer ' + KEY, 'content-type': 'application/json' }, body: b ? JSON.stringify(b) : undefined });
  if (!r.ok) throw new Error(m + ' ' + p + ' → ' + r.status);
  return r.json();
};
const get = async p => (await api('GET', '/api/doc/' + encodeURIComponent(p))).data;
const patch = (p, d) => api('PATCH', '/api/doc/' + encodeURIComponent(p), d);
const put = (p, d) => api('PUT', '/api/doc/' + encodeURIComponent(p), d);
const log = (...a) => console.log(new Date().toISOString().slice(11, 19), ...a);
const decir = (texto, extra = {}) => put('chat/a' + Date.now(), { id: 'a' + Date.now(), rol: 'a', texto, t: Date.now(), ...extra });

// ---------- sync from files to the app ----------
const marcas = new Map();
function cambiados() {
  if (!fs.existsSync(SAL)) return [];
  return fs.readdirSync(SAL).filter(f => f.endsWith('.json')).filter(f => {
    const m = fs.statSync(path.join(SAL, f)).mtimeMs;
    if (marcas.get(f) === m) return false; marcas.set(f, m); return true;
  });
}
const leer = f => { try { return JSON.parse(fs.readFileSync(f, 'utf8')); } catch { return null; } };
function contarLecciones(id) {
  const f = path.join(RAIZ, 'agentes', 'lecciones', id + '.md');
  return fs.existsSync(f) ? fs.readFileSync(f, 'utf8').split('\n').filter(l => l.startsWith('- ')).length : 0;
}
async function subirVideo(archivo) {
  const nombre = path.basename(archivo).replace(/[^A-Za-z0-9._-]/g, '-');
  const k = Date.now().toString(36) + '-' + nombre;
  const r = await fetch(URL_ + '/_blob/' + k, { method: 'PUT', headers: { authorization: 'Bearer ' + KEY, 'content-type': 'video/mp4' }, body: fs.readFileSync(archivo) });
  if (!r.ok) throw new Error('subida ' + r.status);
  return (await r.json()).url;
}
async function sync() {
  for (const f of cambiados()) {
    const d = leer(path.join(SAL, f)); if (!d) continue;
    const id = f.replace(/\.json$/, '');
    try {
      if (id === 'plan') await put('estado/plan', d);
      else if (id === 'respuesta') continue;
      else if (id.startsWith('video-')) {
        const vid = id.slice(6);
        if (d.archivo && fs.existsSync(path.join(RAIZ, d.archivo)) && !d.url) {
          d.url = await subirVideo(path.join(RAIZ, d.archivo));
          fs.writeFileSync(path.join(SAL, f), JSON.stringify(d, null, 1)); marcas.set(f, fs.statSync(path.join(SAL, f)).mtimeMs);
        }
        await patch('videos/' + vid, { ...d, t: d.t || Date.now() });
      } else await patch('agentes/' + id, { ...d, lecciones: contarLecciones(id), t: Date.now() });
    } catch (e) { log('sync', f, e.message); }
  }
}

// ---------- agents ----------
const HERR = 'Read,Write,Edit,Glob,Grep,WebSearch,WebFetch,Bash(git:*),Bash(npm:*),Bash(npx:*),Bash(node:*),Bash(ffmpeg:*),Bash(ffprobe:*),Bash(ls:*),Bash(mkdir:*),Bash(cp:*),Bash(mv:*),Bash(curl:*),Bash(wget:*),Bash(python3:*),Bash(pdftotext:*),Bash(cat:*),Bash(head:*),Bash(tail:*),Bash(grep:*),Bash(jq:*)';
const BASE = `Trabajás en ${RAIZ} (una máquina Linux de GitHub Actions, sin pantalla). Seguí al pie de la letra el protocolo común de agentes/README.md: al empezar leé tus lecciones (agentes/lecciones/<tu id>.md) y aplicalas; mantené tu estado en agentes/salida/<tu id>.json (campos estado, haciendo, ultimo, leccion); al terminar escribí tus lecciones nuevas.
Reglas de la nube: NO hagas git push (el sistema guarda todo al final). La clave de voz está en la variable ELEVENLABS_API_KEY: nunca la escribas en archivos ni logs; si falta, frená y dejá estado "error". Para renderizar con Remotion acá usá --gl=swangle (no angle). Cada video terminado: dejá agentes/salida/video-<id>.json con titulo, cuenta, estado ("borrador"|"aprobado"|"devuelto"), duracion y archivo (ruta relativa al .mp4); el sistema lo sube a la app. Nada se publica en redes sin OK de Lucas.`;

function correr(id, tarea, minutos = 45) {
  log('▶', id);
  const ef = ['video', 'revisor', 'guionista'].includes(id) ? ['--effort', 'high'] : [];
  const r = spawnSync('claude', ['-p', BASE + '\n' + tarea, ...ef, '--permission-mode', 'acceptEdits', '--allowedTools', HERR, '--output-format', 'text'],
    { cwd: RAIZ, stdio: ['ignore', 'inherit', 'inherit'], timeout: minutos * 60000, env: process.env });
  if (r.error) log('✖', id, r.error.code === 'ETIMEDOUT' ? `cortado a los ${minutos} min` : r.error.message);
  return !r.error && r.status === 0;
}
const TAREA = {
  fito: 'Sos Fito (rol en agentes/roles/fito.md). Armá y APROBÁ vos el plan de esta noche en agentes/salida/plan.json. Incluí "pasos": [{"agente","tarea","hecho":false}] para la app.',
  espia: "Sos el agente 'espia' (rol en agentes/roles/espia.md). Hacé tu parte del plan (agentes/salida/plan.json) y marcá tu paso como hecho.",
  guionista: "Sos el agente 'guionista' (rol en agentes/roles/guionista.md). Hacé tu parte del plan (agentes/salida/plan.json) y marcá tu paso como hecho.",
  video: "Sos el agente 'video' (rol en agentes/roles/video.md). Hacé tu parte del plan (agentes/salida/plan.json) y marcá tu paso como hecho. Máximo 2 rondas de autoevaluación por reel.",
  revisor: "Sos el agente 'revisor' (rol en agentes/roles/revisor.md). Revisá los reels de hoy, actualizá el estado de cada agentes/salida/video-<id>.json y marcá tu paso como hecho.",
  social: "Sos el agente 'social' (rol en agentes/roles/social.md). Hacé tu parte del plan y marcá tu paso como hecho.",
};
const MIN = { fito: 15, espia: 30, guionista: 30, video: 150, revisor: 30, social: 15, analista: 30, sitios: 60 };

async function parar() { const c = (await get('estado/control')) || {}; return c.parar === true; }
async function minutosMes() {
  const mes = new Date().toISOString().slice(0, 7);
  const m = (await get('estado/minutos')) || {};
  return m.mes === mes ? m.min || 0 : 0;
}

async function main() {
  if (!URL_ || !KEY) throw new Error('Faltan FITO_URL / FITO_KEY');
  const usados = await minutosMes();
  await patch('estado/control', { iniciar: false, corriendo: true, t: Date.now() });
  await patch('estado/actual', { estado: 'trabajando', dice: motivo === 'noche' ? 'Arranco el turno de la noche.' : 'Me despertaste: estoy en eso.', t: Date.now() });
  cambiados(); // takes the files already present as the baseline

  let equipo = [];
  if (motivo === 'noche') equipo = ['fito', 'espia', 'guionista', 'video', 'revisor', 'social'];
  else {
    // Fito reads Lucas' pending messages, answers and decides who works
    const pend = (await api('GET', '/api/all?desde=0')).docs.filter(d => d.path.startsWith('chat/') && d.data.rol === 'u' && !d.data.respondido).map(d => d.data).sort((a, b) => a.t - b.t);
    const tareaApp = (process.env.FITO_TAREA || '').trim();
    const ctx = (tareaApp ? 'PEDIDO (ya le contestaste en el chat que arrancás): ' + tareaApp + '\n' : '') + (pend.map(m => '- ' + m.texto).join('\n') || (tareaApp ? '' : '(sin mensajes nuevos: te despertaron con el botón iniciar)'));
    try { fs.unlinkSync(path.join(SAL, 'respuesta.json')); } catch {}
    correr('fito', `Sos Fito (rol en agentes/roles/fito.md). Lucas te escribió desde la app:\n${ctx}\n\nRespondele y decidí. Escribí agentes/salida/respuesta.json con {"texto": "<tu respuesta, español rioplatense, 2 a 4 oraciones, sin emojis>", "opciones": [hasta 3 respuestas cortas opcionales], "correr": [ids de agentes a poner a trabajar en orden, de: espia, guionista, video, revisor, social, analista, sitios; vacío si alcanza con responder], "tarea": "<qué tienen que hacer, si corresponde>"}. Si la tarea es chica (una pregunta, un cambio de texto), hacela vos mismo ahora. Si pide armar videos sin guion, incluí guionista, video y revisor. Si actualizás el plan, usá agentes/salida/plan.json.`, MIN.fito);
    const resp = leer(path.join(SAL, 'respuesta.json')) || { texto: 'Recibí tu mensaje pero no pude armar la respuesta. Lo vuelvo a intentar en la próxima vuelta.' };
    await decir(resp.texto, Array.isArray(resp.opciones) && resp.opciones.length ? { opciones: resp.opciones } : {});
    for (const m of pend) await patch('chat/' + m.id, { respondido: true, hecho: !(resp.correr || []).length });
    equipo = (resp.correr || []).filter(x => TAREA[x] || x === 'analista' || x === 'sitios');
    if (resp.tarea) for (const id of equipo) TAREA[id] = `Sos el agente '${id}' (rol en agentes/roles/${id}.md). Pedido de Lucas, vía Fito: ${resp.tarea}`;
    await sync();
  }

  for (const id of equipo) {
    if (await parar()) { await decir('Paré como me pediste. Lo hecho quedó guardado.'); await patch('estado/control', { parar: false }); break; }
    if (id === 'video' && usados > TOPE_MIN) { await decir(`Este mes ya usamos ${usados} minutos gratis de GitHub: no armo videos hasta el mes que viene para no cobrarte.`); continue; }
    await patch('agentes/' + id, { estado: 'trabajando', t: Date.now() });
    const tick = setInterval(() => sync().catch(() => {}), 30000);
    const ok = correr(id, TAREA[id] || `Sos el agente '${id}' (rol en agentes/roles/${id}.md). Hacé tu parte del plan.`, MIN[id] || 45);
    clearInterval(tick); await sync();
    const st = leer(path.join(SAL, id + '.json'));
    if (!ok || !st || st.estado === 'trabajando' || st.estado === 'error') {
      const entrego = st && (st.ultimo || st.haciendo) && st.estado !== 'error';
      await patch('agentes/' + id, { estado: ok || entrego ? 'listo' : 'error', t: Date.now() });
    }
  }
  if (motivo === 'noche' && equipo.length) {
    correr('fito', 'Sos Fito. Cerrá la noche: leé agentes/salida/*.json y agentes/revision/, escribí tus lecciones y dejá en agentes/salida/respuesta.json {"texto": "<resumen para Lucas: qué se hizo, qué quedó aprobado para publicar, qué falló>"}.', MIN.fito);
    const r = leer(path.join(SAL, 'respuesta.json')); if (r?.texto) await decir(r.texto);
  }
  // Close the requests from this run so the queue counter reflects reality
  try {
    const abiertos = (await api('GET', '/api/all?desde=0')).docs.filter(d => d.path.startsWith('chat/') && d.data.rol === 'u' && d.data.pedido && !d.data.hecho && d.data.respondido);
    for (const d of abiertos) await patch(d.path, { hecho: true });
  } catch (e) { log('cerrar pedidos', e.message); }
  await sync();
}

let fallo = null;
try { await main(); } catch (e) { fallo = e; log('ERROR', e.message); }
// Close always: status, minutes used, commit
try {
  const usados = await minutosMes();
  const mes = new Date().toISOString().slice(0, 7);
  await put('estado/minutos', { mes, min: usados + Math.ceil((Date.now() - t0) / 60000) + 3, t: Date.now() });
  await patch('estado/control', { corriendo: false, iniciar: false, t: Date.now() });
  await patch('estado/actual', { estado: 'durmiendo', ultima: new Date().toLocaleString('es-AR', { timeZone: 'America/Argentina/Buenos_Aires' }), t: Date.now() });
  if (fallo) await decir('Tuve un problema técnico en esta vuelta: ' + fallo.message.slice(0, 200));
} catch (e) { log('cierre', e.message); }
process.exit(fallo ? 1 : 0);
