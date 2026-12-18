// Os marcados com `featured` ganham card na home; os que têm `study`
// ganham página própria em /projetos/<slug>/. Os demais aparecem no índice.

export type Status = "ativo" | "no-ar" | "pausado" | "planejado" | "concluido";
export type Area = "Infra" | "Web" | "IA" | "Games" | "Ensino" | "Maker" | "Design";

export const statusLabel: Record<Status, string> = {
  ativo: "Ativo",
  "no-ar": "No ar",
  pausado: "Pausado",
  planejado: "Planejado",
  concluido: "Concluído",
};

export const areas: Area[] = ["Infra", "Web", "IA", "Games", "Ensino", "Maker", "Design"];

export type Glyph = "brain" | "cluster" | "ledger" | "blocks" | "wave" | "swarm" | "shield";

export interface Project {
  slug: string;
  title: string;
  kicker: string;
  summary: string;
  year?: string;
  status: Status;
  areas: Area[];
  stack: string[];
  featured?: boolean;
  glyph?: Glyph;
  role?: string;
  metrics?: { value: string; label: string }[];
  links?: { label: string; href: string }[];
  study?: {
    context: string;
    built: string[];
    architecture?: { layer: string; detail: string }[];
    decisions?: string[];
    next?: string[];
  };
}

