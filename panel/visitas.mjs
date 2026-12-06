// Baja de Cloudflare Web Analytics las visitas de los últimos 30 días de todos los sitios.
// Necesita CF_API_TOKEN (permiso: Account Analytics Read) y CF_ACCOUNT_ID.
import { writeFileSync, mkdirSync } from "node:fs";
const { CF_API_TOKEN: token, CF_ACCOUNT_ID: cuenta } = process.env;
if (!token || !cuenta) { console.log("Falta CF_API_TOKEN o CF_ACCOUNT_ID: no bajo visitas."); process.exit(0); }
const dia = (n) => new Date(Date.now() - n * 864e5).toISOString().slice(0, 10);
const query = `query($cuenta: String!, $desde: Date!, $hasta: Date!) { viewer { accounts(filter: {accountTag: $cuenta}) {
  rumPageloadEventsAdaptiveGroups(limit: 5000, filter: {date_geq: $desde, date_leq: $hasta}) {
    count sum { visits } dimensions { date requestHost requestPath countryName deviceType refererHost } } } } }`;
const r = await fetch("https://api.cloudflare.com/client/v4/graphql", {
  method: "POST", headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
  body: JSON.stringify({ query, variables: { cuenta, desde: dia(30), hasta: dia(0) } }),
});
const j = await r.json();
if (j.errors?.length) { console.error(JSON.stringify(j.errors)); process.exit(1); }
const filas = (j.data.viewer.accounts[0]?.rumPageloadEventsAdaptiveGroups || []).map((g) => ({
  sitio: g.dimensions.requestHost.split(".")[0], fecha: g.dimensions.date, pagina: g.dimensions.requestPath,
  pais: g.dimensions.countryName, dispositivo: g.dimensions.deviceType, origen: g.dimensions.refererHost || "directo",
  vistas: g.count, visitas: g.sum.visits,
}));
mkdirSync(new URL("./datos/", import.meta.url), { recursive: true });
writeFileSync(new URL("./datos/visitas.json", import.meta.url), JSON.stringify(filas, null, 1));
console.log(`${filas.length} filas de visitas`);
