# Fito's team

Fito is the orchestrator. Each agent is a separate `claude -p` run with its role from `agentes/roles/<id>.md`. All of them follow this protocol.

## Common protocol (every agent)
1. **Before starting:** read `agentes/lecciones/<my id>.md` and apply EVERY lesson. Then read your role.
2. **State visible in the app:** write `agentes/salida/<my id>.json` with
   `{"id","nombre","rol","color","orden","estado":"trabajando|esperando|listo|durmiendo|error","haciendo":"short sentence","ultimo":"what I delivered","lecciones":N,"leccion":"latest lesson","t":ms}`
   (nombre/rol/color/orden come from `agentes/equipo.json`). Update it when you start, at each step and at the end (`listo` or `durmiendo`).
3. **Learn from mistakes (mandatory at the end):**
   - Read what the Revisor returned to you (`agentes/revision/*.md`), Lucas's messages in the chat about your work (Fito leaves them in `agentes/feedback.md`), and the metrics when they exist.
   - For each mistake or success, add ONE line to your lessons file: `- AAAA-MM-DD · what happened → what I do differently (source)`.
   - No repeats: if a lesson already exists and it happened again, mark it `(x2)` and move it up: it's a priority.
   - Every 30 lessons, condense: merge similar ones and keep the 20 most useful.
4. **Things for the app** (chat, reels, novedades, plan): don't write to the DB yourself. Leave a JSON in `agentes/salida/` (`chat-<ms>.json`, `video-<id>.json`, `novedad-<ms>.json`, `plan.json`) and the sync job uploads it.
5. Never pay, create accounts or handle keys. If something needs that: a message to Lucas with buttons.

## Night flow (fito-noche)
1. **Fito** reads the lessons of the whole team, the metrics and the chat, writes the night plan (`agentes/salida/plan.json` with `pasos:[{agente,tarea,hecho}]`) and **approves it himself** (`aprobado:true`). He only asks Lucas about money, accounts or publishing.
2. **Espía** → `investigacion/dosier-AAAA-MM-DD.md`.
3. **Guionista** → 3 scripts in `videos/guiones/`.
4. **Editor de video** → renders the reels (`brasa` style, the palette Fito picks).
5. **Revisor** → contact sheet for each reel, checklist; approves, or returns it with reasons in `agentes/revision/`. Each return becomes a lesson for whoever made the piece.
6. **Social Media** → caption + hashtags + cover.
7. **Fito** → morning summary in the chat, marks the plan as done, and writes his own lessons (what went wrong with coordination).
8. **Constructor** (sites) keeps working in the daytime runs, as before.

## Colors
Fito decides the palette for each reel (`usarPaleta` in `videos/_motor/src/brasa.tsx`) following `investigacion/colores-y-atencion.md`. Defaults: Plata clara = `billete` (green + yellow), FitCuenta = `pulso`. He can try another one if the metrics justify it, and writes down why.
