// Dados gerais do site. Edite aqui: os componentes só leem.

export const site = {
  url: "https://codato.dev",
  name: "André Codato",
  fullName: "André Guilherme Cirino Codato",
  role: "Desenvolvedor, infraestrutura e IA",
  description:
    "André Codato constrói infraestrutura, software e gente. Lidera a reestruturação do InovaTECH, o laboratório de tecnologia da UNIPAR em Umuarama (PR), e segue para a pesquisa e a docência em IA.",
  location: "Umuarama, PR",
  coords: "23°46′S · 53°19′O",
  timezone: "America/Sao_Paulo",
  updated: "dezembro de 2026",
  // Deixe null para esconder. Preencha com o e-mail que quer público.
  email: null as string | null,
  links: {
    github: "https://github.com/andrecodato",
    linkedin: "https://www.linkedin.com/in/andrecodato",
  },
} as const;

export const nav = [
  { href: "/#projetos", label: "Projetos", n: "02" },
  { href: "/#laboratorio", label: "Laboratório", n: "03" },
  { href: "/#ensino", label: "Ensino", n: "04" },
  { href: "/#trajetoria", label: "Trajetória", n: "05" },
  { href: "/notas/", label: "Notas", n: "08" },
] as const;

export const now = {
  updated: "17 dez 2026",
  items: [
    { tag: "Lab", text: "Liderando a reestruturação do InovaTECH: rede, cluster, gestão e gente." },
    { tag: "Código", text: "Evoluindo o Inovabrain: pedidos de infraestrutura, SSO e gamificação." },
    { tag: "Infra", text: "Monitoração do cluster com InfluxDB + Grafana e firewall OPNsense." },
    { tag: "Faculdade", text: "Fechando ADS na UNIPAR e escolhendo a pós." },
    { tag: "Pesquisa", text: "Lendo Roman Yampolskiy sobre risco existencial da IA, como treino para o mestrado." },
    { tag: "Canal", text: "Renderizando episódios do Nota100% na RX 6700 XT." },
    { tag: "Maker", text: "Modelando o troféu do lab em OpenSCAD para a Ender 3." },
  ],
  paused: "ChromeCluster e IdleCampinho em pausa até as férias.",
};

export const stats = [
  { value: "3", unit: "nós", label: "no cluster Proxmox do lab" },
  { value: "~100", unit: "Chromebooks", label: "num Docker Swarm" },
  { value: "~80", unit: "jogadores", label: "na comunidade Umucraft" },
  { value: "10 mil+", unit: "impressões", label: "no post do ChromeCluster" },
  { value: "147", unit: "commits", label: "no Inovabrain" },
  { value: "26", unit: "features", label: "documentadas no Umucraft" },
];
