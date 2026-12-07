import React from 'react';
import {AbsoluteFill, Audio, staticFile} from 'remotion';
import {s2f, SFX} from './lib';
import {FuenteCtx} from './reel3d';
import {Numero, useFuente} from './noche';
import {B, usarPaleta, Cuarto, Personaje, PanelB, Sello} from './brasa';
import {VZ, tiempos, cuadro, seg, Escena, Bucle, Voces, Cortes, Fuente, Enviar, Barra, Proximo, Cuenta, Formulario, Opciones, Aparece} from './kit';
import voz from './voz-gtar.json';

/* Reel Guita fácil 2026-12-07: "¿Pagar la tarjeta o invertir el aguinaldo?". Guion: videos/guiones/2026-12-07-guita-tarjeta-o-invertir.json
   Datos: tarjeta 82,92 % TNA (ago-2026), plazo fijo 31-36 % TNA (may-2026); a 30 días sobre $1.000.000: PF $25.479-$29.589, tarjeta $68.153. */
const V = voz as VZ;
const ORDEN = ['gancho', 'impulso', 'plazofijo', 'tarjeta', 'doble', 'cuenta', 'revela', 'cta'];
const T = tiempos(V, ORDEN);
export const DUR_GTAR = T.DUR;
const g = (id: string, p: string) => T.E[id].de + seg(V, id, p);
const c = (id: string, p: string) => cuadro(V, id, p);
const peso = (x: number) => '$' + Math.round(x).toLocaleString('es-AR');

const Tasas: React.FC<{dPF: number; dTar?: number}> = ({dPF, dTar}) => (<>
  <Barra nombre="Plazo fijo 30 días" pct={36} valor="31-36 %" nota="TNA · bancos grandes · mayo 2026" d={dPF} />
  {dTar !== undefined && <Barra nombre="Tarjeta (financiación)" pct={82.92} valor="82,9 %" nota="TNA · agosto 2026" d={dTar} color={B.resalta} />}
</>);

const Fila2: React.FC<{n: string; children: React.ReactNode; color?: string}> = ({n, children, color}) => (
  <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', padding: '18px 0', borderBottom: `1px solid ${B.linea2}`}}>
    <span style={{fontSize: 36, fontWeight: 700}}>{n}</span><span style={{fontSize: 58, fontWeight: 900, color: color ?? B.claro}}>{children}</span>
  </div>
);

export const GuitaTarjeta: React.FC = () => {
  usarPaleta('electrico');
  const fuente = useFuente();
  return (
    <FuenteCtx.Provider value={fuente}>
      <AbsoluteFill style={{background: B.fondo}}>
        <Cuarto />
        <Audio src={staticFile('sfx/musica.wav')} volume={0.16} loop />
        <Escena T={T} vz={V} id="gancho" claves={['aguinaldo', 'tarjeta', 'perdés']}>
          <PanelB titulo="COBRÉ EL AGUINALDO" chip="DEBO LA TARJETA" y={500} d={-16}><Opciones a="PAGAR LA TARJETA" b="INVERTIR" d={0} /></PanelB>
          <Sello txt="¿PAGO O INVIERTO?" d={c('gancho', 'pago')} top={960} />
        </Escena>
        <Escena T={T} vz={V} id="impulso" claves={['plazo']}>
          <PanelB titulo="PLAZO FIJO" chip="30 DÍAS" y={500} d={-6}><Formulario campo="Monto" valor="$1.000.000" boton="Constituir" d={4} dBoton={c('impulso', 'fijo')} /></PanelB>
        </Escena>
        <Escena T={T} vz={V} id="plazofijo" claves={['treinta', 'seis']}>
          <PanelB titulo="TASAS · TNA" chip="LO QUE PAGA" y={500} d={-6}><Tasas dPF={c('plazofijo', 'treinta')} /></PanelB>
          <Sello txt="MAYO 2026" d={c('plazofijo', 'mayo')} top={960} />
        </Escena>
        <Escena T={T} vz={V} id="tarjeta" claves={['ochenta', 'tres']}>
          <PanelB titulo="TASAS · TNA" chip="LO QUE COBRA" y={500} d={-30}><Tasas dPF={-40} dTar={c('tarjeta', 'ochenta')} /></PanelB>
          <Sello txt="AGOSTO 2026" d={c('tarjeta', 'agosto')} top={1080} />
        </Escena>
        <Escena T={T} vz={V} id="doble" claves={['doble', 'duele']}>
          <Personaje d={0} taza={false} />
          <Sello txt="× 2" d={c('doble', 'doble')} top={1180} />
        </Escena>
        <Escena T={T} vz={V} id="cuenta" claves={['millón', 'treinta', 'sesenta']}>
          <PanelB titulo="$1.000.000 · 30 DÍAS" chip="LA CUENTA" y={500} d={-6}>
            <Aparece d={2}><Fila2 n="Plazo fijo te da"><Cuenta de={0} a={29589} d={c('cuenta', 'plazo')} n={30} fmt={(x) => (x > 29000 ? '< $30.000' : peso(x))} /></Fila2></Aparece>
            <Aparece d={8}><Fila2 n="La tarjeta te cobra" color={B.resalta}><Cuenta de={0} a={68153} d={c('cuenta', 'tarjeta')} n={30} fmt={peso} /></Fila2></Aparece>
          </PanelB>
        </Escena>
        <Escena T={T} vz={V} id="revela" claves={['cuarenta', 'tarjeta']}>
          <Numero txt="-$40.000" d={-6} top={330} size={1.5} />
          <Sello txt="POR MES" d={c('revela', 'mes')} top={960} />
          <Sello txt="PAGÁ LA TARJETA" d={c('revela', 'primero')} top={1150} />
        </Escena>
        <Escena T={T} vz={V} id="cta" claves={['mandáselo', 'financia']}>
          <PanelB titulo="ENVIAR A" chip="GUARDADO" y={480} d={-6}><Enviar paso={11} d={c('cta', 'mandáselo')} nombres={['@la.que.financia', '@mi_viejo', '@compa_del_laburo', '@mamá']} /></PanelB>
          <Proximo txt="CÓMO DIVIDIR EL AGUINALDO" d={c('cta', 'próximo')} top={1060} />
        </Escena>
        <Bucle txt="PERDÉS $ ??? POR MES" desde={0} hasta={s2f(g('revela', 'cuarenta'))} late={[s2f(g('doble', 'duele'))]} resuelto="PERDÉS UNOS $40.000 POR MES" finRes={s2f(T.E.revela.a)} />
        <Cortes T={T} orden={ORDEN} />
        {[g('gancho', 'pago'), g('plazofijo', 'mayo'), g('tarjeta', 'agosto'), g('doble', 'doble'), g('revela', 'mes'), g('revela', 'primero')].map((t, i) => <SFX key={'s' + i} tipo="stamp" en={t} vol={0.7} />)}
        {[g('impulso', 'fijo'), g('plazofijo', 'treinta'), g('tarjeta', 'ochenta'), g('cuenta', 'plazo'), g('cuenta', 'tarjeta'), g('revela', 'cuarenta'), g('cta', 'mandáselo'), g('cta', 'próximo')].map((t, i) => <SFX key={'p' + i} tipo="pop" en={t} />)}
        <Voces T={T} orden={ORDEN} pre="gtar" />
        <Fuente txt="tarjeta: TNA 82,92 % ago-2026 (American Express AR) · plazo fijo: 31-36 % TNA may-2026 · cálculo a 30 días sin impuestos ni cargos" />
      </AbsoluteFill>
    </FuenteCtx.Provider>
  );
};
