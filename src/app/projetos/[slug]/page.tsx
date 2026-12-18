import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ViewTransition } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { caseStudies, getProject } from "@/content/projects";
import { after, before } from "@/content/lab";
import { whatsappHref } from "@/content/site";
import { ProjectGlyph } from "@/components/glyphs";
import { ClusterMap } from "@/components/cluster-map";
import { WhatsAppIcon } from "@/components/icons";
import { Chip, StatusPill } from "@/components/ui";

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projetos/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  return {
    title: p.title,
    description: p.summary,
    alternates: { canonical: `/projetos/${p.slug}/` },
    openGraph: { title: `${p.title} · André Codato`, description: p.summary },
  };
}

export default async function ProjectPage({ params }: PageProps<"/projetos/[slug]">) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p || !p.study) notFound();

  const i = caseStudies.findIndex((f) => f.slug === p.slug);
  const next = caseStudies[(i + 1) % caseStudies.length];
  const s = p.study;

  return (
    <article className="pb-24">
      <div className="container-x pt-10 md:pt-14">
        <div className="flex items-center justify-between gap-4">
          <Link href="/#cases" className="label inline-flex items-center gap-2 text-ink transition-colors hover:text-signal">
            <ArrowLeft className="size-3.5" /> Cases
          </Link>
          <span className="label">P-{String(i + 1).padStart(2, "0")} de {String(caseStudies.length).padStart(2, "0")}</span>
        </div>

        <header className="mt-10 grid gap-10 border-b border-line pb-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <StatusPill status={p.status} />
              <span className="label">{p.areas.join(" / ")}</span>
              {p.year && <span className="label">{p.year}</span>}
            </div>
            <ViewTransition name={`project-title-${p.slug}`}>
              <h1 className="display mt-6 w-fit text-[clamp(3.5rem,9.5vw,8rem)]">{p.title}</h1>
            </ViewTransition>
            <p className="intro mt-5 font-serif text-[clamp(1.5rem,2.6vw,2.1rem)] italic leading-tight text-ink-2">{p.kicker}</p>
            <p className="intro mt-6 max-w-2xl text-[18px] leading-relaxed" style={{ animationDelay: "80ms" }}>{p.summary}</p>
            {p.role && (
              <p className="mt-6 max-w-2xl text-[15px] text-ink-2">
                <span className="label mr-2 text-ink">Papel</span>
                {p.role}
              </p>
            )}
            {p.links && (
              <div className="mt-8 flex flex-wrap gap-3">
                {p.links.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex h-11 items-center gap-2 rounded-full bg-ink pl-5 pr-4 text-sm font-medium text-paper transition-colors hover:bg-signal hover:text-white"
                  >
                    {l.label}
                    <ArrowUpRight className="size-4 transition-transform group-hover:rotate-45" />
                  </a>
                ))}
              </div>
            )}
          </div>
          <div className="lg:col-span-5">
            {p.glyph && (
              <div className="intro relative aspect-[12/7] overflow-hidden rounded-2xl border border-line bg-paper-2 text-ink" style={{ animationDelay: "120ms" }}>
                <div
                  className="absolute inset-0 opacity-70"
                  style={{
                    backgroundImage:
                      "linear-gradient(var(--line-soft) 1px, transparent 1px), linear-gradient(90deg, var(--line-soft) 1px, transparent 1px)",
                    backgroundSize: "24px 24px",
                  }}
                />
                <ProjectGlyph glyph={p.glyph} className="absolute inset-0 m-auto h-[84%] w-[84%]" />
                <span className="label absolute bottom-3 left-4">fig. {p.slug}</span>
              </div>
            )}
          </div>
        </header>

        {p.metrics && (
          <dl className={`grid border-b border-line ${p.metrics.length === 2 ? "sm:grid-cols-2" : "sm:grid-cols-3"}`}>
            {p.metrics.map((m, k) => (
              <div key={m.label} className={`py-7 sm:px-6 ${k === 0 ? "sm:pl-0" : "border-t border-line sm:border-l sm:border-t-0"}`}>
                <dt className="sr-only">{m.label}</dt>
                <dd className="text-[clamp(2.25rem,4.5vw,3.5rem)] font-semibold leading-none tracking-[-0.045em]">{m.value}</dd>
                <dd className="mt-2 text-sm text-ink-2">{m.label}</dd>
              </div>
            ))}
          </dl>
        )}

        {s && (
          <div className="mt-16 grid gap-x-10 gap-y-16 lg:grid-cols-12">
            <aside className="lg:col-span-3">
              <div className="lg:sticky lg:top-24">
                <p className="label text-ink">Stack</p>
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {p.stack.map((t) => (
                    <li key={t}><Chip>{t}</Chip></li>
                  ))}
                </ul>
                <div className="mt-8 border-t border-line pt-5">
                  <p className="text-sm leading-relaxed text-ink-2">Precisa de algo parecido?</p>
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex h-10 items-center gap-2 rounded-full bg-ink pl-4 pr-3.5 text-sm font-medium text-paper transition-colors hover:bg-signal hover:text-white"
                  >
                    Pedir orçamento
                    <WhatsAppIcon className="size-4" />
                  </a>
                </div>
              </div>
            </aside>

            <div className="space-y-16 lg:col-span-9">
              <section className="reveal">
                <h2 className="label text-signal">Contexto</h2>
                <p className="mt-4 max-w-3xl text-[clamp(1.35rem,2.3vw,1.85rem)] font-medium leading-[1.3] tracking-[-0.025em]">
                  {s.context}
                </p>
              </section>

              <section>
                <h2 className="label text-signal">O que foi construído</h2>
                <ol className="mt-5 border-t border-line">
                  {s.built.map((b, k) => (
                    <li key={b} className="reveal grid grid-cols-[3rem_1fr] gap-2 border-b border-line py-5">
                      <span className="font-mono text-xs text-mute">{String(k + 1).padStart(2, "0")}</span>
                      <span className="text-[17px] leading-relaxed">{b}</span>
                    </li>
                  ))}
                </ol>
              </section>

              {s.architecture && (
                <section className="reveal">
                  <h2 className="label text-signal">Arquitetura</h2>
                  <div className="mt-5 overflow-hidden rounded-2xl border border-line">
                    {s.architecture.map((a, k) => (
                      <div key={a.layer} className={`grid gap-1 bg-paper-2 px-5 py-4 sm:grid-cols-[11rem_1fr] sm:gap-6 ${k ? "border-t border-line" : ""}`}>
                        <span className="font-mono text-[13px] text-ink">{a.layer}</span>
                        <span className="text-[15px] text-ink-2">{a.detail}</span>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {s.decisions && (
                <section>
                  <h2 className="label text-signal">Decisões de engenharia</h2>
                  <ul className="mt-5 grid gap-4 md:grid-cols-2">
                    {s.decisions.map((d) => (
                      <li key={d} className="reveal rounded-2xl border border-line p-5 text-[15px] leading-relaxed text-ink-2">
                        <span className="mb-3 block h-px w-6 bg-signal" />
                        {d}
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {s.next && (
                <section className="reveal">
                  <h2 className="label text-signal">Na fila</h2>
                  <ul className="mt-5 space-y-3">
                    {s.next.map((n) => (
                      <li key={n} className="flex gap-3 font-serif text-xl italic leading-snug text-ink-2">
                        <ArrowRight className="mt-1.5 size-4 shrink-0 text-signal" />
                        {n}
                      </li>
                    ))}
                  </ul>
                </section>
              )}
            </div>
          </div>
        )}

        {p.slug === "pve-inovatech" && (
          <>
            <section className="reveal mt-16 border-t border-ink pt-5">
              <h2 className="label text-signal">Antes → agora</h2>
              <div className="mt-5 grid items-stretch gap-4 md:grid-cols-[1fr_auto_1fr]">
                <div className="rounded-2xl border border-dashed border-line p-5 md:p-6">
                  <p className="label">{before.label}</p>
                  <p className="mt-2 text-2xl font-semibold tracking-tight text-mute line-through decoration-signal decoration-2 md:text-3xl">
                    {before.title}
                  </p>
                  <p className="mt-3 text-[15px] leading-relaxed text-ink-2">{before.detail}</p>
                </div>
                <div className="flex items-center justify-center text-signal">
                  <ArrowRight className="size-6 rotate-90 md:rotate-0" strokeWidth={1.5} />
                </div>
                <div className="rounded-2xl border border-ink p-5 md:p-6">
                  <p className="label text-ink">{after.label}</p>
                  <p className="mt-2 text-2xl font-semibold tracking-tight md:text-3xl">{after.title}</p>
                  <p className="mt-3 text-[15px] leading-relaxed text-ink-2">{after.detail}</p>
                </div>
              </div>
            </section>

            <section className="reveal mt-12 border-t border-ink pt-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="label text-signal">O cluster por dentro</h2>
                <p className="label">3 nós · ambiente real do laboratório</p>
              </div>
              <div className="mt-5">
                <ClusterMap />
              </div>
            </section>
            <Link
              href="/projetos/chromecluster/"
              className="group mt-4 flex items-center justify-between gap-4 rounded-2xl border border-line bg-paper-2 px-5 py-4 transition-colors hover:border-ink"
            >
              <p className="text-[15px] leading-relaxed text-ink-2">
                <span className="label mr-2 text-ink">Do mesmo lab</span>
                ~100 Chromebooks reaproveitados como nós de um Docker Swarm, configurados por um script.
              </p>
              <ArrowUpRight className="size-4 shrink-0 text-mute transition-colors group-hover:text-signal" />
            </Link>
          </>
        )}
      </div>

      <div className="container-x mt-24">
        <Link
          href={`/projetos/${next.slug}/`}
          className="group flex flex-col gap-4 rounded-2xl bg-ink p-8 text-paper transition-colors hover:bg-signal md:flex-row md:items-end md:justify-between md:p-10"
        >
          <div>
            <p className="label text-paper/60 group-hover:text-white/80">Próximo projeto</p>
            <p className="mt-4 text-[clamp(2.5rem,6vw,5rem)] font-semibold leading-none tracking-[-0.045em]">{next.title}</p>
            <p className="mt-3 font-serif text-xl italic text-paper/70 group-hover:text-white/85">{next.kicker}</p>
          </div>
          <ArrowRight className="size-10 shrink-0 transition-transform duration-300 group-hover:translate-x-2" strokeWidth={1.25} />
        </Link>
      </div>
    </article>
  );
}
