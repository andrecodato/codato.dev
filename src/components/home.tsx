import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, Mail } from "lucide-react";
import { now, site, stats } from "@/content/site";
import { featured, projects } from "@/content/projects";
import { after, before, ops, priorities, vision } from "@/content/lab";
import { alem, ensino, stack, trajetoria } from "@/content/perfil";
import { formatDate, notas, proximas } from "@/content/notas";
import { Ecosystem } from "./ecosystem";
import { LiveClock } from "./live-clock";
import { ProjectCard } from "./project-card";
import { ClusterMap } from "./cluster-map";
import { GitHubIcon, LinkedInIcon } from "./icons";
import { Chip, SectionHead } from "./ui";

/* ------------------------------------------------------------------ hero */

export function Hero() {
  return (
    <section id="inicio" aria-labelledby="hero-title" className="container-x pt-8 md:pt-12">
      <div className="intro label flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b border-line pb-4">
        <span>Nº 00 — Portfólio, edição 2026</span>
        <span className="hidden md:inline">{site.location} · {site.coords}</span>
        <span className="flex items-center gap-2 text-ink">
          <span className="pulse inline-block size-1.5 rounded-full bg-ok text-ok" />
          <LiveClock />
        </span>
      </div>

      <div className="grid gap-x-10 gap-y-12 pb-14 pt-10 lg:grid-cols-12 lg:pt-14">
        <div className="flex flex-col lg:col-span-7">
          <p className="intro label text-ink" style={{ animationDelay: "60ms" }}>
            Desenvolvedor <span className="text-signal">/</span> Infraestrutura <span className="text-signal">/</span> IA{" "}
            <span className="text-signal">/</span> Educação
          </p>

          <h1 id="hero-title" className="display mt-6 text-[clamp(4.25rem,13.5vw,11.5rem)]">
            <span className="intro block" style={{ animationDelay: "120ms" }}>André</span>
            <span className="intro block" style={{ animationDelay: "200ms" }}>
              Codato<span className="ml-[0.04em] inline-block size-[0.13em] bg-signal align-baseline" aria-hidden="true" />
            </span>
          </h1>

          <p
            className="intro mt-8 max-w-[22ch] text-[clamp(1.75rem,3.4vw,2.85rem)] font-medium leading-[1.05] tracking-[-0.035em]"
            style={{ animationDelay: "300ms" }}
          >
            Construo <em className="font-serif font-normal">infraestrutura</em>, <em className="font-serif font-normal">software</em> e{" "}
            <em className="font-serif font-normal text-signal">gente</em>.
          </p>

          <p className="intro mt-6 max-w-xl text-[17px] leading-relaxed text-ink-2" style={{ animationDelay: "380ms" }}>
            Lidero a reestruturação do InovaTECH, o laboratório de tecnologia da UNIPAR em Umuarama. No meio do
            caminho tem um cluster Proxmox, um portal que provisiona servidores para alunos, uma comunidade de
            Minecraft, um canal de aulas gerado por código e um mestrado em IA no horizonte.
          </p>

          <div className="intro mt-9 flex flex-wrap items-center gap-3" style={{ animationDelay: "460ms" }}>
            <Link
              href="/#projetos"
              className="group inline-flex h-12 items-center gap-2 rounded-full bg-ink pl-6 pr-5 text-[15px] font-medium text-paper transition-colors hover:bg-signal hover:text-white"
            >
              Ver projetos
              <ArrowDown className="size-4 transition-transform group-hover:translate-y-0.5" strokeWidth={2} />
            </Link>
            <Link
              href="/#contato"
              className="inline-flex h-12 items-center gap-2 rounded-full border border-line px-6 text-[15px] text-ink transition-colors hover:border-ink"
            >
              Falar comigo
            </Link>
            <a href={site.links.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="inline-flex size-12 items-center justify-center rounded-full border border-line transition-colors hover:border-ink">
              <GitHubIcon className="size-[18px]" />
            </a>
            <a href={site.links.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="inline-flex size-12 items-center justify-center rounded-full border border-line transition-colors hover:border-ink">
              <LinkedInIcon className="size-[17px]" />
            </a>
          </div>
        </div>

        <div className="intro lg:col-span-5 lg:pt-4" style={{ animationDelay: "250ms" }}>
          <div className="overflow-hidden rounded-2xl border border-line bg-paper-2">
            <Ecosystem />
          </div>
        </div>
      </div>

      {/* Ficha técnica */}
      <dl className="grid border-y border-line sm:grid-cols-2 lg:grid-cols-4">
        {[
          ["Agora", "Liderança técnica", "InovaTECH · UNIPAR"],
          ["Formação", "Análise e Desenv. de Sistemas", "UNIPAR · reta final"],
          ["Rumo", "Mestrado em IA", "e docência na UNIPAR"],
          ["Base", "Umuarama, Paraná", "Brasil · UTC−3"],
        ].map(([k, v, sub], i) => (
          <div
            key={k}
            className={`py-5 sm:px-5 ${i > 0 ? "border-t border-line sm:border-t-0" : ""} ${i % 2 === 1 ? "sm:border-l" : ""} ${i === 2 ? "lg:border-l" : ""} ${i >= 2 ? "sm:border-t lg:border-t-0" : ""} border-line first:sm:pl-0`}
          >
            <dt className="label">{k}</dt>
            <dd className="mt-2 text-[17px] font-medium tracking-tight">{v}</dd>
            <dd className="text-sm text-ink-2">{sub}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

/* ------------------------------------------------------------- números */

export function Stats() {
  return (
    <section aria-label="Em números" className="container-x py-16 md:py-20">
      <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-3 lg:grid-cols-6">
        {stats.map((s) => (
          <li key={s.label} className="reveal bg-paper p-5 md:p-6">
            <p className="text-[clamp(2rem,4vw,3rem)] font-semibold leading-none tracking-[-0.045em]">{s.value}</p>
            <p className="mt-2 text-sm font-medium">{s.unit}</p>
            <p className="text-sm text-ink-2">{s.label}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* --------------------------------------------------------------- agora */

export function Agora() {
  return (
    <section aria-labelledby="agora" className="container-x py-16 md:py-24">
      <SectionHead id="agora" n="01" title="Agora">
        <span className="label mb-3 block text-signal">Atualizado em {now.updated}</span>
        O que está na bancada neste mês. Uma página <em className="font-serif">/now</em>, para você não precisar
        adivinhar pelo LinkedIn.
      </SectionHead>

      <ol className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-2">
        {now.items.map((item, i) => (
          <li key={item.text} className="reveal flex gap-5 bg-paper-2 p-5 md:p-6">
            <span className="font-mono text-xs text-mute">{String(i + 1).padStart(2, "0")}</span>
            <div>
              <p className="label text-signal">{item.tag}</p>
              <p className="mt-1.5 text-[17px] leading-snug tracking-tight">{item.text}</p>
            </div>
          </li>
        ))}
        <li className="flex items-center gap-3 bg-paper-2 p-5 text-sm text-ink-2 md:p-6">
          <span className="size-1.5 rounded-full bg-warn" />
          {now.paused}
        </li>
      </ol>
    </section>
  );
}

/* ------------------------------------------------------------ projetos */

export function Projetos() {
  const [a, b, c, d, e, f] = featured;
  const others = projects.length - featured.length;
  return (
    <section aria-labelledby="projetos" className="container-x py-16 md:py-24">
      <SectionHead id="projetos" n="02" title="Projetos" accent="selecionados">
        Seis projetos que mostram o jeito de trabalhar: problema real, decisão explicada e coisa
        funcionando. Cada um tem a sua página com arquitetura e decisões.
      </SectionHead>

      <div className="mt-12 grid gap-4 lg:grid-cols-12">
        <div className="lg:col-span-7"><ProjectCard project={a} index={0} wide /></div>
        <div className="lg:col-span-5"><ProjectCard project={b} index={1} /></div>
        <div className="lg:col-span-5"><ProjectCard project={c} index={2} /></div>
        <div className="lg:col-span-7"><ProjectCard project={d} index={3} wide /></div>
        <div className="md:grid md:grid-cols-2 md:gap-4 lg:col-span-8 lg:grid-cols-2">
          <div className="mb-4 md:mb-0"><ProjectCard project={e} index={4} /></div>
          <ProjectCard project={f} index={5} />
        </div>
        <Link
          href="/projetos/"
          className="reveal group flex flex-col justify-between rounded-2xl bg-ink p-6 text-paper transition-colors hover:bg-signal lg:col-span-4"
        >
          <span className="label text-paper/60 group-hover:text-white/80">Índice completo</span>
          <span className="mt-16 block">
            <span className="block text-[clamp(3rem,6vw,5rem)] font-semibold leading-none tracking-[-0.05em]">+{others}</span>
            <span className="mt-3 block max-w-[24ch] text-lg leading-snug">
              projetos menores, experimentos, sites e coisas de bancada.
            </span>
          </span>
          <span className="mt-8 inline-flex items-center gap-2 text-sm font-medium">
            Abrir o índice <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </span>
        </Link>
      </div>
    </section>
  );
}

/* --------------------------------------------------------- laboratório */

export function Laboratorio() {
  return (
    <section aria-labelledby="laboratorio" className="container-x py-16 md:py-24">
      <SectionHead id="laboratorio" n="03" title="Laboratório" accent="InovaTECH">
        Ainda estagiário, mas à frente da reestruturação do lab de tecnologia da UNIPAR: rede, cluster, portal,
        gestão e as pessoas que fazem tudo isso andar.
      </SectionHead>

      {/* Antes → agora */}
      <div className="reveal mt-12 grid items-stretch gap-4 md:grid-cols-[1fr_auto_1fr]">
        <div className="rounded-2xl border border-dashed border-line p-6">
          <p className="label">{before.label}</p>
          <p className="mt-2 text-3xl font-semibold tracking-tight text-mute line-through decoration-signal decoration-2">
            {before.title}
          </p>
          <p className="mt-3 text-[15px] text-ink-2">{before.detail}</p>
        </div>
        <div className="flex items-center justify-center text-signal">
          <ArrowRight className="size-6 rotate-90 md:rotate-0" strokeWidth={1.5} />
        </div>
        <div className="rounded-2xl border border-ink p-6">
          <p className="label text-ink">{after.label}</p>
          <p className="mt-2 text-3xl font-semibold tracking-tight">{after.title}</p>
          <p className="mt-3 text-[15px] text-ink-2">{after.detail}</p>
        </div>
      </div>

      <div className="reveal mt-4">
        <ClusterMap />
      </div>

      <div className="mt-16 grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="label text-ink">Prioridades de hoje</p>
          <ol className="mt-4 space-y-0">
            {priorities.map((p, i) => (
              <li key={p} className="flex items-baseline gap-4 border-b border-line py-3">
                <span className="font-mono text-xs text-signal">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-xl font-medium tracking-tight">{p}</span>
              </li>
            ))}
          </ol>
          <ul className="mt-8 space-y-3">
            {ops.map((o) => (
              <li key={o} className="flex gap-3 text-[15px] leading-relaxed text-ink-2">
                <span className="mt-[0.7em] h-px w-3 shrink-0 bg-signal" />
                {o}
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-8">
          <p className="label text-ink">Para onde o lab vai</p>
          <ul className="mt-4 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {vision.map((v, i) => (
              <li key={v.title} className="reveal bg-paper-2 p-5">
                <span className="font-mono text-[11px] text-mute">V{i + 1}</span>
                <p className="mt-3 text-lg font-semibold tracking-tight">{v.title}</p>
                <p className="mt-1 text-sm leading-relaxed text-ink-2">{v.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------ ensino/pesquisa */

export function Ensino() {
  return (
    <section aria-labelledby="ensino" className="container-x py-16 md:py-24">
      <SectionHead id="ensino" n="04" title="Ensino" accent="& pesquisa">
        Oficinas, extensão, conteúdo e pesquisa: a parte do trabalho que vira aula, e o caminho até a
        docência.
      </SectionHead>

      <blockquote className="reveal mt-14 max-w-5xl font-serif text-[clamp(1.9rem,4.2vw,3.6rem)] italic leading-[1.08] tracking-[-0.02em]">
        <span className="text-signal">“</span>
        {ensino.goal}
        <span className="text-signal">”</span>
      </blockquote>

      <ul className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {ensino.blocks.map((b) => {
          const inner = (
            <>
              <div className="flex items-center justify-between">
                <span className="label text-signal">{b.tag}</span>
                <span className="label">{b.meta}</span>
              </div>
              <p className="mt-6 text-2xl font-semibold leading-tight tracking-[-0.03em]">{b.title}</p>
              <p className="mt-3 text-[15px] leading-relaxed text-ink-2">{b.text}</p>
              {b.href && (
                <span className="mt-auto inline-flex items-center gap-1 pt-5 text-sm font-medium">
                  Ver o projeto <ArrowUpRight className="size-4" />
                </span>
              )}
            </>
          );
          return (
            <li key={b.title} className="reveal">
              {b.href ? (
                <Link href={b.href} className="flex h-full flex-col rounded-2xl border border-line bg-paper-2 p-6 transition-colors hover:border-ink">
                  {inner}
                </Link>
              ) : (
                <div className="flex h-full flex-col rounded-2xl border border-line bg-paper-2 p-6">{inner}</div>
              )}
            </li>
          );
        })}
      </ul>

      <div className="mt-4 grid gap-4 lg:grid-cols-12">
        <div className="reveal rounded-2xl bg-ink p-7 text-paper lg:col-span-7 md:p-9">
          <p className="label text-signal">Pesquisa · rumo ao mestrado</p>
          <p className="mt-5 text-[clamp(2rem,3.6vw,3rem)] font-semibold leading-none tracking-[-0.04em]">
            {ensino.research.title}
          </p>
          <p className="mt-4 max-w-xl text-[16px] leading-relaxed text-paper/75">{ensino.research.text}</p>
        </div>
        <div className="reveal rounded-2xl border border-line p-7 lg:col-span-5 md:p-9">
          <p className="label text-ink">Na sala de aula</p>
          <ul className="mt-4">
            {ensino.coursework.map((c) => (
              <li key={c} className="border-b border-line py-3 text-[15px] last:border-0">{c}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------- trajetória */

export function Trajetoria() {
  return (
    <section aria-labelledby="trajetoria" className="container-x py-16 md:py-24">
      <SectionHead id="trajetoria" n="05" title="Trajetória">
        Do balcão de uma hamburgueria à liderança de um laboratório. Cozinha, código, rack e, em breve, sala
        de aula.
      </SectionHead>

      <ol className="mt-12">
        {trajetoria.map((t) => (
          <li
            key={t.title}
            className="reveal group grid gap-2 border-b border-line py-7 md:grid-cols-12 md:gap-6"
          >
            <p className={`font-mono text-sm md:col-span-3 ${t.current ? "text-signal" : "text-mute"}`}>
              {t.current && <span className="pulse mr-2 inline-block size-1.5 rounded-full bg-signal align-middle text-signal" />}
              {t.when}
            </p>
            <p className={`text-[clamp(1.4rem,2.6vw,2.1rem)] font-semibold leading-tight tracking-[-0.035em] md:col-span-5 ${t.future ? "font-serif font-normal italic text-ink-2" : ""}`}>
              {t.title}
            </p>
            <p className="text-[15px] leading-relaxed text-ink-2 md:col-span-4">{t.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

/* --------------------------------------------------------------- stack */

export function Stack() {
  return (
    <section aria-labelledby="stack" className="container-x py-16 md:py-24">
      <SectionHead id="stack" n="06" title="Stack">
        O que eu uso em produção hoje. Do <span className="font-mono text-[14px]">git push</span> ao rack, e do
        rack à placa de vídeo.
      </SectionHead>

      <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-2 lg:grid-cols-5">
        {stack.map((g) => (
          <div key={g.group} className="reveal bg-paper-2 p-5">
            <p className="label text-ink">{g.group}</p>
            <ul className="mt-4 flex flex-wrap gap-1.5">
              {g.items.map((it) => (
                <li key={it}><Chip>{it}</Chip></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------------------------------------------------- fora do terminal */

export function Alem() {
  return (
    <section aria-labelledby="alem" className="container-x py-16 md:py-24">
      <SectionHead id="alem" n="07" title="Fora do" accent="terminal">
        Nem tudo é YAML. Negócio, barulho, comunidade e silício em casa.
      </SectionHead>

      <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {alem.map((a) => (
          <li key={a.title} className="reveal flex flex-col rounded-2xl border border-line p-6">
            <p className="label text-signal">{a.tag}</p>
            <p className="mt-8 text-2xl font-semibold tracking-[-0.03em]">{a.title}</p>
            <p className="mt-2 text-[15px] leading-relaxed text-ink-2">{a.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* --------------------------------------------------------------- notas */

export function Notas() {
  return (
    <section aria-labelledby="notas" className="container-x py-16 md:py-24">
      <SectionHead id="notas" n="08" title="Notas">
        Textos sobre o que estou construindo e estudando. Tem{" "}
        <a href="/notas/feed.xml" className="underline decoration-signal underline-offset-4">RSS</a>.
      </SectionHead>

      <div className="mt-12 grid gap-4 lg:grid-cols-12">
        <ul className="lg:col-span-7">
          {notas.map((n) => (
            <li key={n.slug}>
              <Link href={`/notas/${n.slug}/`} className="reveal group block rounded-2xl border border-line bg-paper-2 p-6 transition-colors hover:border-ink md:p-8">
                <p className="label">{formatDate(n.date)} · {n.tags.join(", ")}</p>
                <p className="mt-4 text-[clamp(1.6rem,3vw,2.25rem)] font-semibold leading-tight tracking-[-0.035em] group-hover:text-signal">
                  {n.title}
                </p>
                <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-ink-2">{n.summary}</p>
              </Link>
            </li>
          ))}
        </ul>
        <div className="reveal rounded-2xl border border-dashed border-line p-6 lg:col-span-5 md:p-8">
          <p className="label text-ink">Na prensa</p>
          <ul className="mt-4">
            {proximas.map((p) => (
              <li key={p} className="border-b border-line py-3 font-serif text-lg italic leading-snug text-ink-2 last:border-0">
                {p}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------- contato */

export function Contato() {
  const links = [
    { label: "LinkedIn", handle: "in/andrecodato", href: site.links.linkedin, Icon: LinkedInIcon },
    { label: "GitHub", handle: "@andrecodato", href: site.links.github, Icon: GitHubIcon },
    ...(site.email ? [{ label: "E-mail", handle: site.email, href: `mailto:${site.email}`, Icon: Mail }] : []),
  ];
  return (
    <section aria-labelledby="contato" className="container-x pb-20 pt-16 md:pb-28 md:pt-24">
      <div className="border-t border-ink pt-5">
        <p className="label flex items-center gap-3 text-ink"><span className="text-signal">§</span>09 · Contato</p>
        <h2 id="contato" className="display reveal mt-10 text-[clamp(3.25rem,10.5vw,10rem)]">
          Vamos <span className="font-serif font-normal italic tracking-[-0.03em]">construir</span>
          <br />
          alguma coisa<span className="text-signal">?</span>
        </h2>
        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          <p className="text-[17px] leading-relaxed text-ink-2 lg:col-span-4">
            Oficina, palestra, projeto de infraestrutura ou software, pesquisa em IA, ou só trocar ideia sobre
            homelab. Escreve.
          </p>
          <ul className="lg:col-span-8">
            {links.map(({ label, handle, href, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target={href.startsWith("mailto:") ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-6 border-b border-line py-6 first:border-t"
                >
                  <span className="flex items-center gap-5">
                    <Icon className="size-6 text-ink-2 transition-colors group-hover:text-signal" />
                    <span className="text-[clamp(1.75rem,3.5vw,3rem)] font-semibold tracking-[-0.04em]">{label}</span>
                  </span>
                  <span className="flex items-center gap-3">
                    <span className="hidden font-mono text-sm text-mute sm:inline">{handle}</span>
                    <span className="inline-flex size-12 items-center justify-center rounded-full border border-line transition-all duration-300 group-hover:border-signal group-hover:bg-signal group-hover:text-white">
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
