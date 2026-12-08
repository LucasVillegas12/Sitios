import { AbsoluteFill, Audio, staticFile, useCurrentFrame, useVideoConfig, interpolate, spring } from 'remotion';

// Estilo base: fondo oscuro, un acento neón, panel inclinado en perspectiva y subtítulos palabra por palabra.
const F = '-apple-system, "SF Pro Display", "Inter", "Segoe UI", Roboto, sans-serif';

function Fondo({ color }) {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: 'radial-gradient(120% 80% at 50% 30%, #1a1f2b 0%, #07080b 70%)' }}>
      <AbsoluteFill style={{ opacity: 0.12, backgroundImage: `linear-gradient(${color}33 1px, transparent 1px), linear-gradient(90deg, ${color}33 1px, transparent 1px)`, backgroundSize: '80px 80px', transform: `translateY(${(f * 0.6) % 80}px)` }} />
    </AbsoluteFill>
  );
}

function Escena({ e, color, fps }) {
  const f = useCurrentFrame();
  const t = f / fps;
  if (t < e.desde || t >= e.hasta) return null;
  const local = (t - e.desde) * fps;
  const ent = spring({ frame: local, fps, config: { damping: 14 } });
  const giro = interpolate(local, [0, (e.hasta - e.desde) * fps], [14, 6]);
  return (
    <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', perspective: 1600, paddingBottom: 420 }}>
      <div style={{ transform: `rotateX(${giro}deg) rotateY(${-giro}deg) scale(${0.85 + ent * 0.15})`, opacity: ent, width: 820, borderRadius: 48, padding: '56px 60px', background: 'rgba(20,24,33,.82)', border: `2px solid ${color}55`, boxShadow: `0 40px 120px rgba(0,0,0,.6), 0 0 80px ${color}22`, fontFamily: F, color: '#fff' }}>
        {e.etiqueta && <div style={{ fontSize: 34, letterSpacing: 4, color, fontWeight: 700, marginBottom: 22 }}>{e.etiqueta}</div>}
        {e.grande && <div style={{ fontSize: e.grande.length > 6 ? 120 : 220, fontWeight: 900, lineHeight: 1, color }}>{e.grande}</div>}
        {e.texto && <div style={{ fontSize: 58, fontWeight: 700, lineHeight: 1.15, marginTop: e.grande ? 24 : 0 }}>{e.texto}</div>}
      </div>
    </AbsoluteFill>
  );
}

function Subtitulos({ palabras, color, fps }) {
  const t = useCurrentFrame() / fps;
  const i = palabras.findIndex(p => t >= p.ini && t < p.fin + 0.25);
  if (i < 0) return null;
  const g = Math.floor(i / 3) * 3, grupo = palabras.slice(g, g + 3);
  return (
    <AbsoluteFill style={{ justifyContent: 'flex-end', alignItems: 'center', paddingBottom: 300 }}>
      <div style={{ fontFamily: F, fontSize: 92, fontWeight: 900, textAlign: 'center', maxWidth: 960, lineHeight: 1.1, textShadow: '0 6px 24px rgba(0,0,0,.8)' }}>
        {grupo.map((p, k) => <span key={k} style={{ color: g + k === i ? color : '#fff', margin: '0 12px' }}>{p.w}</span>)}
      </div>
    </AbsoluteFill>
  );
}

export const Reel = ({ palabras, escenas, color }) => {
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill>
      <Fondo color={color} />
      {escenas.map((e, k) => <Escena key={k} e={e} color={color} fps={fps} />)}
      <Subtitulos palabras={palabras} color={color} fps={fps} />
      <Audio src={staticFile('voz.mp3')} />
    </AbsoluteFill>
  );
};
