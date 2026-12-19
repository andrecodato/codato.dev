import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import { site } from "@/content/site";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { CommandMenu } from "@/components/command-menu";
import "./globals.css";

const geist = Geist({ variable: "--font-geist", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
const instrument = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} · ${site.role}`,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  applicationName: "codato.dev",
  authors: [{ name: site.fullName, url: site.url }],
  creator: site.fullName,
  keywords: [
    "André Codato", "InovaTECH", "UNIPAR", "Umuarama", "Proxmox", "Terraform", "Docker", "DevOps", "CI/CD",
    "Next.js", "NestJS", "PostgreSQL", "infraestrutura", "automação", "sistemas sob medida", "desenvolvimento web",
    "consultoria",
  ],
  alternates: {
    canonical: "/",
    types: { "application/rss+xml": [{ url: "/notas/feed.xml", title: "Notas · codato.dev" }] },
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: site.url,
    siteName: "codato.dev",
    title: `${site.name} · ${site.role}`,
    description: site.description,
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f2f0ea" },
    { media: "(prefers-color-scheme: dark)", color: "#0e0e0d" },
  ],
};

// Aplica o tema antes do primeiro paint, para não piscar.
const themeScript = `(function(){try{var t=localStorage.getItem('theme');if(t!=='light'&&t!=='dark'){t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}document.documentElement.dataset.theme=t}catch(e){document.documentElement.dataset.theme='light'}})()`;

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.fullName,
  alternateName: site.name,
  url: site.url,
  jobTitle: "Desenvolvedor de infraestrutura, DevOps e sistemas sob medida",
  affiliation: { "@type": "CollegeOrUniversity", name: "UNIPAR — Universidade Paranaense" },
  address: { "@type": "PostalAddress", addressLocality: "Umuarama", addressRegion: "PR", addressCountry: "BR" },
  sameAs: [site.links.github, site.links.linkedin],
  knowsAbout: ["Infraestrutura", "DevOps", "Proxmox VE", "Terraform", "Docker", "CI/CD", "Infraestrutura como código", "Desenvolvimento web", "Next.js", "NestJS", "PostgreSQL", "Inteligência artificial"],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      data-theme="light"
      suppressHydrationWarning
      className={`${geist.variable} ${geistMono.variable} ${instrument.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body className="flex min-h-dvh flex-col">
        <a
          href="#conteudo"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
        >
          Pular para o conteúdo
        </a>
        <SiteHeader />
        <div id="mobile-menu-root" />
        <main id="conteudo" className="flex-1">
          {children}
        </main>
        <SiteFooter />
        <CommandMenu />
      </body>
    </html>
  );
}
