import React from 'react';
import {Sequence, Audio, staticFile, useCurrentFrame, interpolate, Easing} from 'remotion';
import {F, s2f, FPS, SFX} from './lib';
import {sp} from './reel3d';
import {B} from './brasa';

/* Kit para reels estilo "brasa" con cualquier guion: tiempos desde la voz (vozts.mjs), subtítulos arriba,
   chip del bucle (la pregunta del gancho queda en pantalla hasta la respuesta), voces y whooshes.
   Reglas fijas: sin Marca ni Etiqueta abajo; personaje solo en escenas del medio. */
export type Pal = {p: string; t: number}[];
export type VZ = Record<string, {dur: number; fin?: number; texto: string; palabras: Pal}>;
export type Tiempos = {E: Record<string, {de: number; a: number}>; DUR: number};
export const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

export const tiempos = (vz: VZ, orden: string[], cola = 1.4): Tiempos => {
  const E: Tiempos['E'] = {}; let t = 0;
  orden.forEach((id, i) => { const d = (vz[id].fin ?? vz[id].dur) + (i === orden.length - 1 ? cola : 0.25); E[id] = {de: t, a: t + d}; t += d; });
  return {E, DUR: t};
};
/* segundo (dentro de la escena) en que se dice la palabra */
export const seg = (vz: VZ, id: string, p: string) => {
  const x = vz[id].palabras.find((w) => w.p.toLowerCase().includes(p.toLowerCase()));
  if (!x) throw new Error(`palabra "${p}" no está en ${id}`);
  return x.t;
};
export const cuadro = (vz: VZ, id: string, p: string) => s2f(seg(vz, id, p));

