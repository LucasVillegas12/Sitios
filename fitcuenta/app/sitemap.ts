import type { MetadataRoute } from "next";
import { readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

// Recorre app/ y lista cada carpeta que tenga page.tsx: las páginas nuevas entran solas.
function pages(dir: string, base = ""): string[] {
  const out: string[] = [];
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (!statSync(full).isDirectory()) continue;
    const route = `${base}/${name}`;
    try { statSync(join(full, "page.tsx")); out.push(`${route}/`); } catch {}
    out.push(...pages(full, route));
  }
  return out;
}

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", ...pages(join(process.cwd(), "app"))].map((p) => ({ url: `${SITE_URL}${p}` }));
}
