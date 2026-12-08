import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig, interpolate, spring } from 'remotion';

// Plantilla base de Fito 2. Reglas (Lucas, 8/12):
// - algo cambia cada 2-3 s (íconos que se turnan dentro de cada parte)
// - el panel es solo visual; las palabras van en los subtítulos
// - gancho y final a pantalla completa
// - subtítulos por frase, resaltando solo palabras clave
// - música de fondo y "whoosh" en cada cambio
const F = '-apple-system, "SF Pro Display", "Inter", "Segoe UI", Roboto, sans-serif';

function Fondo({ color }) {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: 'radial-gradient(120% 80% at 50% 35%, #1a1f2b 0%, #07080b 70%)' }}>
      <AbsoluteFill style={{ opacity: 0.1, backgroundImage: `linear-gradient(${color}44 1px, transparent 1px), linear-gradient(90deg, ${color}44 1px, transparent 1px)`, backgroundSize: '90px 90px', transform: `translateY(${(f * 0.8) % 90}px)` }} />
      {[0, 1, 2, 3, 4, 5].map(i => (
        <div key={i} style={{ position: 'absolute', left: `${(i * 37 + 11) % 100}%`, top: `${((i * 53 + f * (0.15 + i * 0.03)) % 120) - 10}%`, width: 10 + i * 3, height: 10 + i * 3, borderRadius: '50%', background: color, opacity: 0.12, filter: 'blur(2px)' }} />
      ))}
    </AbsoluteFill>
  );
}

function Grande({ texto, color, local, fps }) {
  const s = spring({ frame: local, fps, config: { damping: 11, mass: 0.7 } });
  return (
    <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', padding: 80, paddingBottom: 380 }}>
      <div style={{ fontFamily: F, fontWeight: 900, fontSize: 132, lineHeight: 1.02, color: '#fff', textAlign: 'center', transform: `scale(${0.7 + s * 0.3})`, opacity: s, textShadow: `0 0 60px ${color}55` }}>
        {texto.split(' ').map((w, k) => <span key={k} style={{ color: k === texto.split(' ').length - 1 ? color : '#fff' }}>{w} </span>)}
      </div>
    </AbsoluteFill>
  );
}

function Panel({ e, color, local, fps, dur }) {
  const ent = spring({ frame: local, fps, config: { damping: 13 } });
  const giro = interpolate(local, [0, dur * fps], [16, 4]);
  const flota = Math.sin(local / 12) * 8;
  const iconos = e.iconos && e.iconos.length ? e.iconos : ['✨'];
  const paso = Math.max(1, Math.round(2.4 * fps));
  const n = Math.floor(local / paso) % iconos.length, li = local % paso;
  const pop = spring({ frame: li, fps, config: { damping: 9, mass: 0.6 } });
  return (
    <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', perspective: 1600, paddingBottom: 380 }}>
      <div style={{ transform: `translateY(${flota}px) rotateX(${giro}deg) rotateY(${-giro}deg) scale(${0.8 + ent * 0.2})`, opacity: ent, width: 860, minHeight: 760, borderRadius: 64, padding: '60px 64px', background: 'rgba(20,24,33,.85)', border: `3px solid ${color}66`, boxShadow: `0 50px 140px rgba(0,0,0,.65), 0 0 120px ${color}22`, fontFamily: F, color: '#fff', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 30 }}>
        {e.etiqueta && <div style={{ fontSize: 40, letterSpacing: 6, color, fontWeight: 800 }}>{e.etiqueta}</div>}
        <div style={{ fontSize: 300, lineHeight: 1, transform: `scale(${0.4 + pop * 0.6}) rotate(${(1 - pop) * -20}deg)` }}>{iconos[n]}</div>
        {e.grande && <div style={{ fontSize: e.grande.length > 8 ? 96 : 150, fontWeight: 900, color, textAlign: 'center', lineHeight: 1 }}>{e.grande}</div>}
      </div>
    </AbsoluteFill>
  );
}

function Escena({ e, k, total, color, fps }) {
  const t = useCurrentFrame() / fps;
  if (t < e.desde || t >= e.hasta) return null;
  const local = Math.round((t - e.desde) * fps);
  if ((k === 0 || k === total - 1) && e.frase) return <Grande texto={e.frase} color={color} local={local} fps={fps} />;
  return <Panel e={e} color={color} local={local} fps={fps} dur={e.hasta - e.desde} />;
}

// Frases de hasta 4 palabras, cortando en puntuación.
function frases(palabras) {
  const out = []; let cur = [];
  palabras.forEach((p, i) => {
    cur.push(i);
    if (cur.length >= 4 || /[.,:;!?…]$/.test(p.w)) { out.push(cur); cur = []; }
  });
  if (cur.length) out.push(cur);
  return out;
}

function Subtitulos({ palabras, clave, color, fps }) {
  const t = useCurrentFrame() / fps;
  const i = palabras.findIndex(p => t >= p.ini && t < p.fin + 0.3);
  if (i < 0) return null;
  const grupo = frases(palabras).find(g => g.includes(i));
  const limpio = w => w.toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
  return (
    <AbsoluteFill style={{ justifyContent: 'flex-end', alignItems: 'center', paddingBottom: 260 }}>
      <div style={{ fontFamily: F, fontSize: 96, fontWeight: 900, textAlign: 'center', maxWidth: 980, lineHeight: 1.1, textShadow: '0 6px 28px rgba(0,0,0,.9)' }}>
        {grupo.map(j => {
          const w = palabras[j].w, esClave = clave.has(limpio(w)), activa = j === i;
          return <span key={j} style={{ color: esClave ? color : '#fff', opacity: j <= i ? 1 : 0.55, display: 'inline-block', transform: activa ? 'scale(1.08)' : 'none', margin: '0 12px' }}>{w}</span>;
        })}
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
      {escenas.map((e, k) => <Escena key={k} e={e} k={k} total={escenas.length} color={color} fps={fps} />)}
      <Subtitulos palabras={palabras} clave={set} color={color} fps={fps} />
      <Audio src={staticFile('voz.mp3')} />
      {musica && <Audio src={staticFile('musica.mp3')} volume={0.16} loop />}
      {whoosh && escenas.slice(1).map((e, k) => (
        <Sequence key={k} from={Math.max(0, Math.round(e.desde * fps) - 4)} durationInFrames={30}><Audio src={staticFile('whoosh.mp3')} volume={0.35} /></Sequence>
      ))}
    </AbsoluteFill>
  );
};
