import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { ensino } from "@/content/perfil";
import { CtaBand } from "@/components/cta-band";
import { SectionHead } from "@/components/ui";

export const metadata: Metadata = {
  title: "Ensino e pesquisa",
  description:
    "Oficinas, extensão, pesquisa em risco de IA e graduação em ADS: o lado de ensino de André Codato, do InovaTECH à sala de aula.",
  alternates: { canonical: "/ensino/" },
};

export default function EnsinoPage() {
  return (
    <>
      <div className="container-x pb-20 pt-10 md:pt-14">
        <Link href="/" className="label inline-flex items-center gap-2 text-ink transition-colors hover:text-signal">
          <ArrowLeft className="size-3.5" /> Início
        </Link>
        <h1 className="display intro mt-8 text-[clamp(3.25rem,10.5vw,8.5rem)]">
          Ensino<span className="font-serif font-normal italic tracking-[-0.03em] text-ink-2"> e pesquisa</span>
        </h1>
        <blockquote
          className="intro mt-8 max-w-4xl font-serif text-[clamp(1.75rem,3.4vw,2.75rem)] italic leading-[1.1] tracking-[-0.02em]"
          style={{ animationDelay: "120ms" }}
        >
          <span className="text-signal">“</span>
          {ensino.goal}
          <span className="text-signal">”</span>
        </blockquote>
      </div>

      <section aria-labelledby="oficinas" className="container-x py-16 md:py-24">
        <SectionHead id="oficinas" n="01" title="Oficinas &" accent="extensão">
          Oficinas, conteúdo e projetos que levam a prática do laboratório para a sala de aula e para a comunidade.
        </SectionHead>
        <ul className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {ensino.blocks.map((b) => {
            const inner = (
              <>
                <div className="flex items-center justify-between gap-3">
                  <span className="label text-signal">{b.tag}</span>
                  <span className="label text-right">{b.meta}</span>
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
                  <Link
                    href={b.href}
                    className="flex h-full flex-col rounded-2xl border border-line bg-paper-2 p-6 transition-colors hover:border-ink"
                  >
                    {inner}
                  </Link>
                ) : (
                  <div className="flex h-full flex-col rounded-2xl border border-line bg-paper-2 p-6">{inner}</div>
                )}
              </li>
            );
          })}
        </ul>
      </section>

      <section aria-labelledby="pesquisa" className="container-x py-16 md:py-24">
        <SectionHead id="pesquisa" n="02" title="Pesquisa" accent="em aberto">
          Rumo ao mestrado, com os textos saindo aqui nas notas conforme amadurecem.
        </SectionHead>
        <div className="mt-12 grid gap-4 lg:grid-cols-12">
          <div className="reveal rounded-2xl bg-ink p-7 text-paper lg:col-span-7 md:p-9">
            <p className="label text-signal">Pesquisa · rumo ao mestrado</p>
            <p className="mt-5 text-[clamp(2rem,3.6vw,3rem)] font-semibold leading-none tracking-[-0.04em]">
              {ensino.research.title}
            </p>
            <p className="mt-4 max-w-xl text-[16px] leading-relaxed text-paper/75">{ensino.research.text}</p>
            <Link href="/notas/" className="mt-7 inline-flex items-center gap-1.5 text-sm font-medium text-paper">
              <span className="link-u">Ler as notas</span>
              <ArrowUpRight className="size-4" />
            </Link>
          </div>
          <div className="reveal rounded-2xl border border-line p-7 lg:col-span-5 md:p-9">
            <p className="label text-ink">Na sala de aula</p>
            <ul className="mt-4">
              {ensino.coursework.map((c) => (
                <li key={c} className="border-b border-line py-3 text-[15px] last:border-0">{c}</li>
              ))}
            </ul>
            <p className="mt-5 text-sm leading-relaxed text-ink-2">ADS na UNIPAR, na reta final.</p>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
