// Fito in the cloud: app + database (D1) + videos (KV) + trigger to GitHub Actions.
import APP from './app.html';

const enc = new TextEncoder();
async function sha(s) {
  const b = await crypto.subtle.digest('SHA-256', enc.encode(s));
  return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
}
const json = (o, st = 200) => new Response(JSON.stringify(o), { status: st, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' } });
const okPath = p => /^[a-z]+\/[A-Za-z0-9._-]{1,120}$/.test(p);

async function getConf(env, k) { const r = await env.DB.prepare('SELECT v FROM conf WHERE k=?').bind(k).first(); return r && r.v; }
async function setConf(env, k, v) { await env.DB.prepare('INSERT INTO conf(k,v) VALUES(?,?) ON CONFLICT(k) DO UPDATE SET v=excluded.v').bind(k, v).run(); }

async function sesion(req, env) {
  const c = (req.headers.get('cookie') || '').match(/fito=([a-f0-9]{64})/);
  if (!c) return false;
  return (await getConf(env, 'ses:' + c[1])) === '1';
}
function agente(req, env) { return env.AGENT_KEY && req.headers.get('authorization') === 'Bearer ' + env.AGENT_KEY; }

async function despertar(env, motivo, extra = {}) {
  // Avoid repeated triggers: at most one every 45 s (the workflow queues runs in its concurrency group)
  const ult = +(await getConf(env, 'despertado') || 0);
  if (Date.now() - ult < 45000) return 'ya';
  await setConf(env, 'despertado', String(Date.now()));
  const r = await fetch(`https://api.github.com/repos/${env.GH_REPO}/dispatches`, {
    method: 'POST',
    headers: { authorization: 'Bearer ' + String(env.GH_TOKEN || '').trim(), accept: 'application/vnd.github+json', 'user-agent': 'fito-nube', 'content-type': 'application/json' },
    body: JSON.stringify({ event_type: 'fito', client_payload: { motivo, ...extra } }),
  });
  return r.ok ? 'ok' : 'error ' + r.status;
}

// Instant reply: Fito answers in seconds with Workers AI and decides whether to wake the team (GitHub)
async function leerDoc(env, p) { const r = await env.DB.prepare('SELECT data FROM docs WHERE path=?').bind(p).first(); return r ? JSON.parse(r.data) : null; }
async function responder(env, msg) {
  const [actual, plan, control] = await Promise.all(['estado/actual', 'estado/plan', 'estado/control'].map(p => leerDoc(env, p)));
  const { results: ag } = await env.DB.prepare("SELECT data FROM docs WHERE path LIKE 'agentes/%'").all();
  const { results: vi } = await env.DB.prepare("SELECT path,data FROM docs WHERE path LIKE 'videos/%' ORDER BY t DESC LIMIT 8").all();
  const { results: ch } = await env.DB.prepare("SELECT data FROM docs WHERE path LIKE 'chat/%' ORDER BY t DESC LIMIT 12").all();
  const equipo = ag.map(r => JSON.parse(r.data)).map(a => `${a.nombre}: ${a.estado || ''} · ${a.haciendo || a.ultimo || ''}`).join('\n');
  const videos = vi.map(r => JSON.parse(r.data)).map(v => `${v.titulo} (${v.cuenta}, ${v.estado}${v.nota ? ', ' + v.nota : ''})`).join('\n');
  const hist = ch.map(r => JSON.parse(r.data)).reverse().filter(m => m.rol === 'u' || m.rol === 'a').map(m => ({ role: m.rol === 'u' ? 'user' : 'assistant', content: String(m.texto).slice(0, 600) }));
  const sys = `Sos Fito, el agente de Lucas (Argentina) que maneja un equipo de agentes: Espía (investiga lo viral), Guionista, Editor de video (voz de Fernando), Revisor, Social (textos para publicar), Analista (métricas) y Constructor (sitios de herramientas como FitCuenta). Cuentas: Guita fácil (finanzas, IG/TikTok/YouTube @guitafacil.oficial) y FitCuenta. Hablás en español rioplatense, cálido y MUY breve (1 a 3 oraciones), sin emojis. Nunca inventes resultados: usá solo estos datos.
Estado: ${JSON.stringify(actual || {}).slice(0, 600)}
Control: corriendo=${!!(control && control.corriendo)}
Plan: ${plan ? (plan.fecha + ' · ' + (plan.pasos || []).map(p => p.agente + (p.hecho ? ' ✓' : ' …')).join(', ') + (plan.pendientes ? ' · pendientes: ' + plan.pendientes.join(' | ') : '')).slice(0, 900) : 'sin plan'}
Equipo:
${equipo.slice(0, 1200)}
Videos:
${videos.slice(0, 900)}
Respondé SOLO un JSON: {"texto": "<respuesta para Lucas>", "trabajar": true|false, "tarea": "<si trabajar: qué hay que hacer, claro y concreto>"}. trabajar=true si Lucas pide hacer, crear, cambiar, investigar, arrancar o publicar algo (el equipo lo hace en la nube y tarda minutos: decile que arrancás ya). trabajar=false si solo pregunta o charla. Para publicar en redes, Lucas tiene que confirmar explícitamente.`;
  let out = null;
  try {
    const r = await env.AI.run('@cf/meta/llama-3.3-70b-instruct-fp8-fast', { messages: [{ role: 'system', content: sys }, ...hist.slice(-10)], max_tokens: 400, response_format: { type: 'json_object' } });
    const raw = typeof r.response === 'string' ? r.response : JSON.stringify(r.response);
    out = JSON.parse(raw.slice(raw.indexOf('{'), raw.lastIndexOf('}') + 1));
  } catch (e) { out = null; }
  if (!out || !out.texto) out = { texto: 'Te leí. Lo paso al equipo y arranco.', trabajar: true, tarea: msg.texto };
  const t = Date.now();
  await putDoc(env, 'chat/a' + t, { id: 'a' + t, rol: 'a', texto: String(out.texto).slice(0, 1200), t });
  await putDoc(env, 'chat/' + msg.id, { ...msg, respondido: true, pedido: !!out.trabajar, hecho: !out.trabajar });
  if (out.trabajar) {
    await putDoc(env, 'estado/control', { ...(control || {}), iniciar: true, t });
    return despertar(env, 'chat', { tarea: String(out.tarea || msg.texto).slice(0, 1500) });
  }
  return 'charla';
}

async function putDoc(env, path, data) {
  await env.DB.prepare('INSERT INTO docs(path,data,t) VALUES(?,?,?) ON CONFLICT(path) DO UPDATE SET data=excluded.data,t=excluded.t').bind(path, JSON.stringify(data), Date.now()).run();
}

const LOGIN = (msg, primera) => `<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Fito</title>
<style>body{margin:0;min-height:100dvh;display:grid;place-items:center;background:#f2f2f7;font:16px -apple-system,Segoe UI,Roboto,sans-serif}form{background:#fff;padding:28px;border-radius:22px;width:min(340px,90vw);display:grid;gap:12px}h1{margin:0;font-size:28px}p{margin:0;color:#6e6e73;font-size:14px}input{font:inherit;padding:12px 14px;border:1px solid #e5e5ea;border-radius:14px}button{font:inherit;font-weight:600;padding:12px;border:0;border-radius:14px;background:#0a84ff;color:#fff}.e{color:#ff453a}</style></head>
<body><form method="post" action="/entrar"><h1>Fito</h1><p>${primera ? 'Primera vez: elegí una clave para entrar a Fito (mínimo 8 caracteres).' : 'Escribí tu clave.'}</p>${msg ? `<p class="e">${msg}</p>` : ''}<input type="password" name="clave" autocomplete="${primera ? 'new-password' : 'current-password'}" required minlength="8" autofocus><button>Entrar</button></form></body></html>`;
const html = (s, st = 200, h = {}) => new Response(s, { status: st, headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store', ...h } });

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    const p = url.pathname;

    if (p === '/entrar' && req.method === 'POST') {
      const f = await req.formData();
      const clave = String(f.get('clave') || '');
      const sal = (await getConf(env, 'sal')) || crypto.randomUUID();
      const guardada = await getConf(env, 'clave');
      if (!guardada) {
        if (clave.length < 8) return html(LOGIN('Mínimo 8 caracteres.', true));
        await setConf(env, 'sal', sal); await setConf(env, 'clave', await sha(sal + clave));
      } else if ((await sha(sal + clave)) !== guardada) {
        await new Promise(r => setTimeout(r, 800));
        return html(LOGIN('Clave incorrecta.', false), 401);
      }
      const tok = await sha(crypto.randomUUID() + Date.now());
      await setConf(env, 'ses:' + tok, '1');
      return new Response(null, { status: 303, headers: { location: '/', 'set-cookie': `fito=${tok}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=31536000` } });
    }

    const yo = await sesion(req, env);
    const bot = agente(req, env);

    if (p === '/' || p === '/index.html') {
      if (!yo) return html(LOGIN('', !(await getConf(env, 'clave'))));
      return html(APP);
    }

    // Videos and files (KV)
    if (p.startsWith('/_blob/')) {
      if (!yo && !bot) return new Response('no', { status: 401 });
      const k = p.slice(7);
      if (req.method === 'PUT' && bot) {
        await env.BLOBS.put(k, req.body, { metadata: { type: req.headers.get('content-type') || 'video/mp4' } });
        return json({ url: '/_blob/' + k });
      }
      const o = await env.BLOBS.getWithMetadata(k, { type: 'stream' });
      if (!o.value) return new Response('no', { status: 404 });
      return new Response(o.value, { headers: { 'content-type': o.metadata?.type || 'video/mp4', 'cache-control': 'private, max-age=86400' } });
    }

    if (!p.startsWith('/api/')) return new Response('no', { status: 404 });
    if (!yo && !bot) return json({ error: 'sin sesión' }, 401);

    if (p === '/api/all' && req.method === 'GET') {
      const desde = +(url.searchParams.get('desde') || 0);
      const { results } = await env.DB.prepare('SELECT path,data,t FROM docs WHERE t>? ORDER BY t').bind(desde).all();
      return json({ docs: results.map(r => ({ path: r.path, data: JSON.parse(r.data), t: r.t })), ahora: Date.now() });
    }

    const m = p.match(/^\/api\/doc\/(.+)$/);
    if (m) {
      const path = decodeURIComponent(m[1]);
      if (!okPath(path)) return json({ error: 'ruta' }, 400);
      if (req.method === 'GET') {
        const r = await env.DB.prepare('SELECT data,t FROM docs WHERE path=?').bind(path).first();
        return json(r ? { data: JSON.parse(r.data), t: r.t } : { data: null });
      }
      if (req.method === 'PUT' || req.method === 'PATCH') {
        let data = await req.json();
        if (req.method === 'PATCH') {
          const r = await env.DB.prepare('SELECT data FROM docs WHERE path=?').bind(path).first();
          data = { ...(r ? JSON.parse(r.data) : {}), ...data };
        }
        await putDoc(env, path, data);
        let desperto = null;
        // From the app: a new message from Lucas or "iniciar" wakes Fito up straight away
        if (yo && !bot) {
          if (path.startsWith('chat/') && data.rol === 'u' && !data.respondido) desperto = await responder(env, data);
          if (path === 'estado/control' && data.iniciar && !data.corriendo) desperto = await despertar(env, 'iniciar');
        }
        return json({ ok: true, desperto });
      }
      if (req.method === 'DELETE' && bot) { await env.DB.prepare('DELETE FROM docs WHERE path=?').bind(path).run(); return json({ ok: true }); }
    }
    return json({ error: 'no' }, 404);
  },

  // Night shift: the cron (02:00 UTC = 23:00 in Argentina) wakes Fito up
  async scheduled(ev, env) {
    const c = await env.DB.prepare('SELECT data FROM docs WHERE path=?').bind('estado/control').first();
    const ctrl = c ? JSON.parse(c.data) : {};
    if (ctrl.activo === false) return;
    await setConf(env, 'despertado', '0');
    await despertar(env, 'noche');
  },
};
