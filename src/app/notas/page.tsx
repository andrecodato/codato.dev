import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { formatDate, notas, proximas } from "@/content/notas";

export const metadata: Metadata = {
  title: "Notas",
  description: "Textos de André Codato sobre infraestrutura, software, IA e ensino.",
  alternates: { canonical: "/notas/" },
};

export default function NotasPage() {
  return (
    <div className="container-x pb-24 pt-10 md:pt-14">
      <Link href="/" className="label inline-flex items-center gap-2 text-ink transition-colors hover:text-signal">
        <ArrowLeft className="size-3.5" /> Início
      </Link>
      <h1 className="display intro mt-8 text-[clamp(3.5rem,11vw,9rem)]">Notas</h1>
      <p className="intro mt-6 max-w-2xl text-[17px] leading-relaxed text-ink-2" style={{ animationDelay: "120ms" }}>
        O que estou construindo, estudando e decidindo. Assine pelo{" "}
        <a className="underline decoration-signal underline-offset-4" href="/notas/feed.xml">RSS</a>.
      </p>

      <ul className="mt-14 border-t border-ink">
        {notas.map((n) => (
          <li key={n.slug}>
            <Link href={`/notas/${n.slug}/`} className="group grid gap-2 border-b border-line py-8 md:grid-cols-12 md:gap-6">
              <span className="font-mono text-sm text-mute md:col-span-2">{formatDate(n.date)}</span>
              <span className="md:col-span-7">
                <span className="block text-[clamp(1.6rem,3vw,2.4rem)] font-semibold leading-tight tracking-[-0.035em] transition-colors group-hover:text-signal">
                  {n.title}
                </span>
                <span className="mt-2 block text-[15px] leading-relaxed text-ink-2">{n.summary}</span>
              </span>
              <span className="label md:col-span-3 md:text-right">{n.tags.join(" · ")}</span>
            </Link>
          </li>
        ))}
      </ul>

      <div className="mt-16 max-w-2xl">
        <p className="label text-ink">Na prensa</p>
        <ul className="mt-3">
          {proximas.map((p) => (
            <li key={p} className="border-b border-line py-3 font-serif text-xl italic text-ink-2">{p}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
