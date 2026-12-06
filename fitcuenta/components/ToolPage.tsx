import { SITE_URL } from "@/lib/site";
import type { ReactNode } from "react";
export default function ToolPage({ title, lede, path, crumb, children, updated = "2026-12-05" }: { title: string; lede: string; path: string; crumb: string; children: ReactNode; updated?: string }) {
  const ld = [
    { "@context": "https://schema.org", "@type": "WebApplication", name: title, url: `${SITE_URL}${path}`, applicationCategory: "HealthApplication", operatingSystem: "Web", inLanguage: "es", offers: { "@type": "Offer", price: "0", priceCurrency: "USD" }, dateModified: updated },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Inicio", item: `${SITE_URL}/` }, { "@type": "ListItem", position: 2, name: crumb, item: `${SITE_URL}${path}` }] },
  ];
  return (
    <section className="band"><div className="wrap">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <h1>{title}</h1>
      <p className="lede">{lede}</p>
      {children}
      <p className="note" style={{ marginTop: 24 }}>Actualizado el {new Date(updated + "T12:00:00").toLocaleDateString("es", { day: "numeric", month: "long", year: "numeric" })}.</p>
    </div></section>
  );
}
