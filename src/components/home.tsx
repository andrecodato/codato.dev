import type { ComponentType } from "react";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, Check, Code2, Mail, Server } from "lucide-react";
import { site, whatsappHref } from "@/content/site";
import { featured, getProject, projects } from "@/content/projects";
import { homeCases } from "@/content/cases";
import { processo, resultados, servicos } from "@/content/servicos";
import { ProjectCard } from "./project-card";
import { LiveClock } from "./live-clock";
import { GitHubIcon, LinkedInIcon, WhatsAppIcon } from "./icons";
import { Chip, SectionHead } from "./ui";

type IconType = ComponentType<{ className?: string }>;

const serviceIcon: Record<(typeof servicos)[number]["icon"], IconType> = {
  infra: Server,
  systems: Code2,
};

/* ------------------------------------------------------------------ hero */

export function Hero() {
  return (
    <section id="inicio" aria-labelledby="hero-title" className="container-x pt-8 md:pt-12">
      <div className="intro label flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b border-line pb-4">
        <span>Nº 00 — Infraestrutura &amp; software · 2026</span>
        <span className="hidden md:inline">{site.location} · {site.coords}</span>
        <span className="flex items-center gap-2 text-ink">
          <span className="pulse inline-block size-1.5 rounded-full bg-ok text-ok" />
          <LiveClock />
        </span>
      </div>

      <div className="grid gap-x-10 gap-y-12 pb-14 pt-10 lg:grid-cols-12 lg:pt-14">
        <div className="flex flex-col lg:col-span-7">
          <p className="intro label text-ink" style={{ animationDelay: "60ms" }}>
            Infraestrutura <span className="text-signal">/</span> Automação <span className="text-signal">/</span>{" "}
            Sistemas sob medida
          </p>

          <h1 id="hero-title" className="display mt-6 text-[clamp(4.25rem,13.5vw,11.5rem)]">
            <span className="intro block" style={{ animationDelay: "120ms" }}>André</span>
            <span className="intro block" style={{ animationDelay: "200ms" }}>
              Codato<span className="ml-[0.04em] inline-block size-[0.13em] bg-signal align-baseline" aria-hidden="true" />
            </span>
          </h1>

          <p
            className="intro mt-8 text-[clamp(1.75rem,3.4vw,2.85rem)] font-medium leading-[1.05] tracking-[-0.035em]"
            style={{ animationDelay: "300ms" }}
          >
            <span className="block">
              Infraestrutura que <em className="font-serif font-normal">funciona</em>.
            </span>
            <span className="block">
              Software que <em className="font-serif font-normal text-signal">resolve</em>.
            </span>
          </p>

          <p className="intro mt-6 max-w-xl text-[17px] leading-relaxed text-ink-2" style={{ animationDelay: "380ms" }}>
            Sou desenvolvedor de infraestrutura e software. Responsável pela reestruturação técnica do InovaTECH
            (UNIPAR) — o OpenStack legado virou um cluster Proxmox self-service — e autor do Inovabrain, que cria
            ambientes automaticamente. Antes disso, 4 anos tocando a operação de um negócio de verdade.
          </p>

          <div className="intro mt-9 flex flex-wrap items-center gap-3" style={{ animationDelay: "460ms" }}>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex h-12 items-center gap-2 rounded-full bg-ink pl-6 pr-5 text-[15px] font-medium text-paper transition-colors hover:bg-signal hover:text-white"
            >
              Pedir orçamento
              <WhatsAppIcon className="size-[17px]" />
            </a>
            <Link
              href="/#cases"
              className="group inline-flex h-12 items-center gap-2 rounded-full border border-line px-6 text-[15px] text-ink transition-colors hover:border-ink"
            >
              Ver cases
              <ArrowDown className="size-4 transition-transform group-hover:translate-y-0.5" strokeWidth={2} />
            </Link>
            <a
              href={site.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="inline-flex size-12 items-center justify-center rounded-full border border-line text-ink transition-colors hover:border-ink"
            >
              <LinkedInIcon className="size-[17px]" />
            </a>
            <a
              href={site.links.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="inline-flex size-12 items-center justify-center rounded-full border border-line text-ink transition-colors hover:border-ink"
            >
              <GitHubIcon className="size-[18px]" />
            </a>
          </div>
        </div>

        <div className="intro lg:col-span-5 lg:pt-4" style={{ animationDelay: "250ms" }}>
          <div className="overflow-hidden rounded-2xl border border-line bg-paper-2">
            <div className="flex items-center justify-between gap-4 border-b border-line px-5 py-4">
              <p className="label text-ink">
                <span className="text-signal">Fig. 1</span> · O que eu entrego
              </p>
              <p className="label">2 frentes</p>
            </div>
            <ol>
              {servicos.map((s, i) => {
                const Icon = serviceIcon[s.icon];
                return (
                  <li key={s.id} className={`px-5 py-5 ${i ? "border-t border-line" : ""}`}>
                    <div className="flex items-center justify-between gap-4">
                      <p className="flex items-center gap-3 text-[19px] font-semibold tracking-[-0.03em]">
                        <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-full border border-line text-ink">
                          <Icon className="size-4" />
                        </span>
                        {s.title}
                      </p>
                      <span className="font-mono text-[11px] text-mute">{s.n}</span>
                    </div>
                    <p className="mt-2.5 text-sm leading-relaxed text-ink-2">{s.short}</p>
                    <ul className="mt-3.5 flex flex-wrap gap-1.5">
                      {s.tags.map((t) => (
                        <li key={t}><Chip>{t}</Chip></li>
                      ))}
                    </ul>
                  </li>
                );
              })}
            </ol>
            <div className="flex items-center justify-between gap-4 border-t border-line px-5 py-4">
              <p className="text-sm text-ink-2">Atendimento remoto · base em Umuarama (PR)</p>
              <Link
                href="/#servicos"
                className="label inline-flex shrink-0 items-center gap-1 text-ink transition-colors hover:text-signal"
              >
                detalhes <ArrowDown className="size-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Resultados */}
      <dl aria-label="Resultados" className="grid border-y border-line sm:grid-cols-2 lg:grid-cols-4">
        {resultados.map((r, i) => (
          <div
            key={r.label}
            className={`border-line py-5 sm:px-5 ${i > 0 ? "border-t sm:border-t-0" : ""} ${i % 2 === 1 ? "sm:border-l" : ""} ${
              i === 2 ? "lg:border-l" : ""
            } ${i >= 2 ? "sm:border-t lg:border-t-0" : ""} first:sm:pl-0`}
          >
            <dt className="label">{r.label}</dt>
            <dd className="mt-2 text-[19px] font-medium leading-snug tracking-tight">{r.value}</dd>
            <dd className="text-sm leading-snug text-ink-2">{r.detail}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

/* ---------------------------------------------------------------- cases */

export function Cases() {
  const cases = homeCases.map((c) => ({ ...c, project: getProject(c.slug)! }));
  const [a, b, c] = cases;
  const others = projects.length - featured.length;

  return (
    <section aria-labelledby="cases" className="container-x py-16 md:py-24">
      <SectionHead id="cases" n="01" title="Cases" accent="em produção">
        Três projetos que mostram como eu trabalho: problema real, decisão explicada e resultado no ar.
      </SectionHead>

      <div className="mt-12 grid gap-4 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <ProjectCard project={a.project} index={0} wide problem={a.problem} work={a.work} />
        </div>
        <div className="lg:col-span-5">
          <ProjectCard project={b.project} index={1} problem={b.problem} work={b.work} />
        </div>
        <div className="lg:col-span-5">
          <ProjectCard project={c.project} index={2} problem={c.problem} work={c.work} />
        </div>
        <Link
          href="/projetos/"
          className="reveal group flex flex-col justify-between rounded-2xl bg-ink p-6 text-paper transition-colors hover:bg-signal md:p-8 lg:col-span-7"
        >
          <span className="label text-paper/60 group-hover:text-white/80">Índice completo</span>
          <span className="mt-10 flex flex-wrap items-end justify-between gap-6">
            <span>
              <span className="block text-[clamp(3rem,6vw,5rem)] font-semibold leading-none tracking-[-0.05em]">+{others}</span>
              <span className="mt-3 block max-w-[30ch] text-lg leading-snug">
                outros projetos no índice: web, IA, games, ensino e coisas de bancada.
              </span>
            </span>
            <span className="inline-flex items-center gap-2 pb-1 text-sm font-medium">
              Abrir o índice <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </span>
          </span>
        </Link>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------- serviços */

export function Servicos() {
  return (
    <section aria-labelledby="servicos" className="container-x py-16 md:py-24">
      <SectionHead id="servicos" n="02" title="Serviços" accent="sob medida">
        Duas frentes, uma pessoa só: quem diagnostica é quem executa. Atendimento remoto, com base em Umuarama (PR).
      </SectionHead>

      <div className="mt-12 grid gap-4 lg:grid-cols-2">
        {servicos.map((s) => {
          const Icon = serviceIcon[s.icon];
          return (
            <article key={s.id} className="reveal flex flex-col rounded-2xl border border-line bg-paper-2 p-7 md:p-9">
              <div className="flex items-center justify-between gap-4">
                <span className="label text-signal">{s.n} — {s.kicker}</span>
                <span className="inline-flex size-11 items-center justify-center rounded-full border border-line text-ink">
                  <Icon className="size-5" />
                </span>
              </div>
              <h3 className="mt-6 text-[clamp(1.9rem,3vw,2.6rem)] font-semibold leading-[1.02] tracking-[-0.04em]">
                {s.title}
              </h3>
              <p className="mt-4 font-serif text-xl italic leading-snug text-ink-2">{s.lead}</p>
              <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-ink-2">{s.text}</p>
              <ul className="mt-6 space-y-2.5 border-t border-line pt-6">
                {s.items.map((item) => (
                  <li key={item} className="flex gap-3 text-[15px] leading-relaxed text-ink">
                    <Check className="mt-0.5 size-4 shrink-0 text-signal" strokeWidth={2} />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-2 pt-8">
                {s.proof.map((p) => (
                  <Link key={p.href} href={p.href} className="group inline-flex items-center gap-1.5 text-sm font-medium text-ink">
                    <span className="link-u">{p.label}</span>
                    <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </Link>
                ))}
              </div>
            </article>
          );
        })}
      </div>

      <div className="mt-16">
        <p className="label text-ink">Como funciona</p>
        <ol className="mt-4 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {processo.map((p) => (
            <li key={p.n} className="reveal flex flex-col bg-paper p-5 md:p-6">
              <span className="font-mono text-[11px] text-signal">{p.n}</span>
              <p className="mt-4 text-xl font-semibold tracking-tight">{p.title}</p>
              <p className="mt-2 text-[15px] leading-relaxed text-ink-2">{p.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------- sobre */

export function SobreHome() {
  return (
    <section aria-labelledby="sobre" className="container-x py-16 md:py-24">
      <SectionHead id="sobre" n="03" title="Sobre" accent="quem faz" />

      <div className="mt-12 grid gap-10 lg:grid-cols-12">
        <blockquote className="reveal font-serif text-[clamp(1.9rem,3.4vw,2.9rem)] italic leading-[1.08] tracking-[-0.02em] lg:col-span-5">
          <span className="text-signal">“</span>
          Do caixa da hamburgueria ao cluster do laboratório: entender a operação antes de mexer na tecnologia.
          <span className="text-signal">”</span>
        </blockquote>

        <div className="reveal lg:col-span-7">
          <p className="max-w-2xl text-[17px] leading-relaxed text-ink-2">
            Sou André Codato, desenvolvedor em Umuarama (PR). Responsável pela reestruturação técnica do InovaTECH, o
            laboratório de tecnologia da UNIPAR, e sócio da hamburgueria O Porão de 2022 a 2026. Estou na reta final
            de ADS na UNIPAR e estudo risco de IA como caminho para o mestrado e a docência.
          </p>

          <dl className="mt-8 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-3">
            {[
              ["Base", "Umuarama, PR"],
              ["Atendimento", "Remoto"],
              ["Formação", "ADS · UNIPAR"],
            ].map(([k, v]) => (
              <div key={k} className="bg-paper-2 px-5 py-4">
                <dt className="label">{k}</dt>
                <dd className="mt-1.5 text-[15px] font-medium tracking-tight">{v}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-[15px] font-medium">
            <Link href="/sobre/" className="group inline-flex items-center gap-1.5">
              <span className="link-u">Trajetória, stack e ecossistema</span>
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link href="/ensino/" className="group inline-flex items-center gap-1.5">
              <span className="link-u">Ensino &amp; pesquisa</span>
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------- contato */

const contactLinks: { label: string; handle: string; href: string; Icon: IconType; primary?: boolean }[] = [
  { label: "WhatsApp", handle: "pedir orçamento", href: whatsappHref, Icon: WhatsAppIcon, primary: true },
  ...(site.email ? [{ label: "E-mail", handle: site.email, href: `mailto:${site.email}`, Icon: Mail }] : []),
  { label: "LinkedIn", handle: "in/andrecodato", href: site.links.linkedin, Icon: LinkedInIcon },
  { label: "GitHub", handle: "@andrecodato", href: site.links.github, Icon: GitHubIcon },
];

export function Contato() {
  return (
    <section aria-labelledby="contato" className="container-x pb-20 pt-16 md:pb-28 md:pt-24">
      <div className="border-t border-ink pt-5">
        <p className="label flex items-center gap-3 text-ink">
          <span className="text-signal">§</span>04 · Contato
        </p>
        <h2 id="contato" className="display reveal mt-10 text-[clamp(3.25rem,10.5vw,10rem)]">
          Vamos <span className="font-serif font-normal italic tracking-[-0.03em]">construir</span>
          <br />
          alguma coisa<span className="text-signal">?</span>
        </h2>

        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="text-[17px] leading-relaxed text-ink-2">
              Tem um sistema para tirar do papel ou uma infraestrutura que precisa parar de dar trabalho? Me chama no
              WhatsApp com duas linhas sobre o que você precisa.
            </p>
            <p className="label mt-8 text-ink">Para agilizar</p>
            <ol className="mt-3 space-y-2 text-[15px] leading-relaxed text-ink-2">
              <li><span className="mr-2 font-mono text-xs text-signal">01</span>O que está acontecendo hoje</li>
              <li><span className="mr-2 font-mono text-xs text-signal">02</span>O que você gostaria que funcionasse</li>
              <li><span className="mr-2 font-mono text-xs text-signal">03</span>Se existe prazo ou urgência</li>
            </ol>
          </div>

          <ul className="lg:col-span-8">
            {contactLinks.map(({ label, handle, href, Icon, primary }) => (
              <li key={label}>
                <a
                  href={href}
                  target={href.startsWith("mailto:") ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-6 border-b border-line py-6 first:border-t"
                >
                  <span className="flex items-center gap-5">
                    <Icon className={`size-6 transition-colors group-hover:text-signal ${primary ? "text-signal" : "text-ink-2"}`} />
                    <span className="text-[clamp(1.75rem,3.5vw,3rem)] font-semibold tracking-[-0.04em]">{label}</span>
                  </span>
                  <span className="flex items-center gap-3">
                    <span className="hidden font-mono text-sm text-mute sm:inline">{handle}</span>
                    <span
                      className={`inline-flex size-12 items-center justify-center rounded-full border transition-all duration-300 group-hover:border-signal group-hover:bg-signal group-hover:text-white ${
                        primary ? "border-signal bg-signal text-white" : "border-line"
                      }`}
                    >
                      <ArrowUpRight className="size-5 transition-transform duration-300 group-hover:rotate-45" strokeWidth={1.75} />
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
