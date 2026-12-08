import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig, interpolate, spring } from 'remotion';

// Plantilla v3 de Fito 2 (reglas de Lucas, 8/12):
// - mini escenas propias por tipo (barra, numero, lista, app, comparar, check), sin emojis genéricos
// - formato variado y cámara que se mueve
// - gancho y final: frase gigante SIN subtítulos
// - subtítulos: frase entera de una, avanzando por frase, solo palabras clave en color
// - música + whoosh
const F = '-apple-system, "SF Pro Display", "Inter", "Segoe UI", Roboto, sans-serif';
const caja = c => ({ background: 'rgba(20,24,33,.88)', border: `3px solid ${c}55`, borderRadius: 56, boxShadow: `0 50px 140px rgba(0,0,0,.6), 0 0 100px ${c}22` });

function Fondo({ color }) {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: 'radial-gradient(120% 80% at 50% 35%, #1a1f2b 0%, #07080b 70%)' }}>
      <AbsoluteFill style={{ opacity: 0.09, backgroundImage: `linear-gradient(${color}44 1px, transparent 1px), linear-gradient(90deg, ${color}44 1px, transparent 1px)`, backgroundSize: '90px 90px', transform: `translateY(${(f * 0.8) % 90}px)` }} />
    </AbsoluteFill>
  );
}

const sp = (f, fps, d = 13) => spring({ frame: f, fps, config: { damping: d } });

function Barra({ e, c, l, fps }) {
  const meta = e.valor ?? 99, v = Math.min(meta, interpolate(l, [0, fps * 1.2], [0, meta], { extrapolateRight: 'clamp' }));
  const trabado = l > fps * 1.2, tiembla = trabado ? Math.sin(l * 2.2) * 3 : 0;
  return (
    <div style={{ ...caja(c), width: 900, padding: 70 }}>
      <div style={{ fontSize: 44, color: '#9aa0aa', fontWeight: 700, marginBottom: 30 }}>{e.titulo || 'Cargando…'}</div>
      <div style={{ height: 70, borderRadius: 35, background: '#2a2f3a', overflow: 'hidden', transform: `translateX(${tiembla}px)` }}>
        <div style={{ width: `${v}%`, height: '100%', background: c, borderRadius: 35, boxShadow: `0 0 40px ${c}` }} />
      </div>
      <div style={{ fontSize: 160, fontWeight: 900, color: c, marginTop: 30, opacity: trabado && Math.floor(l / 8) % 2 ? 0.55 : 1 }}>{Math.round(v)}%</div>
    </div>
  );
}

function Numero({ e, c, l, fps }) {
  const s = sp(l, fps, 9);
  return (
    <div style={{ textAlign: 'center', transform: `scale(${0.5 + s * 0.5})`, opacity: s }}>
      <div style={{ fontSize: 340, fontWeight: 900, color: c, lineHeight: 0.9, textShadow: `0 0 120px ${c}66` }}>{e.valor}</div>
      {e.titulo && <div style={{ fontSize: 70, fontWeight: 800, color: '#fff', marginTop: 20 }}>{e.titulo}</div>}
    </div>
  );
}

function Lista({ e, c, l, fps }) {
  const items = e.items || [];
  return (
    <div style={{ ...caja(c), width: 860, padding: '60px 70px', background: '#f4efe3', border: 'none' }}>
      <div style={{ fontSize: 46, fontWeight: 800, color: '#6b5d45', marginBottom: 26 }}>{e.titulo || 'Pendientes'}</div>
      {items.map((it, k) => {
        const ap = sp(l - k * 8, fps), tacha = e.tachar ? interpolate(l, [fps * (1 + k * 0.5), fps * (1.4 + k * 0.5)], [0, 100], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) : 0;
        return (
          <div key={k} style={{ position: 'relative', fontSize: 62, fontWeight: 700, color: '#2b2418', padding: '18px 0', borderBottom: '2px dashed #d6ccb6', opacity: ap, transform: `translateX(${(1 - ap) * 60}px)` }}>
            {it}
            <div style={{ position: 'absolute', left: 0, top: '50%', height: 8, width: `${tacha}%`, background: '#e5484d', borderRadius: 4 }} />
          </div>
        );
      })}
    </div>
  );
}

