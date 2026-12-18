// Dados gerais do site. Edite aqui: os componentes só leem.

export const site = {
  url: "https://codato.dev",
  name: "André Codato",
  fullName: "André Guilherme Cirino Codato",
  role: "Infraestrutura e sistemas sob medida",
  description:
    "André Codato: infraestrutura e sistemas sob medida. Proxmox, Docker, automação e desenvolvimento web — do servidor ao sistema.",
  location: "Umuarama, PR",
  coords: "23°46′S · 53°19′O",
  timezone: "America/Sao_Paulo",
  updated: "dezembro de 2026",
  // WhatsApp no formato internacional, só dígitos: 55 + DDD + número.
  // TODO: substituir o número de exemplo pelo número real antes de publicar.
  whatsapp: "5500000000000",
  whatsappMessage: "Olá, André! Vi o codato.dev e quero conversar sobre um projeto.",
  // Deixe null para esconder. Preencha com o e-mail que quer público.
  email: null as string | null,
  links: {
    github: "https://github.com/andrecodato",
    linkedin: "https://www.linkedin.com/in/andrecodato",
  },
} as const;

/** Link do WhatsApp com a mensagem pronta. */
export const whatsappHref = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(site.whatsappMessage)}`;

// Ordem pensada para quem chega procurando serviço: oferta primeiro, prova logo depois.
export const nav = [
  { href: "/#servicos", label: "Serviços" },
  { href: "/#cases", label: "Cases" },
  { href: "/sobre/", label: "Sobre" },
  { href: "/#contato", label: "Contato" },
] as const;

export const navSecondary = [
  { href: "/projetos/", label: "Índice de projetos" },
  { href: "/ensino/", label: "Ensino & pesquisa" },
  { href: "/notas/", label: "Notas" },
] as const;