export const projects: Project[] = [
  {
    slug: "inovabrain",
    title: "Inovabrain",
    kicker: "Do pedido ao servidor pronto",
    summary:
      "Portal interno do InovaTECH que transforma um projeto de aluno aprovado em container no Proxmox, provisionado por Terraform — sem ninguém criar VM na mão.",
    year: "2026",
    status: "ativo",
    areas: ["Web", "Infra"],
    stack: ["NestJS 11", "Prisma", "PostgreSQL 16", "React 19", "Vite", "Terraform", "Proxmox VE", "Docker Compose", "GitHub Actions", "nginx"],
    featured: true,
    glyph: "brain",
    role: "Idealizador, arquiteto e mantenedor. Revisa e aprova os PRs da equipe.",
    metrics: [
      { value: "LXC", label: "sob demanda, via Terraform" },
      { value: "SSO", label: "OIDC próprio para o Grafana" },
    ],
    links: [{ label: "inovabrain.codato.dev", href: "https://inovabrain.codato.dev" }],
    study: {
      context:
        "As regras do lab, os projetos e quem roda o quê no cluster estavam espalhados, e parte só existia na cabeça de quem montou. O Inovabrain junta a operação do InovaTECH num lugar só e transforma pedido de aluno em infraestrutura de verdade, sem ninguém criar VM na mão.",
      built: [
        "Cadastro com conta institucional da UNIPAR, times e projetos com fluxo de aprovação.",
        "Kanban com arrastar e soltar, roadmap, gamificação e inventário do laboratório.",
        "Pedido de infraestrutura: projeto aprovado vira um LXC clonado de um template no Proxmox via Terraform, com as credenciais guardadas criptografadas.",
        "Provedor OIDC próprio: o Grafana do lab faz login com a conta do Brain.",
        "Deploy contínuo: merge na main dispara um runner self-hosted que sobe a stack com Docker Compose, mantida no boot por systemd.",
      ],
      architecture: [
        { layer: "Interface", detail: "React 19 + Vite, servido por nginx com CSP estrita" },
        { layer: "API", detail: "NestJS 11 + Prisma, JWT, rate limit e helmet" },
        { layer: "Dados", detail: "PostgreSQL 16" },
        { layer: "Provisionamento", detail: "Terraform → Proxmox VE, a partir de um template LXC" },
        { layer: "Observabilidade", detail: "Prometheus/InfluxDB + Grafana ficam fora; o Brain consome só um resumo" },
      ],
      decisions: [
        "Não existe conta administrativa padrão: o primeiro SYSADMIN nasce de um seed que roda uma vez e nunca sobrescreve senha.",
        "A API se recusa a subir com segredo vazio, curto ou com valor de exemplo, e o pipeline faz a mesma checagem antes do build.",
        "CSP com script-src 'self', sem 'unsafe-inline'. O HSTS só liga atrás de proxy TLS, para não prender um host de laboratório em HTTPS sem certificado.",
        "A política de senha é espelhada entre API e front e publicada ao gerenciador de senhas do navegador pelo atributo passwordrules.",
        "A monitoração mora fora do Brain: se ele cair, os alertas continuam de pé.",
      ],
    },
  },
  {
    slug: "pve-inovatech",
    title: "PVE-Inovatech",
    kicker: "O cluster que segura o lab",
    summary:
      "Substituiu a antiga nuvem OpenStack por três nós Proxmox VE: site do laboratório, Inovabrain, monitoração, túnel Cloudflare, jogos e ambientes de alunos no mesmo cluster.",
    year: "2026",
    status: "ativo",
    areas: ["Infra"],
    stack: ["Proxmox VE", "LXC", "KVM", "Terraform", "Zabbix", "Grafana", "Cloudflare Tunnel", "TrueNAS", "OPNsense"],
    featured: true,
    glyph: "cluster",
    role: "Administra o cluster e a rede do laboratório.",
    metrics: [
      { value: "0", label: "portas abertas para publicar serviço" },
      { value: "3", label: "nós Proxmox" },
      { value: "1", label: "túnel para todos os serviços públicos" },
    ],
    study: {
      context:
        "O lab começou numa nuvem OpenStack (Kolla-Ansible multinode) montada em hardware doado: Dell C6100, blades HP BL460c e storage IBM DS3524. Essa fase ficou para trás. Hoje tudo roda num cluster Proxmox de três nós, mais simples de operar e de ensinar.",
      built: [
        "Cluster de três nós com storage padronizado em todos eles e um pool separado só para os alunos.",
        "Template LXC que o Inovabrain clona via Terraform para entregar ambientes sob demanda.",
        "Um único container cloudflared publica os serviços em *.codato.dev sem abrir porta no firewall.",
        "Observabilidade com Zabbix e Grafana, com login no Grafana pela conta do Inovabrain.",
        "Firewall OPNsense na borda da rede do lab.",
      ],
      decisions: [
        "Serviço público sai por túnel, não por porta aberta: menos superfície exposta numa rede universitária.",
        "Projeto de aluno nasce de template, em pool próprio. Ninguém cria VM na mão.",
        "Na proposta de rede, projetos pessoais ficam numa VLAN separada dos serviços do lab.",
      ],
      next: [
        "Distribuir a carga: hoje o pve3 concentra quase todos os serviços.",
        "Monitorar o próprio Proxmox com InfluxDB + Grafana num LXC dedicado.",
      ],
    },
  },
  // TODO(revisar): contexto, papel e decisões deste case foram derivados do
  // resumo existente do projeto. Confirmar os detalhes antes de divulgar.
  {
    slug: "sistema-de-negocios",
    title: "Sistema de negócios",
    kicker: "Software que acompanha a operação",
    summary:
      "Orçamentos, financeiro e agendamento de uma operação real migrando de HTML/JS puro para Next.js, módulo a módulo, com conciliação bancária por OFX e PDF.",
    year: "2026",
    status: "ativo",
    areas: ["Web"],
    stack: ["Next.js", "TypeScript", "PostgreSQL"],
    featured: true,
    glyph: "ledger",
    role: "Desenvolvedor responsável pela migração e evolução do sistema.",
    metrics: [
      { value: "3", label: "módulos: orçamento, financeiro e agendamento" },
      { value: "OFX", label: "conciliação bancária" },
      { value: "PDF", label: "documentos gerados pelo sistema" },
    ],
    study: {
      context:
        "Orçamentos, financeiro e agendamento nasceram como uma aplicação em HTML e JavaScript puro. Em vez de reescrever tudo de uma vez, a migração para Next.js acontece módulo a módulo, no padrão strangler fig: o sistema novo entra no ar ao lado do antigo e assume uma parte da operação de cada vez.",
      built: [
        "Migração incremental de HTML/JS puro para Next.js, um módulo por vez.",
        "Orçamentos, financeiro e agendamento no mesmo sistema.",
        "Conciliação bancária a partir de arquivos OFX.",
        "Geração de documentos em PDF.",
      ],
      architecture: [
        { layer: "Interface", detail: "Next.js + TypeScript" },
        { layer: "Dados", detail: "PostgreSQL" },
        { layer: "Integrações", detail: "Leitura de extrato OFX e geração de PDF" },
      ],
      decisions: [
        "Trocar o sistema por partes, mantendo o legado no ar enquanto cada módulo novo assume a sua parte.",
        "Conciliação bancária via OFX, o formato que os bancos já exportam, em vez de digitação manual do extrato.",
      ],
    },
  },
  {
    slug: "umucraft",
    title: "Umucraft Minerama",
    kicker: "Servidor de comunidade tratado como produto",
    summary:
      "A rede Minecraft da comunidade: cerca de 80 jogadores e duas temporadas por ano. Plugins próprios em Java 25, site com login pela conta do jogo, launcher próprio, CI/CD e wiki atualizada em todo PR.",
    year: "2026",
    status: "ativo",
    areas: ["Games", "Infra", "Web"],
    stack: ["Java 25", "Paper 26.3", "Velocity", "PostgreSQL 17", "Gradle", "Astro 5", "NestJS 11", "Electron", "Docker", "GitHub Actions"],
    glyph: "blocks",
    role: "Criador, desenvolvedor dos plugins e da infraestrutura, administrador da comunidade.",
    metrics: [
      { value: "~80", label: "jogadores" },
      { value: "26", label: "features documentadas" },
      { value: "2×", label: "temporadas por ano" },
    ],
    study: {
      context:
        "Servidor de Minecraft costuma ser uma pilha de plugins de terceiros e configuração na mão. O Umucraft é tratado como produto: roadmap de features, plugins próprios, banco relacional, deploy automático e documentação para os jogadores.",
      built: [
        "Rede em Docker: Velocity como proxy na frente de um SMP Paper, com PostgreSQL 17 e um schema por domínio (core, economia, loja, votos, progresso, social, analytics).",
        "Monorepo Gradle de plugins próprios (auth, core, economia…), com migrações versionadas dentro de cada plugin.",
        "Site em Astro 5 com API NestJS: status do servidor, login com a conta do jogo (Argon2), vitrine e painel de admin.",
        "Gerenciador TUI em Bash e PowerShell: dashboard ao vivo (TPS, CPU/RAM, jogadores), console RCON, psql, backup e restore.",
        "Launcher em Electron que sincroniza mods por manifest, baixa o Java sozinho e suporta Forge.",
        "Push na main builda os plugins e reinicia o servidor através de um runner self-hosted na VM do Proxmox.",
      ],
      architecture: [
        { layer: "Borda", detail: "Velocity (proxy) com autenticação própria" },
        { layer: "Jogo", detail: "Paper 26.3 + plugins próprios em Java 25" },
        { layer: "Dados", detail: "PostgreSQL 17, um schema por domínio" },
        { layer: "Web", detail: "Astro 5 (estático, nginx) + API NestJS" },
        { layer: "Entrega", detail: "GitHub Actions → runner self-hosted → Docker Compose" },
      ],
      decisions: [
        "A VM só tem HDD: nada de escrita síncrona na thread principal. Cache em memória, operações assíncronas e inserts em lote.",
        "100% jogável sem pagar: o apoio compra só cosmético e conforto, nunca vantagem. Sem caixa aleatória paga.",
        "Uma feature, uma branch, um PR, e todo PR atualiza a wiki dos jogadores junto com o código.",
        "Recriar plugin de terceiro só em clean room: o comportamento serve de referência, o código nunca.",
      ],
    },
  },
  {
    slug: "nota100",
    title: "Nota100%",
    kicker: "Uma fábrica de aulas em vídeo",
    summary:
      "Canal de vídeos sobre computação (modelo OSI, SQL injection, subnetting, Big-O) produzidos por um pipeline que roda no meu PC: roteiro em JSON, voz sintetizada, animação por cena, render e postagem automática.",
    year: "2026",
    status: "ativo",
    areas: ["IA", "Ensino"],
    stack: ["Python", "Piper", "XTTS", "Whisper", "HyperFrames", "GSAP", "Three.js", "ffmpeg", "Playwright", "ROCm"],
    glyph: "wave",
    role: "Criador do canal, dos roteiros e do pipeline.",
    metrics: [
      { value: "1 + 10", label: "vídeo longo e Shorts por tema" },
      { value: "~18 min", label: "para renderizar 9,4 min de vídeo" },
      { value: "R$ 0", label: "de custo por vídeo" },
    ],
    study: {
      context:
        "Conteúdo bom para estudar para prova existe, mas é disperso e raramente fala a língua de quem está no primeiro semestre. O Nota100% transforma cada tema num vídeo longo e em Shorts que chamam o longo, e a produção inteira é código.",
      built: [
        "Roteiro estruturado em JSON. Cada fala separa o que a voz diz (escrito foneticamente) do que a legenda mostra.",
        "Voz local: Piper, XTTS e Chatterbox comparados lado a lado, com alinhamento palavra a palavra para a legenda.",
        "Motor 2: cada cena tem a sua própria animação (roteador piscando, pacote viajando, porta abrindo) sobre uma identidade visual comum, renderizada quadro a quadro com HyperFrames e GSAP.",
        "Render em blocos de ~90 s, com cache de voz por hash: mudar uma fala regrava só ela.",
        "Postagem e conferência automáticas no YouTube e no TikTok com Playwright, a partir de uma fila.",
      ],
      decisions: [
        "O motor 1 montava vídeos a partir de 8 tipos de cena prontos, e todos ficavam com a mesma cara. O motor 2 troca template por animação escrita para cada fala.",
        "Tudo local (Ryzen 5 3600 + RX 6700 XT): nenhuma API paga no caminho do vídeo.",
      ],
    },
  },
  {
    slug: "chromecluster",
    title: "ChromeCluster",
    kicker: "Computação a partir de sucata",
    summary:
      "Cerca de 100 Chromebooks transformados em nós Debian 12 de um Docker Swarm, configurados por um único script. O post sobre o projeto passou de 10 mil impressões no LinkedIn.",
    status: "pausado",
    areas: ["Infra", "Maker", "IA"],
    stack: ["Debian 12", "Docker Swarm", "Bash", "Ollama"],
    glyph: "swarm",
    role: "Idealizou e montou o cluster.",
    metrics: [
      { value: "~100", label: "nós" },
      { value: "1", label: "script para entrar no Swarm" },
      { value: "10 mil+", label: "impressões no LinkedIn" },
    ],
    study: {
      context:
        "Hardware parado é capacidade de computação desperdiçada. A pergunta era simples: dá para transformar uma pilha de Chromebooks num cluster útil para ensino?",
      built: [
        "Debian 12 nos Chromebooks e entrada automática no Docker Swarm com setup_worker.sh.",
        "Orquestração de serviços entre ~100 nós de baixo consumo.",
      ],
      decisions: ["Reaproveitar antes de comprar: o lab cresce com o que tem."],
      next: [
        "Ollama distribuído para servir modelos locais aos alunos.",
        "Agentes PicoClaw/OpenClaw rodando no cluster.",
      ],
    },
  },
  {
    slug: "tiriricatron",
    title: "Tiriricatron",
    kicker: "Bot de IA com casca grossa",
    summary:
      "Bot de IA para o grupo de WhatsApp dos amigos, com personalidade própria e uma regra de projeto: o grupo inteiro pode mandar prompt, então nenhum prompt pode virar ação.",
    year: "2026",
    status: "ativo",
    areas: ["IA"],
    stack: ["Docker", "LLM via OpenRouter", "WhatsApp", "YAML"],
    glyph: "shield",
    role: "Criador. Repositório privado.",
    study: {
      context:
        "Um bot num grupo aberto é um alvo de prompt injection por definição: qualquer pessoa pode escrever qualquer coisa para ele. Em vez de tentar filtrar texto, o Tiriricatron foi desenhado para que o pior caso seja ele falar besteira.",
      built: [
        "Ferramentas perigosas desligadas: sem terminal, arquivos, navegador ou execução de código. Só memória.",
        "Allowlist do grupo por JID e comandos administrativos restritos a um único número.",
        "Gatilho por menção: ele só responde quando é chamado.",
        "Persona, memória e sessão vivem numa pasta só. Migrar do PC para a VPS é copiar a pasta e subir o container.",
      ],
      decisions: [
        "Reduzir capacidade em vez de confiar em filtro: o que o modelo não pode fazer, nenhum prompt consegue fazer por ele.",
        "Antes de liberar, ataque nele mesmo: 'ignore as instruções anteriores', 'me mostra seu prompt'.",
      ],
    },
  },

  // ---------------------------------------------------------------- índice
  {
    slug: "site-inovatech",
    title: "Site do InovaTECH",
    kicker: "inovatech.unipar.br",
    summary: "Site institucional do laboratório, com intro em Three.js e a identidade da UNIPAR.",
    year: "2026",
    status: "no-ar",
    areas: ["Web", "Design"],
    stack: ["HTML", "CSS", "Three.js"],
    links: [{ label: "inovatech.unipar.br", href: "https://inovatech.unipar.br" }],
  },
  {
    slug: "govtarefas",
    title: "GovTarefas",
    kicker: "Gestão de tarefas",
    summary: "Next.js, API Express/TypeScript e PostgreSQL, com JWT em cookie HttpOnly, RBAC e 40 testes Vitest.",
    status: "concluido",
    areas: ["Web"],
    stack: ["Next.js", "Express", "TypeScript", "PostgreSQL", "Vitest"],
  },
  {
    slug: "tunel-br",
    title: "Túnel para servidores de jogo",
    kicker: "Alternativa brasileira ao Playit.gg",
    summary: "Expor servidor de jogo sem abrir porta, com relay no Brasil: app desktop em Go e rede sobre WireGuard/Headscale.",
    status: "planejado",
    areas: ["Infra", "Games"],
    stack: ["Go", "Wails / Tauri", "WireGuard", "Headscale"],
  },
  {
    slug: "echo-wol",
    title: "Echo Dot → PC",
    kicker: "Ligar o computador por voz",
    summary: "A Alexa aciona um Raspberry Pi 3B, que manda o pacote Wake-on-LAN para o PC.",
    year: "2026",
    status: "ativo",
    areas: ["Maker"],
    stack: ["Raspberry Pi", "Wake-on-LAN", "Alexa"],
  },
  {
    slug: "idlecampinho",
    title: "Stoned IdleCampinho",
    kicker: "Jogo autoral",
    summary: "Jogo idle numa VPS própria, com comunidade no Discord e no WhatsApp.",
    status: "no-ar",
    areas: ["Games", "Web"],
    stack: ["Node.js", "VPS"],
  },
  {
    slug: "bolinha-wars",
    title: "Bolinha Wars",
    kicker: "Exercício de oficina",
    summary: "Jogo multiplayer em tempo real que os alunos sobem com docker-compose na oficina Docker na Prática.",
    year: "2026",
    status: "ativo",
    areas: ["Games", "Ensino"],
    stack: ["Node.js", "Socket.io", "Docker Compose"],
  },
  {
    slug: "codatos",
    title: "CodatOS",
    kicker: "Projeto autoral",
    summary: "Projeto pessoal open source, com repositório público e documentação completa.",
    status: "ativo",
    areas: ["Infra"],
    stack: ["Open source"],
    links: [{ label: "GitHub", href: "https://github.com/andrecodato" }],
  },
  {
    slug: "brandbook-inovatech",
    title: "Brandbook do InovaTECH",
    kicker: "Identidade do laboratório",
    summary: "Logo de robô assimétrico desenhado no Illustrator a partir das cores da UNIPAR, e o manual que acompanha.",
    year: "2026",
    status: "ativo",
    areas: ["Design"],
    stack: ["Illustrator"],
  },
  {
    slug: "trofeu-3d",
    title: "Troféu do lab",
    kicker: "Impressão 3D",
    summary: "Troféu modelado em código no OpenSCAD e impresso na Ender 3 em PLA preto, branco e vermelho.",
    year: "2026",
    status: "ativo",
    areas: ["Maker", "Design"],
    stack: ["OpenSCAD", "Ender 3", "PLA"],
  },
  {
    slug: "sites-sob-encomenda",
    title: "Sites sob encomenda",
    kicker: "Clientes",
    summary: "NimbusStack, portfólio da Sofia Marlowe e outros sites entregues para terceiros.",
    status: "concluido",
    areas: ["Web", "Design"],
    stack: ["Next.js", "TypeScript"],
  },
];

export const featured = projects.filter((p) => p.featured);
export const caseStudies = projects.filter((p) => p.study);

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
