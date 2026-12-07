import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame, interpolate, Easing} from 'remotion';
import {s2f, SFX} from './lib';
import {FuenteCtx, sp} from './reel3d';
import {Numero, useFuente} from './noche';
import {B, usarPaleta, Cuarto, Personaje, PanelB, Sello} from './brasa';
import {VZ, tiempos, cuadro, seg, Escena, Bucle, Voces, Cortes, Fuente, Barra, Proximo, Cuenta, Formulario, cl} from './kit';
import voz from './voz-fpasos.json';

/* Reel FitCuenta 2026-12-07: "10.000 pasos: ¿mito o verdad?". Guion: videos/guiones/2026-12-07-fit-10000-pasos.json
   Datos: manpo-kei (1965, marketing); Ding et al., Lancet Public Health 2025: 7.000 pasos → -47 % riesgo de muerte vs 2.000. */
const V = voz as VZ;
const ORDEN = ['gancho', 'yo', 'origen', 'podometro', 'estudio', 'recuerda', 'revela', 'cta'];
const T = tiempos(V, ORDEN);
export const DUR_FPASOS = T.DUR;
const g = (id: string, p: string) => T.E[id].de + seg(V, id, p);
const c = (id: string, p: string) => cuadro(V, id, p);

/* meta de 10.000 que se tacha */
const Meta: React.FC<{dTacha: number}> = ({dTacha}) => {
  const f = useCurrentFrame(); const t = interpolate(f, [dTacha, dTacha + 8], [0, 1], cl);
  return (
    <div style={{position: 'relative', textAlign: 'center', padding: '10px 0 0'}}>
      <div style={{fontSize: 26, color: B.mut, fontWeight: 800, letterSpacing: '.2em'}}>TU META DIARIA</div>
      <div style={{fontSize: 200, fontWeight: 900, lineHeight: 1, color: t > 0.5 ? B.mut : '#fff', letterSpacing: '-.03em'}}>10.000</div>
      <svg width="780" height="200" style={{position: 'absolute', left: 4, top: 50}}><path d="M20 150 L760 60" stroke={B.resalta} strokeWidth="16" strokeLinecap="round" strokeDasharray="760" strokeDashoffset={760 * (1 - t)} /></svg>
      <div style={{fontSize: 30, color: B.claro, fontWeight: 800, opacity: t}}>salió de una publicidad</div>
    </div>
  );
};

/* anillo de progreso 8.400 / 10.000 */
const Anillo: React.FC<{d: number}> = ({d}) => {
  const f = useCurrentFrame(); const k = interpolate(f, [d, d + 26], [0, 0.84], {...cl, easing: Easing.out(Easing.cubic)});
  const r = 150, L = 2 * Math.PI * r;
  return (
    <div style={{display: 'flex', alignItems: 'center', gap: 36}}>
      <svg width="360" height="360" viewBox="0 0 360 360"><circle cx="180" cy="180" r={r} fill="none" stroke={B.linea2} strokeWidth="34" /><circle cx="180" cy="180" r={r} fill="none" stroke={B.naranja} strokeWidth="34" strokeLinecap="round" strokeDasharray={L} strokeDashoffset={L * (1 - k)} transform="rotate(-90 180 180)" /><text x="180" y="200" textAnchor="middle" fontSize="64" fontWeight="900" fill="#fff">{Math.round(k * 100)}%</text></svg>
      <div>
        <div style={{fontSize: 64, fontWeight: 900}}><Cuenta de={0} a={8400} d={d} n={26} /></div>
        <div style={{fontSize: 30, color: B.mut}}>de 10.000</div>
        <div style={{fontSize: 34, color: B.resalta, fontWeight: 800, marginTop: 14, opacity: f > d + 26 ? 1 : 0}}>¡TE FALTAN 1.600!</div>
      </div>
    </div>
  );
};

/* podómetro de 1965 */
const Podometro: React.FC<{d: number}> = ({d}) => {
  const f = useCurrentFrame(); const n = Math.round(interpolate(f, [d, d + 50], [0, 10000], cl));
  const partes = [['万', 'man', '10.000'], ['歩', 'po', 'pasos'], ['計', 'kei', 'medidor']];
  return (
    <div style={{display: 'flex', gap: 26, alignItems: 'center'}}>
      <div style={{width: 260, height: 330, borderRadius: 60, background: `linear-gradient(160deg, ${B.claro}, ${B.naranja})`, padding: 26, boxShadow: `0 0 40px ${B.naranja}66`, transform: `rotate(${Math.sin(f / 6) * 4}deg)`}}>
        <div style={{background: '#c9d6b8', borderRadius: 14, padding: '20px 8px', textAlign: 'right', fontFamily: 'monospace', fontSize: 50, fontWeight: 900, color: '#1d2a14'}}>{String(n).padStart(5, '0')}</div>
        <div style={{textAlign: 'center', fontSize: 44, fontWeight: 900, marginTop: 30, color: '#fff'}}>万歩計</div>
      </div>
      <div style={{flex: 1}}>
        {partes.map(([k, r, t], i) => { const on = f > d + 14 + i * 10; return (
          <div key={k} style={{display: 'flex', alignItems: 'center', gap: 16, padding: '10px 0', opacity: on ? 1 : 0.2}}>
            <span style={{fontSize: 56, fontWeight: 900, width: 70}}>{k}</span><span style={{fontSize: 30, color: B.mut, width: 80}}>{r}</span><span style={{fontSize: 36, fontWeight: 800, color: B.claro}}>{t}</span>
          </div>); })}
      </div>
    </div>
  );
};

