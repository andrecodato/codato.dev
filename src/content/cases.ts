// Textos curtos dos cards de case da home (Problema → O que fiz → Resultado).
// O resultado exibido é a primeira métrica de cada projeto em projects.ts.

export const homeCases = [
  {
    slug: "inovabrain",
    problem: "Cada ambiente novo exigia alguém criando uma VM na mão.",
    work: "Portal que transforma um pedido aprovado em container no Proxmox via Terraform.",
  },
  {
    slug: "pve-inovatech",
    problem: "O laboratório rodava em OpenStack sobre hardware doado, difícil de operar e de ensinar.",
    work: "Cluster Proxmox de quatro nós com templates, Terraform, monitoramento e túnel Cloudflare — sem abrir porta.",
  },
  {
    slug: "sistema-de-negocios",
    problem: "Orçamentos, financeiro e agendamento viviam em HTML e JavaScript puro.",
    work: "Migração módulo a módulo para Next.js, com conciliação bancária por OFX e PDF.",
  },
] as const;
