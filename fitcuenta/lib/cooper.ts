/** VO2 máx. estimado (ml/kg/min) con el test de Cooper de 12 minutos. Cooper KH, JAMA 1968;203(3):201-204. */
export const vo2Cooper = (metros: number) => (metros - 504.9) / 44.73;

/** Distancia necesaria en 12 minutos para un VO2 máx. dado. */
export const metrosParaVo2 = (vo2: number) => vo2 * 44.73 + 504.9;

/** Ritmo medio (s/km) del test. */
export const ritmoCooper = (metros: number) => (12 * 60 * 1000) / metros;

/** METs máximos: 1 MET = 3,5 ml/kg/min. */
export const mets = (vo2: number) => vo2 / 3.5;
