import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame, interpolate, Easing} from 'remotion';
import {s2f, SFX} from './lib';
import {FuenteCtx, sp} from './reel3d';
import {Numero, useFuente} from './noche';
import {B, usarPaleta, Cuarto, Personaje, PanelB, Sello, Fila} from './brasa';
import {VZ, tiempos, cuadro, seg, Escena, Bucle, Voces, Cortes, Fuente, Enviar, Barra, Proximo, Aparece, cl} from './kit';
import voz from './voz-gdic.json';

/* Reel Guita fácil 2026-12-07: "El error de diciembre que pagás en marzo". Guion: videos/guiones/2026-12-07-guita-error-diciembre.json */
const V = voz as VZ;
const ORDEN = ['gancho', 'yo', 'compras', 'calma', 'contado', 'enero', 'febrero', 'marzo', 'cta'];
const T = tiempos(V, ORDEN);
export const DUR_GDIC = T.DUR;
const g = (id: string, p: string) => T.E[id].de + seg(V, id, p); // segundo global de una palabra
const c = (id: string, p: string) => cuadro(V, id, p);

/* gancho: diciembre prendido y tres meses con "?" que se van iluminando como una ruleta */
const Ruleta: React.FC<{d: number}> = ({d}) => {
  const f = useCurrentFrame();
  const meses = ['DIC', 'ENE', 'FEB', 'MAR'];
  const activo = 1 + (Math.floor(Math.max(0, f - d) / 5) % 3);
  return (
    <div style={{display: 'flex', gap: 16}}>
      {meses.map((m, i) => {
        const on = i === 0 || i === activo;
        const k = sp(f, d + i * 4, 12, 0.5);
        return (
          <div key={m} style={{flex: 1, borderRadius: 18, padding: '22px 0 26px', textAlign: 'center', background: i === 0 ? B.naranja : on ? B.resalta : B.linea2, color: i === 0 || on ? '#0b0b0b' : B.mut, transform: `translateY(${(1 - k) * 60}px) scale(${i === activo ? 1.06 : 1})`, opacity: k, boxShadow: on ? `0 0 30px ${i === 0 ? B.naranja : B.resalta}88` : 'none'}}>
            <div style={{fontSize: 30, fontWeight: 800, letterSpacing: '.1em'}}>{i === 0 ? m : '¿?'}</div>
            <div style={{fontSize: 130, fontWeight: 900, lineHeight: 1.05}}>{i === 0 ? '✓' : '?'}</div>
            <div style={{fontSize: 22, fontWeight: 700}}>{i === 0 ? 'COMPRÁS' : 'PAGÁS'}</div>
          </div>
        );
      })}
    </div>
  );
};

/* notificación del banco */
const Aviso: React.FC<{d: number}> = ({d}) => {
  const f = useCurrentFrame(); const k = sp(f, d, 12, 0.5);
  return (
    <div style={{display: 'flex', alignItems: 'center', gap: 22, transform: `translateX(${(1 - k) * 300}px)`, opacity: k}}>
      <div style={{width: 96, height: 96, borderRadius: 24, background: B.naranja, display: 'grid', placeItems: 'center', fontSize: 58, fontWeight: 900, color: B.tinta}}>$</div>
      <div style={{flex: 1}}>
        <div style={{fontSize: 40, fontWeight: 800}}>Aguinaldo acreditado</div>
        <div style={{fontSize: 28, color: B.mut}}>Segunda cuota del SAC · viernes</div>
      </div>
      <div style={{fontSize: 56, color: B.claro, fontWeight: 900}}>✓</div>
    </div>
  );
};

/* las tres cuotas, con la del mes prendida */
const Cuotas: React.FC<{n: number; d: number}> = ({n, d}) => {
  const f = useCurrentFrame();
  return (
    <div style={{display: 'flex', gap: 14, marginBottom: 18}}>
      {[1, 2, 3].map((i) => { const on = i < n || (i === n && f >= d); const k = i === n ? sp(f, d, 9, 0.5) : 1; return (
        <div key={i} style={{flex: 1, height: 110, borderRadius: 18, display: 'grid', placeItems: 'center', fontSize: 40, fontWeight: 900, background: on ? (i === n ? B.resalta : B.oscuro) : B.linea2, color: on ? (i === n ? '#0b0b0b' : B.claro) : B.mut, transform: `scale(${i === n ? 0.8 + k * 0.2 : 1})`}}>{i}/3</div>); })}
    </div>
  );
};

/* lo que queda del aguinaldo (barra, sin montos) */
const Resto: React.FC<{de: number; a: number; d: number; n?: number}> = ({de, a, d, n = 18}) => {
  const f = useCurrentFrame(); const v = interpolate(f, [d, d + n], [de, a], {...cl, easing: Easing.inOut(Easing.cubic)});
  return (
    <div style={{marginTop: 18}}>
      <div style={{display: 'flex', justifyContent: 'space-between', fontSize: 30, fontWeight: 800, marginBottom: 10}}><span>Lo que queda del aguinaldo</span><span style={{color: v < 5 ? B.resalta : B.claro}}>{v < 5 ? 'NADA' : ''}</span></div>
      <div style={{height: 34, borderRadius: 10, background: B.linea2, overflow: 'hidden'}}><div style={{height: '100%', width: `${v}%`, background: B.naranja}} /></div>
    </div>
  );
};

