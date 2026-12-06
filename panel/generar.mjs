// Junta los datos de todos los sitios del repo para el panel.
// Uso: node panel/generar.mjs  → escribe panel/datos/herramientas.json y actividad.json
import { readdirSync, readFileSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { execSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const raiz = join(dirname(fileURLToPath(import.meta.url)), "..");
const herramientas = [], actividad = [];

for (const sitio of readdirSync(raiz)) {
  const backlog = join(raiz, sitio, "backlog.md");
  if (!existsSync(backlog)) continue;
  let url = "";
  const site = join(raiz, sitio, "lib", "site.ts");
  if (existsSync(site)) url = (readFileSync(site, "utf8").match(/"(https:[^"]+)"/) || [])[1] || "";
  for (const l of readFileSync(backlog, "utf8").split("\n")) {
    const c = l.split("|").map((s) => s.trim());
    if (c.length < 6 || !/^\d+$/.test(c[1])) continue;
    const estado = c[4].split(" (")[0].split(":")[0];
    herramientas.push({ sitio, url, orden: Number(c[1]), herramienta: c[2], categoria: c[3], estado, detalle: c[4] });
  }
  const diario = join(raiz, sitio, "diario");
  if (!existsSync(diario)) continue;
  for (const f of readdirSync(diario).filter((f) => /^\d{4}-\d\d-\d\d.*\.md$/.test(f))) {
    for (const bloque of readFileSync(join(diario, f), "utf8").split(/^# /m).slice(1)) {
      const [titulo, ...resto] = bloque.split("\n");
      const campo = (n) => (resto.find((r) => r.startsWith(`- ${n}:`)) || "").replace(`- ${n}:`, "").trim();
      actividad.push({ sitio, fecha: titulo.slice(0, 10), corrida: titulo.split("·")[1]?.trim() || "", hizo: campo("Hice"), controles: campo("Controles"), sigue: campo("Sigue") });
    }
  }
}
const cambios = [];
for (const sitio of [...new Set(herramientas.map((h) => h.sitio))]) {
  const log = execSync(`git log --date=short --pretty=format:%ad%x09%aI%x09%s -- ${sitio}`, { cwd: raiz, encoding: "utf8" });
  for (const l of log.split("\n").filter(Boolean)) { const [fecha, momento, ...m] = l.split("\t"); cambios.push({ sitio, fecha, momento, mensaje: m.join("\t") }); }
}
actividad.sort((a, b) => (a.fecha < b.fecha ? 1 : a.fecha > b.fecha ? -1 : 0));
const out = join(raiz, "panel", "datos");
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "herramientas.json"), JSON.stringify(herramientas, null, 1));
writeFileSync(join(out, "cambios.json"), JSON.stringify(cambios, null, 1));
writeFileSync(join(out, "actividad.json"), JSON.stringify(actividad, null, 1));
console.log(`${cambios.length} cambios, ${herramientas.length} herramientas, ${actividad.length} corridas`);
