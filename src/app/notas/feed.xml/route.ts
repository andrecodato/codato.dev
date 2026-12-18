import { notas } from "@/content/notas";
import { site } from "@/content/site";

export const dynamic = "force-static";

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export function GET() {
  const items = notas
    .map(
      (n) => `    <item>
      <title>${esc(n.title)}</title>
      <link>${site.url}/notas/${n.slug}/</link>
      <guid>${site.url}/notas/${n.slug}/</guid>
      <pubDate>${new Date(`${n.date}T12:00:00-03:00`).toUTCString()}</pubDate>
      <description>${esc(n.summary)}</description>
    </item>`,
    )
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Notas · codato.dev</title>
    <link>${site.url}/notas/</link>
    <atom:link href="${site.url}/notas/feed.xml" rel="self" type="application/rss+xml" />
    <description>${esc(site.description)}</description>
    <language>pt-BR</language>
${items}
  </channel>
</rss>
`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
