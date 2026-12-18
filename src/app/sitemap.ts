import type { MetadataRoute } from "next";
import { caseStudies } from "@/content/projects";
import { notas } from "@/content/notas";
import { site } from "@/content/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date("2026-12-18");
  return [
    { url: `${site.url}/`, lastModified: now, changeFrequency: "monthly", priority: 1 },
    { url: `${site.url}/projetos/`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    ...caseStudies.map((p) => ({ url: `${site.url}/projetos/${p.slug}/`, lastModified: now, priority: 0.7 })),
    { url: `${site.url}/sobre/`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${site.url}/ensino/`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${site.url}/notas/`, lastModified: now, changeFrequency: "weekly", priority: 0.6 },
    ...notas.map((n) => ({ url: `${site.url}/notas/${n.slug}/`, lastModified: new Date(n.date), priority: 0.5 })),
  ];
}