/* Números dichos en palabras → un solo token ("cuarenta y siete por ciento" → "47 %"): nunca se parten entre bloques */
export type Fus = {decir: string; mostrar: string}[];
const norm = (s: string) => s.toLowerCase().replace(/[^a-záéíóúñü0-9]/g, '');
export const fusionar = (pal: Pal, fus: Fus): Pal => {
  const orden = [...fus].sort((a, b) => b.decir.split(' ').length - a.decir.split(' ').length);
  const out: Pal = []; let i = 0;
  while (i < pal.length) {
    const x = orden.find((u) => u.decir.split(' ').every((w, k) => pal[i + k] && norm(pal[i + k].p) === norm(w)));
    if (!x) { out.push(pal[i]); i++; continue; }
    const n = x.decir.split(' ').length;
    const pre = pal[i].p.match(/^[^\p{L}\p{N}]*/u)![0]; const post = pal[i + n - 1].p.match(/[^\p{L}\p{N}]*$/u)![0].replace(/[.,;:]/g, '');
    out.push({p: pre + x.mostrar + post, t: pal[i].t}); i += n;
  }
  return out;
};
const limpia = (s: string) => s.toLowerCase().replace(/[^a-záéíóúñü0-9$.]/gi, '');
export const SubArriba: React.FC<{pal: Pal; claves: string[]; max?: number; fus?: Fus}> = ({pal: palOrig, claves, max = 4, fus}) => {
  const t = useCurrentFrame() / FPS;
  const pal = fus ? fusionar(palOrig, fus) : palOrig;
  const vis = pal.filter((p) => p.t <= t + 0.03);
  if (!vis.length) return null;
  const ini = Math.floor((vis.length - 1) / max) * max;
  const ws = vis.slice(ini);
  return (
    <div style={{position: 'absolute', top: 200, left: 60, right: 60, display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0 18px', fontFamily: F.texto, fontSize: 58, color: '#f3ece6', textShadow: '0 4px 20px rgba(0,0,0,.9)'}}>
      {ws.map((p, i) => {
        const clave = claves.some((c) => limpia(p.p).includes(limpia(c)));
        const k = interpolate(t - p.t, [0, 0.1], [0.7, 1], {...cl, easing: Easing.out(Easing.back(2))});
        return clave ? (
          <span key={i} style={{position: 'relative', fontWeight: 800, background: B.resalta, color: '#0b0b0b', textShadow: 'none', borderRadius: 6, border: `3px solid ${B.resalta}`, padding: '0 10px', transform: `scale(${k})`, display: 'inline-block'}}>
            {p.p}
            {[['top', 'left'], ['top', 'right'], ['bottom', 'left'], ['bottom', 'right']].map(([a, b]) => <i key={a + b} style={{position: 'absolute', [a]: -7, [b]: -7, width: 11, height: 11, background: '#fff', border: `2px solid ${B.resalta}`}} />)}
          </span>
        ) : <span key={i} style={{fontWeight: 500, transform: `scale(${k})`, display: 'inline-block'}}>{p.p}</span>;
      })}
    </div>
  );
};

export const Escena: React.FC<{T: Tiempos; vz: VZ; id: string; claves: string[]; max?: number; fus?: Fus; children?: React.ReactNode}> = ({T, vz, id, claves, max, fus, children}) => (
  <Sequence from={s2f(T.E[id].de)} durationInFrames={s2f(T.E[id].a - T.E[id].de)}>{children}<SubArriba pal={vz[id].palabras} claves={claves} max={max} fus={fus} /></Sequence>
);

/* chip del bucle: aparece al final del gancho, late cuando el guion lo recuerda y se resuelve en la revelación */
export const Bucle: React.FC<{txt: string; desde: number; hasta: number; late: number[]; resuelto?: string; finRes?: number}> = ({txt, desde, hasta, late, resuelto, finRes}) => {
  const f = useCurrentFrame();
  if (f < desde || f > (resuelto && finRes ? finRes : hasta)) return null;
  const res = !!resuelto && f >= hasta;
  const k = sp(f, res ? hasta : desde - 12, 11, 0.5); /* -12: ya se ve entero en el cuadro 0 */
  const pulso = late.reduce((a, l) => a + Math.max(0, 1 - Math.abs(f - l - 6) / 8) * 0.18, 0);
  const tiembla = res ? 0 : Math.sin(f / 2.2) * (pulso > 0 ? 4 : 0);
  return (
    <div style={{position: 'absolute', top: 372, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
      <div style={{transform: `scale(${k * (1 + pulso)}) rotate(${-2 + tiembla * 0.3}deg)`, background: res ? B.resalta : '#000000bb', color: res ? '#0b0b0b' : '#fff', border: `3px solid ${res ? '#fff' : B.resalta}`, fontFamily: F.texto, fontWeight: 900, fontSize: 40, letterSpacing: '.04em', padding: '8px 26px', borderRadius: 14, boxShadow: `0 0 ${24 + pulso * 160}px ${B.resalta}88`}}>
        {res ? resuelto : txt}
      </div>
    </div>
  );
};

/* chip del bucle "fluido": es EL MISMO chip antes y después de la revelación (cambia texto y color en el cuadro exacto, con un golpe de escala
   que parte de 1,35 y nunca de 0): no queda ningún cuadro intermedio ni "rayita". */
export const BucleFluido: React.FC<{txt: string; hasta: number; late: number[]; resuelto: string; fin: number}> = ({txt, hasta, late, resuelto, fin}) => {
  const f = useCurrentFrame();
  if (f > fin) return null;
  const res = f >= hasta;
  const entra = sp(f, -12, 11, 0.5);
  const golpe = res ? interpolate(f, [hasta, hasta + 9], [1.35, 1], {...cl, easing: Easing.out(Easing.back(2.2))}) : 1;
  const pulso = late.reduce((a, l) => a + Math.max(0, 1 - Math.abs(f - l - 6) / 8) * 0.18, 0);
  const tiembla = !res && pulso > 0 ? Math.sin(f / 2.2) * 1.2 : 0;
  return (
    <div style={{position: 'absolute', top: 372, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
      <div style={{transform: `scale(${Math.min(1, entra) * golpe * (1 + pulso)}) rotate(${-2 + tiembla}deg)`, background: res ? B.resalta : '#000000bb', color: res ? '#0b0b0b' : '#fff', border: `3px solid ${res ? '#fff' : B.resalta}`, fontFamily: F.texto, fontWeight: 900, fontSize: 40, letterSpacing: '.04em', padding: '8px 26px', borderRadius: 14, boxShadow: `0 0 ${24 + pulso * 160 + (res ? (golpe - 1) * 300 : 0)}px ${B.resalta}88`}}>
        {res ? resuelto : txt}
      </div>
    </div>
  );
};

export const Voces: React.FC<{T: Tiempos; orden: string[]; pre: string}> = ({T, orden, pre}) => (
  <>{orden.map((id) => <Sequence key={'v' + id} from={s2f(T.E[id].de + 0.03)} layout="none"><Audio src={staticFile(`voz/${pre}/${id}.mp3`)} /></Sequence>)}</>
);
export const Cortes: React.FC<{T: Tiempos; orden: string[]}> = ({T, orden}) => (
  <>{orden.slice(1).map((id) => <SFX key={'w' + id} tipo="whoosh" en={T.E[id].de - 0.08} vol={0.35} />)}</>
);
export const Fuente: React.FC<{txt: string}> = ({txt}) => (
  <div style={{position: 'absolute', bottom: 50, left: 60, right: 60, textAlign: 'center', fontFamily: F.mono, fontSize: 20, color: B.mut}}>{txt}</div>
);

/* contador que rueda de a hasta b entre los cuadros d y d+n */
export const Cuenta: React.FC<{de: number; a: number; d: number; n?: number; fmt?: (x: number) => string; style?: React.CSSProperties}> = ({de, a, d, n = 24, fmt = (x) => Math.round(x).toLocaleString('es-AR'), style}) => {
  const f = useCurrentFrame();
  return <span style={style}>{fmt(interpolate(f, [d, d + n], [de, a], {...cl, easing: Easing.out(Easing.cubic)}))}</span>;
};

/* lista de contactos para el CTA "mandáselo" */
export const Enviar: React.FC<{d: number; nombres: string[]; paso?: number}> = ({d, nombres, paso = 7}) => {
  const f = useCurrentFrame();
  return (<>{nombres.map((n, i) => { const on = f > d + i * paso; return (
    <div key={n} style={{display: 'flex', alignItems: 'center', gap: 18, padding: '12px 0', borderBottom: `1px solid ${B.linea2}`}}>
      <div style={{width: 54, height: 54, borderRadius: 27, background: [B.av0, B.av1, B.av2, B.av3][i % 4]}} />
      <span style={{flex: 1, fontSize: 36, fontWeight: 700}}>{n}</span>
      <span style={{background: on ? B.claro : B.naranja, color: on ? '#0b0b0b' : B.tinta, borderRadius: 12, padding: '8px 20px', fontSize: 28, fontWeight: 800}}>{on ? 'Enviado ✓' : 'Enviar'}</span>
    </div>); })}</>);
};

/* adelanto del próximo video (en vez de un sello largo) */
export const Proximo: React.FC<{txt: string; d: number; top: number}> = ({txt, d, top}) => {
  const f = useCurrentFrame(); const k = sp(f, d, 11, 0.55);
  return (
    <div style={{position: 'absolute', top, left: 0, right: 0, display: 'flex', justifyContent: 'center', opacity: Math.min(1, k * 1.5)}}>
      <div style={{transform: `scale(${0.6 + k * 0.4}) rotate(${-3 + (1 - k) * 8}deg)`, background: B.panel, border: `3px solid ${B.resalta}`, borderRadius: 20, padding: '14px 34px', textAlign: 'center', fontFamily: F.texto, boxShadow: `0 0 40px ${B.resalta}55, 0 20px 50px rgba(0,0,0,.6)`}}>
        <div style={{fontSize: 26, fontWeight: 800, letterSpacing: '.2em', color: B.resalta}}>EN EL PRÓXIMO</div>
        <div style={{fontSize: 52, fontWeight: 900, color: '#fff'}}>{txt}</div>
      </div>
    </div>
  );
};

/* barra horizontal que crece hasta pct (0-100) */
export const Barra: React.FC<{nombre: string; pct: number; valor: string; nota?: string; d: number; color?: string; max?: number}> = ({nombre, pct, valor, nota, d, color, max = 100}) => {
  const f = useCurrentFrame(); const k = interpolate(f, [d, d + 22], [0, 1], {...cl, easing: Easing.out(Easing.cubic)});
  return (
    <div style={{marginBottom: 26, opacity: f < d ? 0.25 : 1}}>
      <div style={{display: 'flex', justifyContent: 'space-between', fontSize: 34, fontWeight: 800, marginBottom: 10}}><span>{nombre}</span><span style={{color: color ?? B.claro}}>{valor}</span></div>
      <div style={{height: 46, borderRadius: 12, background: B.linea2, overflow: 'hidden'}}><div style={{height: '100%', width: `${(pct / max) * 100 * k}%`, background: color ?? B.naranja, borderRadius: 12, boxShadow: `0 0 26px ${color ?? B.naranja}99`}} /></div>
      {nota && <div style={{fontSize: 22, color: B.mut, marginTop: 8, fontFamily: F.mono}}>{nota}</div>}
    </div>
  );
};

/* una fila que entra desde la derecha en el cuadro d */
export const Aparece: React.FC<{d: number; children: React.ReactNode}> = ({d, children}) => {
  const f = useCurrentFrame(); const k = sp(f, d, 12, 0.5);
  return <div style={{opacity: Math.min(1, k * 1.4), transform: `translateX(${(1 - k) * 80}px)`}}>{children}</div>;
};

/* campo de formulario que se escribe solo + botón que se aprieta */
export const Formulario: React.FC<{campo: string; valor: string; boton: string; d: number; dBoton: number}> = ({campo, valor, boton, d, dBoton}) => {
  const f = useCurrentFrame();
  const n = Math.floor(interpolate(f, [d, d + valor.length * 2.5], [0, valor.length], cl));
  const k = sp(f, dBoton, 8, 0.4); const apretado = f >= dBoton;
  return (<>
    <div style={{fontSize: 26, color: B.mut, fontWeight: 700, marginBottom: 10}}>{campo}</div>
    <div style={{background: B.input, border: `2px solid ${f >= d ? B.naranja : B.linea}`, borderRadius: 16, padding: '18px 22px', fontSize: 56, fontWeight: 800}}>{valor.slice(0, n)}<span style={{opacity: f % 16 < 8 ? 1 : 0, color: B.naranja}}>|</span></div>
    <div style={{marginTop: 22, textAlign: 'center', borderRadius: 16, padding: '20px 0', fontSize: 38, fontWeight: 900, background: apretado ? B.resalta : B.naranja, color: apretado ? '#0b0b0b' : B.tinta, transform: `scale(${apretado ? 0.94 + k * 0.06 : 1})`}}>{boton}</div>
  </>);
};

/* dos opciones con un cursor que salta entre ellas (indecisión) */
export const Opciones: React.FC<{a: string; b: string; d: number}> = ({a, b, d}) => {
  const f = useCurrentFrame(); const cual = Math.floor(Math.max(0, f - d) / 9) % 2;
  return (
    <div style={{display: 'flex', gap: 18}}>
      {[a, b].map((t, i) => { const on = i === cual; return (
        <div key={t} style={{flex: 1, borderRadius: 20, padding: '34px 10px', textAlign: 'center', fontSize: 46, fontWeight: 900, lineHeight: 1.1, background: on ? B.resalta : B.linea2, color: on ? '#0b0b0b' : B.mut, transform: `scale(${on ? 1.05 : 0.97})`, boxShadow: on ? `0 0 34px ${B.resalta}88` : 'none'}}>{t}</div>); })}
    </div>
  );
};