function App({ e, c, l, fps }) {
  const cuenta = Math.max(0, (e.valor ?? 5) - Math.floor(l / fps));
  const s = sp(l, fps);
  return (
    <div style={{ width: 640, height: 1180, borderRadius: 90, background: '#000', border: '14px solid #2c2c2e', overflow: 'hidden', transform: `scale(${0.85 + s * 0.15}) rotate(${(1 - s) * -6}deg)`, boxShadow: '0 60px 160px rgba(0,0,0,.7)' }}>
      <div style={{ height: '62%', background: `linear-gradient(160deg, ${c}55, #11141b 70%)`, display: 'flex', alignItems: 'flex-end', padding: 40, fontSize: 56, fontWeight: 900, color: '#fff' }}>{e.titulo || 'Episodio 7'}</div>
      <div style={{ padding: 40 }}>
        <div style={{ fontSize: 40, color: '#9aa0aa', fontWeight: 700 }}>Siguiente episodio en</div>
        <div style={{ fontSize: 150, fontWeight: 900, color: c }}>{cuenta}</div>
        <div style={{ height: 14, borderRadius: 7, background: '#2a2f3a' }}><div style={{ width: `${Math.min(100, (l / fps / (e.valor ?? 5)) * 100)}%`, height: '100%', borderRadius: 7, background: c }} /></div>
      </div>
    </div>
  );
}

function Comparar({ e, c, l, fps }) {
  const [a, b] = e.items || ['A', 'B'], [va, vb] = e.valores || [50, 100];
  const g = interpolate(l, [0, fps * 1.2], [0, 1], { extrapolateRight: 'clamp' });
  const col = (txt, v, color) => (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-end', height: 900 }}>
      <div style={{ fontSize: 90, fontWeight: 900, color }}>{Math.round(v * g)}%</div>
      <div style={{ width: 220, height: `${v * g * 6}px`, background: color, borderRadius: 30, boxShadow: `0 0 60px ${color}66` }} />
      <div style={{ fontSize: 46, fontWeight: 800, color: '#fff', marginTop: 24, textAlign: 'center' }}>{txt}</div>
    </div>
  );
  return <div style={{ display: 'flex', width: 900, gap: 60 }}>{col(a, va, '#5b6270')}{col(b, vb, c)}</div>;
}

function Check({ e, c, l, fps }) {
  const t = interpolate(l, [fps * 0.8, fps * 1.4], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const s = sp(l, fps);
  return (
    <div style={{ ...caja(c), width: 860, padding: 70, display: 'flex', alignItems: 'center', gap: 50, transform: `scale(${0.85 + s * 0.15})` }}>
      <svg width="200" height="200" viewBox="0 0 100 100">
        <rect x="6" y="6" width="88" height="88" rx="24" fill={t > 0 ? c : 'none'} stroke={c} strokeWidth="8" />
        <path d="M27 52 L44 68 L74 34" fill="none" stroke="#0b0d12" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="80" strokeDashoffset={80 * (1 - t)} />
      </svg>
      <div style={{ fontSize: 64, fontWeight: 800, color: '#fff', lineHeight: 1.15 }}>{e.titulo}</div>
    </div>
  );
}

const TIPOS = { barra: Barra, numero: Numero, lista: Lista, app: App, comparar: Comparar, check: Check };

function Frase({ texto, color, l, fps }) {
  const s = sp(l, fps, 11), w = texto.split(' ');
  return (
    <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'flex-start', paddingTop: 330, paddingLeft: 70, paddingRight: 70 }}>
      <div style={{ fontFamily: F, fontWeight: 900, fontSize: 124, lineHeight: 1.02, textAlign: 'center', transform: `scale(${0.75 + s * 0.25})`, opacity: s }}>
        {w.map((x, k) => <span key={k} style={{ color: k === w.length - 1 ? color : '#fff' }}>{x} </span>)}
      </div>
    </AbsoluteFill>
  );
}

