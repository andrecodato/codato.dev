// Registro das notas. Cada nota é um arquivo em src/content/notas/<slug>.mdx.
// Para publicar uma nova: crie o .mdx e adicione uma entrada aqui.

export interface Nota {
  slug: string;
  title: string;
  date: string; // AAAA-MM-DD
  summary: string;
  tags: string[];
}

export const notas: Nota[] = [
  {
    slug: "colofao",
    title: "Colofão: como este site é feito",
    date: "2026-12-17",
    summary:
      "Next.js 16 exportado como arquivos estáticos, um container nginx no Proxmox do lab e nenhum rastreador. As escolhas e o porquê de cada uma.",
    tags: ["web", "infra"],
  },
];

export const proximas = [
  "Risco existencial da IA: anotações de leitura sobre Roman Yampolskiy",
  "Echo Dot + Raspberry Pi: ligando o PC por voz com Wake-on-LAN",
];

export function formatDate(iso: string) {
  return new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "short", year: "numeric", timeZone: "UTC" })
    .format(new Date(`${iso}T00:00:00Z`))
    .replace(".", "");
}