/* puntitos = adultos del estudio */
const Gente: React.FC<{d: number; dN: number}> = ({d, dN}) => {
  const f = useCurrentFrame();
  return (<>
    <div style={{display: 'grid', gridTemplateColumns: 'repeat(16, 1fr)', gap: 9}}>
      {new Array(96).fill(0).map((_, i) => <div key={i} style={{aspectRatio: '1', borderRadius: '50%', background: f > d + i * 0.4 ? (i % 7 === 3 ? B.resalta : B.naranja) : B.linea2}} />)}
    </div>
    <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginTop: 24}}>
      <span style={{fontSize: 34, fontWeight: 700}}>Adultos estudiados</span>
      <Cuenta de={0} a={160000} d={dN} n={26} fmt={(x) => '+' + Math.round(x).toLocaleString('es-AR')} style={{fontSize: 60, fontWeight: 900, color: B.claro}} />
    </div>
  </>);
};

export const FitPasos: React.FC = () => {
  usarPaleta('pulso');
  const fuente = useFuente();
  return (
    <FuenteCtx.Provider value={fuente}>
      <AbsoluteFill style={{background: B.fondo}}>
        <Cuarto />
        <Audio src={staticFile('sfx/musica.wav')} volume={0.16} loop />
        <Escena T={T} vz={V} id="gancho" claves={['pasos', 'publicidad', 'alcanzan']}>
          <PanelB titulo="PASOS DE HOY" chip="META" y={500} d={-16}><Meta dTacha={c('gancho', 'publicidad')} /></PanelB>
          <Sello txt="PUBLICIDAD" d={c('gancho', 'publicidad') + 6} top={1010} />
        </Escena>
        <Escena T={T} vz={V} id="yo" claves={['falta']}>
          <PanelB titulo="PASOS DE HOY" chip="21:40" y={500} d={-6}><Anillo d={3} /></PanelB>
        </Escena>
        <Escena T={T} vz={V} id="origen" claves={['japón', 'sesenta']}>
          <Numero txt="1965" d={0} top={330} size={2.2} />
          <Sello txt="JAPÓN" d={c('origen', 'japón')} top={1000} />
        </Escena>
        <Escena T={T} vz={V} id="podometro" claves={['manpo-kei', 'marketing']}>
          <PanelB titulo="MANPO-KEI" chip="1965" y={480} d={-6}><Podometro d={c('podometro', 'podómetro')} /></PanelB>
          <Sello txt="MARKETING, NO CIENCIA" d={c('podometro', 'marketing')} top={1060} />
        </Escena>
        <Escena T={T} vz={V} id="estudio" claves={['estudio', 'adultos']}>
          <PanelB titulo="THE LANCET · 2025" chip="METAANÁLISIS" y={480} d={-6}><Gente d={c('estudio', 'estudio')} dN={c('estudio', 'ciento')} /></PanelB>
        </Escena>
        <Escena T={T} vz={V} id="recuerda" claves={['bajo']}>
          <Personaje d={0} taza={false} />
        </Escena>
        <Escena T={T} vz={V} id="revela" claves={['siete', 'riesgo']}>
          <Numero txt="7.000" d={-6} top={300} size={2.1} />
          <PanelB titulo="RIESGO DE MUERTE" chip="VS 2.000 PASOS" y={960} d={c('revela', 'cuarenta')}>
            <Barra nombre="2.000 pasos" pct={100} valor="base" d={c('revela', 'cuarenta')} />
            <Barra nombre="7.000 pasos" pct={53} valor="−47 %" d={c('revela', 'menos')} color={B.resalta} />
          </PanelB>
        </Escena>
        <Escena T={T} vz={V} id="cta" claves={['fitcuenta', 'mandáselo']}>
          <PanelB titulo="FITCUENTA" chip="CALORÍAS POR PASOS" y={480} d={-6}><Formulario campo="Tus pasos de hoy" valor="7.000" boton="Calcular calorías" d={6} dBoton={c('cta', 'fitcuenta')} /></PanelB>
          <Sello txt="MANDÁSELO" d={c('cta', 'mandáselo')} top={980} />
          <Proximo txt="LO QUE IMPORTA MÁS" d={c('cta', 'próximo')} top={1180} />
        </Escena>
        <Bucle txt="¿??? PASOS ALCANZAN" desde={0} hasta={s2f(g('revela', 'siete'))} late={[s2f(g('recuerda', 'bajo'))]} resuelto="ALCANZAN 7.000" finRes={s2f(T.E.revela.a)} />
        <Cortes T={T} orden={ORDEN} />
        {[g('gancho', 'publicidad') + 0.2, g('origen', 'japón'), g('podometro', 'marketing'), g('revela', 'siete'), g('cta', 'mandáselo')].map((t, i) => <SFX key={'s' + i} tipo="stamp" en={t} vol={0.7} />)}
        {[g('yo', 'falta'), g('origen', 'mil'), g('podometro', 'podómetro'), g('estudio', 'ciento'), g('revela', 'cuarenta'), g('cta', 'fitcuenta'), g('cta', 'próximo')].map((t, i) => <SFX key={'p' + i} tipo="pop" en={t} />)}
        <Voces T={T} orden={ORDEN} pre="fpasos" />
        <Fuente txt="Ding et al., The Lancet Public Health, 2025 (+160.000 adultos) · manpo-kei: campaña comercial de 1965 · historia ilustrativa" />
      </AbsoluteFill>
    </FuenteCtx.Provider>
  );
};
