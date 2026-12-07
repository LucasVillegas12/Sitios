# Voces que podemos agregar (Editor de video, 2026-12-07)

Hoy: ElevenLabs "Fernando" (voces.json) y, sin clave, edge-tts `es-AR-TomasNeural`.

## Gratis (edge-tts, sin cuenta)
| Voz | Acento | Uso sugerido |
|---|---|---|
| es-AR-TomasNeural | rioplatense, hombre | actual por defecto |
| es-AR-ElenaNeural | rioplatense, mujer | segunda voz para diálogos / FitCuenta |
| es-UY-MateoNeural | uruguayo, hombre | suena rioplatense, alternativa a Tomás |
| es-UY-ValentinaNeural | uruguaya, mujer | alternativa a Elena |
| es-MX-JorgeNeural / es-MX-DaliaNeural | neutro latino | si FitCuenta apunta a toda Latam |
Fuente: lista de voces de Edge TTS (https://github.com/FoloToy/folotoy-server-self-hosting/wiki/Edge%E2%80%90TTS%E2%80%90Voices).

## ElevenLabs (necesita la clave que ya usa Lucas)
- La biblioteca tiene voces con acento argentino filtrables (https://elevenlabs.io/es/voice-library, https://elevenlabs.io/es/text-to-speech/argentine-accent). Propuesta: elegir 1 mujer argentina para FitCuenta y dejar Fernando para Plata clara.
- No elijo voice_id a ciegas: hay que escuchar. Pendiente de que Lucas elija entre 2-3 muestras.

## Cambio hecho
`voces.json` ahora tiene `alternativas` con las voces edge-tts de arriba; `voz.mjs` sigue usando `voz` del guion, así que alcanza con poner `"voz":"es-AR-ElenaNeural"` en un guion.
