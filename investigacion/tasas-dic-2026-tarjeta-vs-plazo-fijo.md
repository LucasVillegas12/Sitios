# Tasas diciembre 2026: tarjeta vs plazo fijo (para guita-tarjeta-o-invertir)

Escrito el 2026-12-07 por el Espía. **Estado: INCOMPLETO. La tarjeta de diciembre no está verificada. Fito tiene que decidir antes del guion.**

## Plazo fijo (dato fresco, con fecha)
- BCRA, plazo fijo a 30 días, "cotización de mercado": **21,67 % TNA al 03/12/2026** (02/12: 20,30 %; 01/12: 20,86 %; 30/11: 21,44 %).
- TEA calculada por mí (30 días, capitalización mensual): **≈ 24,0 %**. Es un cálculo propio; la página no publica TEA.
- Fuente leída: https://veredicta.com.ar/valores/tasa-plazo-fijo (copia diaria de la serie del BCRA). Verificación oficial: https://www.bcra.gob.ar/plazos-fijos-online/
- Por banco al 03/12 (BCRA vía MDZ, no pude abrirla: 403): Nación 19,25 %, Galicia 18,25 %. Solo se leyó en el resumen del buscador.

## Tarjeta (SIN dato verificado de diciembre)
- El BCRA publica la tasa de financiación de tarjetas en la hoja "Tarjetas" de la serie de tasas (comunicación B 13264, información de noviembre, ciclo de diciembre). Descargué los PDF (BCRA B 13264, Amex Dic-2026, Banco Provincia "tasas frecuentes") pero **no pude leer su texto**: están comprimidos y acá no hay poppler ni permiso para decodificarlos.
- Cifras que andan en medios, **contradictorias y no oficiales**; no usar hasta confirmar:
  - anses.blog (7/12/2026): referencia 64,43 % y tope no bancarias 80,54 % para resúmenes de diciembre.
  - Rankia (noviembre): tope no bancarias 78,94 % TNA.
  - Banco Provincia (resumen de buscador): saldos de tarjeta 35 % TNA en sept. y oct., sin diciembre.
  - Esas cifras no son del mismo tipo (tope, referencia, tasa de un banco) y no se pueden mezclar.

## NO USAR
- Amex agosto 2026 (82,92 % TNA / 122,96 % TEA) y plazo fijo mayo 2026 (31-36 %): otro mes, ya no sirven. Mezclar meses fue lo que objetó el Revisor.
- 129 % TNA / 246 % TEA (mayo 2026), 72,56 % (enero 2026), TNA 15,5 % de Banco Nación sin fecha.

## Qué hace falta
Una tasa de tarjeta de diciembre 2026 con fuente oficial única (idealmente el mismo BCRA: hoja "Tarjetas" de tasser.xls, o el PDF de Amex diciembre) y leída como texto. Opciones: (1) alguien abre el PDF/Excel y pega las dos cifras; (2) se toma el tope BCRA de diciembre si Fito lo confirma. Mientras tanto el guion solo puede afirmar, con fuente, el plazo fijo (≈ 21,7 % TNA, ≈ 24 % TEA al 3/12) y no una comparación numérica.

## Actualización 2026-12-07 (segunda pasada del Espía)
- B 13264 (BCRA, 20/11/2026) ubicada y bajada por el lector web (se guardó el binario). Es la comunicación tipo C "automática": el texto está en streams comprimidos. Escribí `agentes/herramientas/pdftexto.py` (zlib) pero `python3 -I` pide aprobación en esta corrida y no se concedió: **no pude decodificarlo**. La cifra sigue sin verificarse.
- Único dato de diciembre hallado: tope 80,54 % (titular de anses.blog). Es un blog, no el BCRA: no se usa como cifra oficial. El 63,15 % de B 13251 es de octubre/noviembre: otro mes, no mezclar.
- Desbloqueo: aprobar `python3 -I agentes/herramientas/pdftexto.py <ruta del pdf>` (ruta del PDF: la que figura en tool-results de esta corrida) o que Lucas pegue la cifra de la hoja Tarjetas. Plazo fijo sigue válido: 21,67 % TNA / ~24 % TEA al 3/12 (bcra.gob.ar/plazos-fijos-online).
