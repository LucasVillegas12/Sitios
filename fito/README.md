# Fito 2

Equipo de agentes que hace videos cortos para FitCuenta, Historias y Psicología y mente.

- `agentes/<agente>/`: `ficha.md` (quién es y sus reglas), `lecciones.md` (lo aprendido), `ejemplos.md`. Se editan hablándole al agente desde el dashboard o a mano.
- `nichos/`: tono, público y reglas de cada nicho.
- `app/`: el dashboard (Cloudflare Workers + D1). Cloudflare la publica sola (Workers Builds) con cada cambio en main.
- `correr.mjs`: lo corre GitHub Actions cuando Lucas le escribe a un agente.
