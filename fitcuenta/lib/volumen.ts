/** Volumen semanal por músculo = series efectivas por sesión × sesiones por semana. */
export const seriesSemana = (porSesion: number, sesiones: number) => porSesion * sesiones;

export type Nivel = "bajo" | "medio" | "alto";
/** Schoenfeld, Ogborn y Krieger 2017 (J Sports Sci 35:1073): < 5, 5 a 9 y ≥ 10 series semanales por músculo. */
export const nivelVolumen = (series: number): Nivel => (series >= 10 ? "alto" : series >= 5 ? "medio" : "bajo");

/** Series por sesión necesarias para llegar a una meta semanal con una frecuencia dada. */
export const seriesParaMeta = (meta: number, sesiones: number) => Math.ceil(meta / sesiones);
