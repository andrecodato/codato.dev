// O laboratório InovaTECH e o cluster PVE-Inovatech.
// Só nomes de serviço e IDs: nada de IP, credencial ou rota interna.

export type GuestKind = "vm" | "ct" | "template";
export type GuestRole = "lab" | "infra" | "games" | "sandbox";

export interface Guest {
  id: number;
  name: string;
  kind: GuestKind;
  role: GuestRole;
}

export interface PveNode {
  name: string;
  note: string;
  guests: Guest[];
}

export const roleLabel: Record<GuestRole, string> = {
  lab: "Serviços do lab",
  infra: "Infra e observabilidade",
  games: "Jogos",
  sandbox: "Sandbox e análise",
};

export const cluster: PveNode[] = [
  {
    name: "pve1",
    note: "gestão e sandbox",
    guests: [
      { id: 111, name: "windows-sandbox", kind: "vm", role: "sandbox" },
      { id: 113, name: "plane", kind: "ct", role: "lab" },
    ],
  },
  {
    name: "pve2",
    note: "análise de dados",
    guests: [{ id: 106, name: "timeseries-analysis", kind: "ct", role: "sandbox" }],
  },
  {
    name: "pve3",
    note: "serviços centrais",
    guests: [
      { id: 100, name: "inovatech.unipar.br", kind: "ct", role: "lab" },
      { id: 101, name: "inovabrain", kind: "vm", role: "lab" },
      { id: 102, name: "umucraft-updater", kind: "ct", role: "games" },
      { id: 103, name: "zabbix", kind: "ct", role: "infra" },
      { id: 104, name: "cloudflared", kind: "ct", role: "infra" },
      { id: 105, name: "grafana", kind: "ct", role: "infra" },
      { id: 107, name: "pterodactyl-panel", kind: "ct", role: "games" },
      { id: 108, name: "umucraft-minerama", kind: "vm", role: "games" },
      { id: 109, name: "umucraft-modded", kind: "ct", role: "games" },
      { id: 112, name: "sic2", kind: "ct", role: "lab" },
      { id: 400, name: "terraform-lxc", kind: "template", role: "lab" },
    ],
  },
];

export const storage = ["disco1", "disco2", "local", "local-lvm", "truenas", "pool alunos"];

export const before = {
  label: "Antes",
  title: "OpenStack",
  detail: "Kolla-Ansible multinode em hardware doado: Dell C6100, blades HP BL460c, storage IBM DS3524.",
};

export const after = {
  label: "Agora",
  title: "Proxmox VE",
  detail: "Três nós, templates, Terraform e um túnel Cloudflare. Mais simples de operar e de ensinar.",
};

export const priorities = ["Impressora 3D", "Inovabrain", "OPNsense", "Proxmox"];

export const vision = [
  { title: "Lab cheio", text: "Alunos ocupando o laboratório com projeto de verdade." },
  { title: "Estágio de verdade", text: "Vagas para alunos desempregados aprenderem operando serviço real." },
  { title: "Prédio próprio", text: "Um espaço só do InovaTECH." },
  { title: "Robótica", text: "Desenvolver robótica dentro do laboratório." },
  { title: "Uma distro Linux", text: "Uma distribuição Linux desenvolvida no lab." },
  { title: "Pesquisa publicada", text: "Artigos sobre IA publicados pelo laboratório." },
];

export const ops = [
  "Gestão do lab no Notion: ordens de serviço, fornecedores, compras, clientes, equipe e relatórios.",
  "Pentest dos próprios serviços com o METATRON, com uma oficina de pentest no horizonte.",
  "Brandbook e logo do lab: um robô assimétrico nas cores da UNIPAR.",
];
