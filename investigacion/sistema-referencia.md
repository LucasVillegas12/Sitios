# The reference system ("Agency Machine") and how we replicate it

## What the video shows
1. **Before bed, the owner approves a "Plan de la noche"** with a row per agent and an "Aprobar plan" button.
2. **An orchestrator** distributes the work to 6 visible specialized agents (15 in total):
   - **Agente de Vídeo:** edits 10 videos (subtitles, cuts) and finishes at 03:00.
   - **Revisor:** checks each delivery (9/10 pass).
   - **Gestor de Tráfico:** sets up ad campaigns and leaves them PAUSED, waiting for OK.
   - **Espía de mercado:** finds the most viral content in the niche and the competitors' ads that are scaling, and writes a "dosier".
   - **Copy de Contenido:** writes scripts from the dosier.
   - **Social Media:** prepares posts and leaves them waiting for OK.
3. **In the morning, an "Entregas de la noche" panel** shows each delivery with an "Aprobar" button. Nothing gets published or spent without approval.
4. It runs on the user's own computer ("dejé el ordenador encendido"), with a live "agentes trabajando" screen.

## How it maps to ours
| Reference | Ours today | What's missing |
|---|---|---|
| Orchestrator | Fito (`fito-vigia.ps1` every 5 min + `claude -p` with AGENTE.md) | Split it into roles: one run per agent with its own prompt |
| Nightly plan + Aprobar | Fito chat with buttons | An "estado/plan-noche" doc + a Plan card in the app with Aprobar/Cambiar |
| Agente de Vídeo | Remotion engine (`videos/_motor`) + ElevenLabs voice | Batch mode: N reels per night from `ideas-videos.md` |
| Revisor | Me checking contact sheets by hand | A Revisor role: renders a sheet, checks the rules in `estilo-referencia-2.md`, approves or returns |
| Espía | `investigacion/` (manual) | A weekly role: searches viral reels and ads in the niche (WebSearch) → `investigacion/dosier-AAAA-MM-DD.md` |
| Copy | Scripts written by Fito | A Copy role that writes N scripts from the dosier in the reference's way of talking |
| Social Media | — | Prepares caption + hashtags + cover per reel, status "esperando OK" |
| Gestor de Tráfico | — | Out of scope for now (needs an ads account and money: ask before) |
| Entregas de la noche | Reels + Novedades tabs | An "Entregas" tab with Aprobar per item |
| Agentes trabajando | Fito status (estado/actual) | A per-agent panel with what each one is doing |

## Rebuild plan, piece by piece (Lucas approves it first)
1. **Roles:** `agentes/` with one prompt per agent (orquestador, video, revisor, espia, copy, social). The watcher runs the orchestrator; it calls each role in sequence.
2. **Plan de la noche:** at 22:00 the orchestrator writes `estado/plan-noche` (what each agent will do). The app shows it with Aprobar/Cambiar. Without approval, nothing runs.
3. **Night run:** Espía → Copy (3 scripts) → Vídeo (3 reels, `brasa` style) → Revisor (sheet + checklist) → Social (caption, hashtags, cover).
4. **Morning deliveries:** an "Entregas" tab in Fito with each reel/post and Aprobar/Cambiar buttons. Approve = it moves to "listo para publicar".
5. **Publishing:** for now Lucas publishes by hand (no Instagram API without a Business account and token, which is his decision).
6. **Ads:** not touched until Lucas says so and an account exists.
7. **Live panel:** "Agentes" card in Fito with each agent's state (sleeping / working / done).

Pending limit: headless runs can't write to the app DB without approval. Workaround in use: they write `app-pendiente.json` and I apply it from here. To be solved before step 4.
