// Oferta comercial da home: resultados, serviços e processo.

export const resultados = [
  { label: "Infraestrutura", value: "OpenStack → Proxmox", detail: "4 nós e ambientes entregues via Terraform" },
  { label: "Publicação segura", value: "0 portas abertas", detail: "serviços publicados por um túnel Cloudflare" },
  { label: "Software", value: "Inovabrain", detail: "provisiona LXC no Proxmox via Terraform" },
  { label: "Observabilidade", value: "Zabbix + Grafana", detail: "monitoração do cluster com login via Inovabrain" },
] as const;

export const servicos = [
  {
    id: "infraestrutura",
    n: "01",
    kicker: "Infraestrutura",
    icon: "infra",
    title: "Infraestrutura e automação",
    short: "Proxmox, Docker, rede, deploy e monitoramento. DevOps na prática: ambientes que se criam sozinhos.",
    tags: ["Proxmox VE", "Docker", "Terraform", "CI/CD", "DevOps", "Rede"],
    lead: "Para quem depende de servidores e quer parar de apagar incêndio.",
    text: "Coloco a infraestrutura no lugar com práticas de DevOps — virtualização, infraestrutura como código, deploy e monitoramento — e deixo os ambientes repetíveis o bastante para não dependerem de trabalho manual.",
    items: [
      "Cluster Proxmox VE e virtualização (VMs e containers)",
      "Docker, deploy contínuo e ambientes reproduzíveis",
      "Rede, firewall e acesso remoto seguro",
      "Monitoramento, backup e alertas",
      "Provisionamento automático com Terraform",
    ],
    proof: [{ label: "Ver o case PVE-Inovatech", href: "/projetos/pve-inovatech/" }],
  },
  {
    id: "sistemas",
    n: "02",
    kicker: "Sistemas",
    icon: "systems",
    title: "Sistemas e sites sob medida",
    short: "Do banco à interface: sistemas web, migração de legado e integrações.",
    tags: ["Next.js", "NestJS", "PostgreSQL", "TypeScript"],
    lead: "Para quem precisa de um sistema que acompanhe a operação — ou de tirar o legado do lugar.",
    text: "Desenvolvo do banco de dados à interface, com autenticação, integrações e deploy. Quando o sistema já existe, a migração acontece módulo a módulo, sem parar a operação.",
    items: [
      "Sistemas web sob medida (Next.js, NestJS, PostgreSQL)",
      "Migração de sistemas legados módulo a módulo",
      "Autenticação, permissões e integrações",
      "Painéis, relatórios e geração de PDF",
      "Deploy, CI/CD e manutenção",
    ],
    proof: [
      { label: "Ver o case Inovabrain", href: "/projetos/inovabrain/" },
      { label: "Ver o case Sistema de negócios", href: "/projetos/sistema-de-negocios/" },
    ],
  },
] as const;

export const processo = [
  {
    n: "01",
    title: "Conversa",
    text: "Você conta o problema e o contexto pelo WhatsApp. Já na primeira conversa eu digo se consigo ajudar e o que faria sentido.",
  },
  {
    n: "02",
    title: "Proposta",
    text: "Escopo, prazo e preço por escrito, antes de qualquer linha de código.",
  },
  {
    n: "03",
    title: "Execução",
    text: "Entregas em ciclos curtos, com ambiente de teste e acompanhamento de perto.",
  },
  {
    n: "04",
    title: "Entrega",
    text: "Tudo documentado e repassado para a sua equipe seguir sem depender de mim.",
  },
] as const;
