export default function Home() {
  const tools = [
    ["/nutricion/calculadora-de-calorias/", "Calculadora de calorías", "Cuánto comer para bajar, mantener o subir de peso."],
    ["/nutricion/calculadora-tmb/", "Calculadora de TMB", "Tu metabolismo basal con tres fórmulas."],
    ["/nutricion/calculadora-deficit-calorico/", "Calculadora de déficit calórico", "Cuánto tardás en llegar a tu peso meta."],
    ["/nutricion/calculadora-superavit-calorico/", "Calculadora de superávit calórico", "Cuánto comer para ganar músculo."],
    ["/nutricion/calculadora-de-macros/", "Calculadora de macros", "Tus gramos de proteína, grasa y carbohidratos."],
    ["/nutricion/calculadora-de-proteinas/", "Calculadora de proteínas", "Cuántos gramos de proteína necesitás por día."],
    ["/nutricion/calculadora-peso-ideal/", "Calculadora de peso ideal", "Tu peso ideal según tu altura y sexo."],
    ["/nutricion/calculadora-grasa-corporal/", "Calculadora de grasa corporal", "Tu porcentaje de grasa con cinta métrica."],
    ["/nutricion/calculadora-ffmi/", "Calculadora de FFMI", "Tu masa magra y tu índice de masa libre de grasa."],
    ["/nutricion/indice-cintura-cadera/", "Índice cintura-cadera", "Tu riesgo por grasa abdominal con cinta métrica."],
    ["/nutricion/calorias-quemadas/", "Calorías quemadas", "Cuánto gastás caminando, corriendo o en bici."],
    ["/cardio/calorias-por-pasos/", "Calorías por pasos", "Tus pasos del día en km y calorías."],
    ["/cardio/zonas-frecuencia-cardiaca/", "Zonas de frecuencia cardíaca", "Tus latidos para cada zona de entrenamiento."],
    ["/cardio/calculadora-ritmo-carrera/", "Ritmo de carrera", "Tu ritmo por km y tu tiempo en 5K, 10K y maratón."],
    ["/cardio/test-de-cooper/", "Test de Cooper", "Tu VO2 máx. con los metros que corrés en 12 minutos."],
    ["/nutricion/calculadora-de-agua/", "Calculadora de agua", "Cuántos litros y vasos tomar por día."],
    ["/nutricion/ayuno-intermitente/", "Ayuno intermitente", "Tu ventana para comer con 16/8, 18/6 o 20/4."],
    ["/nutricion/dosis-de-creatina/", "Dosis de creatina", "Cuánta creatina tomar por día según tu peso."],
    ["/nutricion/dosis-de-cafeina/", "Dosis de cafeína", "Cuánta cafeína tomar antes de entrenar y el tope diario."],
    ["/nutricion/calculadora-de-imc/", "Calculadora de IMC", "Tu índice de masa corporal y tu peso saludable."],
    ["/nutricion/aumento-de-peso-embarazo/", "Aumento de peso en el embarazo", "Cuántos kilos aumentar según tu IMC previo."],
    ["/salud/calculadora-de-sueno/", "Calculadora de sueño", "A qué hora dormir para despertar entre ciclos."],
    ["/fuerza/calculadora-1rm/", "Calculadora de 1RM", "Tu repetición máxima y cuánto cargar en cada serie."],
    ["/fuerza/tabla-rpe/", "Tabla RPE", "Cuánto cargar según el RPE y las repeticiones."],
    ["/fuerza/puntaje-dots-wilks/", "DOTS y Wilks", "Tus puntos de powerlifting según total y peso."],
    ["/fuerza/volumen-de-entrenamiento/", "Volumen semanal", "Cuántas series por semana hacés de cada músculo."],
    ["/fuerza/calculadora-de-discos/", "Calculadora de discos", "Qué discos poner de cada lado de la barra."],
  ];
  return (
    <section className="band"><div className="wrap">
      <h1>Calculadoras para entrenar y comer mejor</h1>
      <p className="lede">Gratis, rápidas y con la fórmula explicada.</p>
      <div className="tiles">{tools.map(([href, t, d]) => <a className="tile" key={href} href={href}><strong>{t}</strong><span>{d}</span></a>)}</div>
    </div></section>
  );
}
