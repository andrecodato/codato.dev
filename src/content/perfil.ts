// Formação, trajetória, stack e o que fica fora do terminal (página /sobre).

export const agora = {
  items: [
    { tag: "Lab", text: "À frente da reestruturação do InovaTECH: rede, cluster, gestão e equipe." },
    { tag: "Código", text: "Evoluindo o Inovabrain: pedidos de infraestrutura, SSO e gamificação." },
    { tag: "Infra", text: "Monitoração do cluster com Zabbix + Grafana e firewall OPNsense." },
    { tag: "Faculdade", text: "Fechando ADS na UNIPAR e escolhendo a pós." },
    { tag: "Pesquisa", text: "Lendo Roman Yampolskiy sobre risco existencial da IA, como treino para o mestrado." },
    { tag: "Canal", text: "Renderizando episódios do Nota100% na RX 6700 XT." },
    { tag: "Maker", text: "Modelando o troféu do lab em OpenSCAD para a Ender 3." },
  ],
  paused: "ChromeCluster e IdleCampinho em pausa até as férias.",
};

export const ensino = {
  goal:
    "A meta é dar aula na UNIPAR, onde a minha família tem raízes, e ajudar a transformar os cursos de tecnologia por dentro.",
  blocks: [
    {
      tag: "Oficina",
      title: "Docker na Prática",
      text: "Quatro horas para o primeiro semestre, com 34 slides e plano de ensino. O exercício final é subir o Bolinha Wars, um jogo multiplayer em Node e Socket.io, com docker-compose.",
      meta: "4h · 34 slides",
    },
    {
      tag: "Oficina",
      title: "Git & GitHub",
      text: "Deck interativo em arquivo único, que roda offline no laboratório.",
      meta: "deck interativo",
    },
    {
      tag: "Canal",
      title: "Nota100%",
      text: "Vídeos longos e Shorts com o que cai na prova: OSI, tríade CIA, SQL joins, subnetting, criptografia, firewall e IDS.",
      meta: "YouTube · TikTok",
      href: "/projetos/nota100/",
    },
    {
      tag: "Extensão",
      title: "Segurança digital para a comunidade",
      text: "Wi-Fi doméstico e público, golpes, phishing e HTTPS, num cartaz A3 com QR code pensado para uma praça pública de Umuarama.",
      meta: "PACEX",
    },
    {
      tag: "Extensão",
      title: "Lixo eletrônico",
      text: "Projeto de extensão sobre descarte de eletrônicos, feito com o João Pedro.",
      meta: "PACEX I",
    },
    {
      tag: "Proposta",
      title: "Gincana-hackathon de encerramento",
      text: "Das 19h às 6h: games, sumô de robôs, CTF, montagem de PCs e corujão. Um evento para o curso inteiro sair da sala.",
      meta: "19h → 6h",
    },
  ],
  research: {
    title: "Risco existencial da IA",
    text: "Estudo a partir do trabalho de Roman Yampolskiy, como treino para o mestrado. Os textos saem aqui nas notas e, se ficarem bons, em outros lugares também.",
  },
  coursework: [
    "Semáforo com mapas de Karnaugh no Logisim",
    "Prototipagem com Arduino",
    "Auditoria de WPA2 em laboratório controlado (airodump-ng, hashcat)",
    "OSINT em rede de treino",
  ],
};

export const trajetoria = [
  {
    when: "2022 — 2026",
    title: "Sócio da Hamburgueria O Porão",
    text: "Quatro anos tocando um negócio de verdade: operação, fornecedor, caixa e marca.",
  },
  {
    when: "Graduação",
    title: "Análise e Desenvolvimento de Sistemas · UNIPAR",
    text: "Na reta final. O diploma formaliza o que eu já fazia e abre a porta para a pós.",
  },
  {
    when: "Primeira passagem",
    title: "Estagiário no InovaTECH",
    text: "Nuvem OpenStack em hardware doado e o ChromeCluster com ~100 Chromebooks.",
  },
  {
    when: "Nov 2026",
    title: "De volta ao InovaTECH, à frente da reestruturação técnica",
    text: "Responsável pela reestruturação do laboratório: cluster Proxmox, Inovabrain, rede, gestão e equipe.",
    current: true,
  },
  {
    when: "Próximo",
    title: "Pós, mestrado em IA e docência",
    text: "Pesquisa em risco existencial da IA, de olho na Engenharia de IA que a UNIPAR abre em 2027.",
    future: true,
  },
];

export const stack = [
  {
    group: "Software",
    items: ["TypeScript", "Next.js", "React 19", "Node.js", "NestJS", "Express", "Astro", "Prisma", "PostgreSQL", "Java", "Python", "Go", "Electron", "Vitest"],
  },
  {
    group: "Infra, DevOps & redes",
    items: ["Proxmox VE", "LXC / KVM", "Docker · Compose · Swarm", "Terraform", "GitHub Actions", "nginx", "Cloudflare Tunnel", "OPNsense", "Zabbix", "Grafana", "TrueNAS", "MikroTik", "Debian"],
  },
  {
    group: "IA",
    items: ["LLMs locais (Ollama)", "ROCm + PyTorch", "TTS local (Piper, XTTS)", "Whisper", "Agentes", "Hardening contra prompt injection"],
  },
  {
    group: "Hardware & maker",
    items: ["Arduino", "Raspberry Pi", "Impressão 3D", "OpenSCAD", "Logisim", "Servidores Dell e HP"],
  },
  {
    group: "Criação",
    items: ["Illustrator", "Photoshop", "Edição de vídeo", "Produção musical", "Identidade visual"],
  },
];

export const alem = [
  {
    tag: "Negócios",
    title: "O Porão",
    text: "Hamburgueria artesanal em Umuarama, sociedade de 2022 a 2026 — onde aprendi a ler caixa, escala e gente.",
  },
  {
    tag: "Música",
    title: "Produção e barulho",
    text: "Produção musical e a RABISCO, banda de grindcore experimental.",
  },
  {
    tag: "Comunidades",
    title: "Gente jogando junto",
    text: "Os ~80 jogadores do Umucraft e a turma do IdleCampinho no Discord e no WhatsApp.",
  },
  {
    tag: "Homelab",
    title: "Silício em casa",
    text: "Ryzen 5 3600 com RX 6700 XT para modelos locais, um PowerEdge T410, um Raspberry Pi rodando bot com PM2 e um notebook com Debian e KDE Plasma 6.",
  },
];
