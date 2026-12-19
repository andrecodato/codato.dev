import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { agora, alem, stack, trajetoria } from "@/content/perfil";
import { site } from "@/content/site";
import { Ecosystem } from "@/components/ecosystem";
import { CtaBand } from "@/components/cta-band";
import { Chip, SectionHead } from "@/components/ui";

export const metadata: Metadata = {
  title: "Sobre",
  description:
    "Trajetória, stack, ecossistema e o que fica fora do terminal: quem é André Codato, desenvolvedor de infraestrutura, DevOps e sistemas sob medida em Umuarama (PR).",
  alternates: { canonical: "/sobre/" },
};

export default function SobrePage() {
  return (
    <>
      <div className="container-x pb-20 pt-10 md:pt-14">
        <Link href="/" className="label inline-flex items-center gap-2 text-ink transition-colors hover:text-signal">
          <ArrowLeft className="size-3.5" /> Início
        </Link>
        <h1 className="display intro mt-8 text-[clamp(3.5rem,11vw,9rem)]">
          Sobre<span className="font-serif font-normal italic tracking-[-0.03em] text-ink-2"> mim</span>
        </h1>
        <p className="intro mt-6 max-w-2xl text-[17px] leading-relaxed text-ink-2" style={{ animationDelay: "120ms" }}>
          Sou André Codato, desenvolvedor de infraestrutura e software em Umuarama (PR). Responsável pela
          reestruturação técnica do InovaTECH, o laboratório de tecnologia da UNIPAR, e sócio da hamburgueria O Porão
          de 2022 a 2026. Gosto de entender a operação antes de mexer na tecnologia — do caixa ao cluster.
        </p>
        <dl className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["Base", "Umuarama, PR"],
            ["Atendimento", "Remoto"],
            ["Formação", "ADS · UNIPAR"],
            ["Rumo", "Mestrado em IA · docência"],
          ].map(([k, v]) => (
            <div key={k} className="bg-paper-2 px-5 py-4">
              <dt className="label">{k}</dt>
              <dd className="mt-1.5 text-[15px] font-medium tracking-tight">{v}</dd>
            </div>
          ))}
        </dl>
      </div>

      <section id="trajetoria" aria-labelledby="trajetoria-title" className="container-x py-16 md:py-24">
        <SectionHead id="trajetoria-title" n="01" title="Trajetória">
          Do balcão de uma hamburgueria ao cluster de um laboratório. Cozinha, código, rack e, em breve, sala de aula.
        </SectionHead>
        <ol className="mt-12">
          {trajetoria.map((t) => (
            <li key={t.title} className="reveal group grid gap-2 border-b border-line py-7 md:grid-cols-12 md:gap-6">
              <p className={`font-mono text-sm md:col-span-3 ${t.current ? "text-signal" : "text-mute"}`}>
                {t.current && (
                  <span className="pulse mr-2 inline-block size-1.5 rounded-full bg-signal align-middle text-signal" />
                )}
                {t.when}
              </p>
              <p
                className={`text-[clamp(1.4rem,2.6vw,2.1rem)] font-semibold leading-tight tracking-[-0.035em] md:col-span-5 ${
                  t.future ? "font-serif font-normal italic text-ink-2" : ""
                }`}
              >
                {t.title}
              </p>
              <p className="text-[15px] leading-relaxed text-ink-2 md:col-span-4">{t.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="agora-title" className="container-x py-16 md:py-24">
        <SectionHead id="agora-title" n="02" title="Agora">
          O que está na bancada neste mês. Atualizado em {site.updated}.
        </SectionHead>
        <ol className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-2">
          {agora.items.map((item, i) => (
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
            {agora.paused}
          </li>
        </ol>
      </section>

      <section aria-labelledby="stack-title" className="container-x py-16 md:py-24">
        <SectionHead id="stack-title" n="03" title="Stack">
          O que eu uso em produção hoje. Do <span className="font-mono text-[14px]">git push</span> ao rack, e do rack
          à placa de vídeo.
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

      <section id="fora-do-terminal" aria-labelledby="alem-title" className="container-x py-16 md:py-24">
        <SectionHead id="alem-title" n="04" title="Fora do" accent="terminal">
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

      <section id="ecossistema" aria-labelledby="ecossistema-title" className="container-x py-16 md:py-24">
        <SectionHead id="ecossistema-title" n="05" title="Ecossistema" accent="em um grafo">
          Projetos, lugares e comunidades ligados entre si. Passe o mouse ou toque num nó para ver as ligações.
        </SectionHead>
        <div className="reveal mt-12 overflow-hidden rounded-2xl border border-line bg-paper-2">
          <Ecosystem />
        </div>
      </section>

      <CtaBand />
    </>
  );
}