function Escena({ e, k, color, fps }) {
  const t = useCurrentFrame() / fps;
  if (t < e.desde || t >= e.hasta) return null;
  const l = Math.round((t - e.desde) * fps), dur = (e.hasta - e.desde) * fps;
  const zoom = interpolate(l, [0, dur], [1, 1.08]), giro = (k % 2 ? -1 : 1) * interpolate(l, [0, dur], [5, 1]);
  const T = TIPOS[e.tipo];
  return (
    <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', perspective: 1800, paddingBottom: e.frase ? 0 : 340 }}>
      {T && <div style={{ transform: `scale(${zoom}) rotateY(${giro}deg) ${e.frase ? 'translateY(300px) scale(.75)' : ''}`, fontFamily: F }}><T e={e} c={color} l={l} fps={fps} /></div>}
      {e.frase && <Frase texto={e.frase} color={color} l={l} fps={fps} />}
    </AbsoluteFill>
  );
}

function frases(palabras) {
  const out = []; let cur = [];
  palabras.forEach((p, i) => { cur.push(i); if (/[.,:;!?…]$/.test(p.w) || cur.length >= 5) { out.push(cur); cur = []; } });
  if (cur.length) out.push(cur);
  return out;
}

function Subtitulos({ palabras, clave, escenas, color, fps }) {
  const t = useCurrentFrame() / fps;
  const e = escenas.find(x => t >= x.desde && t < x.hasta);
  if (!e || e.frase) return null; // en gancho y final, un solo texto
  const i = palabras.findIndex(p => t >= p.ini && t < p.fin + 0.35);
  if (i < 0) return null;
  const g = frases(palabras).find(x => x.includes(i));
  const limpio = w => w.toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
  const ap = sp(Math.round((t - palabras[g[0]].ini) * fps), fps, 14);
  return (
    <AbsoluteFill style={{ justifyContent: 'flex-end', alignItems: 'center', paddingBottom: 250 }}>
      <div style={{ fontFamily: F, fontSize: 88, fontWeight: 900, textAlign: 'center', maxWidth: 960, lineHeight: 1.12, textShadow: '0 6px 28px rgba(0,0,0,.9)', opacity: ap, transform: `translateY(${(1 - ap) * 20}px)` }}>
        {g.map(j => <span key={j} style={{ color: clave.has(limpio(palabras[j].w)) ? color : '#fff' }}>{palabras[j].w} </span>)}
      </div>
    </AbsoluteFill>
  );
}

export const Reel = ({ palabras, escenas, color, clave = [], musica, whoosh }) => {
  const { fps } = useVideoConfig();
  const set = new Set(clave.map(w => w.toLowerCase().replace(/[^\p{L}\p{N}]/gu, '')));
  return (
    <AbsoluteFill>
      <Fondo color={color} />
      {escenas.map((e, k) => <Escena key={k} e={e} k={k} color={color} fps={fps} />)}
      <Subtitulos palabras={palabras} clave={set} escenas={escenas} color={color} fps={fps} />
      <Audio src={staticFile('voz.mp3')} />
      {musica && <Audio src={staticFile('musica.mp3')} volume={0.16} loop />}
      {whoosh && escenas.slice(1).map((e, k) => (
        <Sequence key={k} from={Math.max(0, Math.round(e.desde * fps) - 4)} durationInFrames={30}><Audio src={staticFile('whoosh.mp3')} volume={0.35} /></Sequence>
      ))}
    </AbsoluteFill>
  );
};