export const GuitaDiciembre: React.FC = () => {
  usarPaleta('billete');
  const fuente = useFuente();
  return (
    <FuenteCtx.Provider value={fuente}>
      <AbsoluteFill style={{background: B.fondo}}>
        <Cuarto />
        <Audio src={staticFile('sfx/musica.wav')} volume={0.16} loop />
        <Escena T={T} vz={V} id="gancho" claves={['diciembre', 'explota']}>
          <PanelB titulo="LO QUE COMPRÁS EN DICIEMBRE" y={500} d={-16}><Ruleta d={-30} /></PanelB>
          <Sello txt="¿EN QUÉ MES?" d={c('gancho', 'mes')} top={1010} />
        </Escena>
        <Escena T={T} vz={V} id="yo" claves={['aguinaldo']}>
          <PanelB titulo="BANCO" chip="AHORA" y={500} d={-6}><Aviso d={4} /></PanelB>
          <Sello txt="AGUINALDO ✓" d={c('yo', 'aguinaldo')} top={900} />
        </Escena>
        <Escena T={T} vz={V} id="compras" claves={['cuotas', 'interés']}>
          <PanelB titulo="CARRITO" chip="EL FINDE" y={480} d={-6}>
            <Fila l="R" n="Regalos" v="3 cuotas" />
            <Aparece d={c('compras', 'aire')}><Fila l="A" n="Aire acondicionado" v="3 cuotas" /></Aparece>
          </PanelB>
          <Sello txt="3 CUOTAS SIN INTERÉS" d={c('compras', 'cuotas')} top={930} />
        </Escena>
        <Escena T={T} vz={V} id="calma" claves={['cubierto']}>
          <Personaje d={0} />
          <Sello txt="CUBIERTO" d={c('calma', 'cubierto')} top={1180} />
        </Escena>
        <Escena T={T} vz={V} id="contado" claves={['contado', 'barato']}>
          <PanelB titulo="EL MISMO AIRE" chip="¿CONTADO O CUOTAS?" y={480} d={-6}>
            <Barra nombre="Precio de contado" pct={80} valor="más barato" d={c('contado', 'contado')} />
            <Barra nombre="Total en 3 cuotas" pct={100} valor="más caro" d={c('contado', 'barato')} color={B.resalta} nota="ejemplo: el costo va dentro del precio" />
          </PanelB>
          <Sello txt="CONTADO < CUOTAS" d={c('contado', 'interés')} top={1060} />
        </Escena>
        <Escena T={T} vz={V} id="enero" claves={['enero', 'cuota']}>
          <PanelB titulo="ENERO" chip="RESUMEN DE LA TARJETA" y={480} d={-6}>
            <Cuotas n={1} d={c('enero', 'cuota')} />
            <Aparece d={c('enero', 'vacaciones')}><Fila l="V" n="Vacaciones" v="+ gasto" /></Aparece>
            <Resto de={100} a={55} d={c('enero', 'vacaciones')} />
          </PanelB>
        </Escena>
        <Escena T={T} vz={V} id="febrero" claves={['febrero', 'rastro', 'peor']}>
          <PanelB titulo="FEBRERO" chip="RESUMEN DE LA TARJETA" y={480} d={-6}>
            <Cuotas n={2} d={c('febrero', 'segunda')} />
            <Resto de={55} a={0} d={c('febrero', 'aguinaldo')} n={22} />
          </PanelB>
          <Sello txt="FALTA EL PEOR" d={c('febrero', 'peor')} top={1030} />
        </Escena>
        <Escena T={T} vz={V} id="marzo" claves={['marzo', 'aguinaldo']}>
          <Numero txt="MARZO" d={2} top={330} size={1.9} />
          <PanelB titulo="RESUMEN DE MARZO" chip="CUOTA 3/3" y={960} d={c('marzo', 'última')}>
            <Fila l="3" n="Última cuota" v="3/3" />
            <Aparece d={c('marzo', 'colegio')}><Fila l="C" n="Colegio" v="+ gasto" /></Aparece>
            <Aparece d={c('marzo', 'aumentos')}><Fila l="%" n="Aumentos" v="+ gasto" /></Aparece>
            <Aparece d={c('marzo', 'aguinaldo')}><Fila l="A" n="Aguinaldo" v="no hay" on={false} /></Aparece>
          </PanelB>
        </Escena>
        <Escena T={T} vz={V} id="cta" claves={['mandáselo', 'cuotas']}>
          <PanelB titulo="ENVIAR A" chip="GUARDADO" y={480} d={-6}><Enviar paso={13} d={c('cta', 'mandáselo')} nombres={['@el.de.las.cuotas', '@mi_hermana', '@compa_del_laburo', '@mamá']} /></PanelB>
          <Proximo txt="¿TARJETA O INVERTIR?" d={c('cta', 'próximo')} top={1060} />
        </Escena>
        <Bucle txt="¿EN QUÉ MES TE EXPLOTA? ???" desde={0} hasta={s2f(g('marzo', 'Marzo'))} late={[s2f(g('febrero', 'peor'))]} resuelto="TE EXPLOTA EN MARZO" finRes={s2f(T.E.marzo.a)} />
        <Cortes T={T} orden={ORDEN} />
        {[g('gancho', 'mes'), g('yo', 'aguinaldo'), g('compras', 'cuotas'), g('calma', 'cubierto'), g('contado', 'interés'), g('febrero', 'peor'), g('marzo', 'Marzo')].map((t, i) => <SFX key={'s' + i} tipo="stamp" en={t} vol={0.7} />)}
        {[g('compras', 'aire'), g('enero', 'cuota'), g('enero', 'vacaciones'), g('febrero', 'segunda'), g('marzo', 'colegio'), g('marzo', 'aumentos'), g('cta', 'mandáselo'), g('cta', 'próximo')].map((t, i) => <SFX key={'p' + i} tipo="pop" en={t} />)}
        <Voces T={T} orden={ORDEN} pre="gdic" />
        <Fuente txt="ejemplo ilustrativo · en cuotas “sin interés” el costo suele ir en el precio: compará con el contado y el CFT" />
      </AbsoluteFill>
    </FuenteCtx.Provider>
  );
};

