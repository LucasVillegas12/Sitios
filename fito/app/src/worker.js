// Fito 2: dashboard + base de datos (D1) + videos (KV) + aviso a GitHub Actions.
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

async function leerDoc(env, p) { const r = await env.DB.prepare('SELECT data FROM docs WHERE path=?').bind(p).first(); return r ? JSON.parse(r.data) : null; }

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
          if (path.startsWith('ideas/') && data.estado === 'aprobada') { await setConf(env, 'despertado', '0'); desperto = await despertar(env, 'video'); }
          if (path.startsWith('chat/') && data.rol === 'u' && !data.respondido) {
            const a = await leerDoc(env, 'agentes/' + data.agente);
            if (a) await putDoc(env, 'agentes/' + data.agente, { ...a, estado: 'Leyó tu mensaje' });
            await setConf(env, 'despertado', '0');
            desperto = await despertar(env, 'chat');
          }
        }
        return json({ ok: true, desperto });
      }
      if (req.method === 'DELETE' && bot) { await env.DB.prepare('DELETE FROM docs WHERE path=?').bind(path).run(); return json({ ok: true }); }
    }
    return json({ error: 'no' }, 404);
  }
};
