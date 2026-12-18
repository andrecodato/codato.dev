import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { formatDate, notas } from "@/content/notas";
import { site } from "@/content/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return notas.map((n) => ({ slug: n.slug }));
}

export async function generateMetadata({ params }: PageProps<"/notas/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const n = notas.find((x) => x.slug === slug);
  if (!n) return {};
  return {
    title: n.title,
    description: n.summary,
    alternates: { canonical: `/notas/${n.slug}/` },
    openGraph: { type: "article", title: n.title, description: n.summary, publishedTime: n.date },
  };
}

export default async function NotaPage({ params }: PageProps<"/notas/[slug]">) {
  const { slug } = await params;
  const n = notas.find((x) => x.slug === slug);
  if (!n) notFound();
  const { default: Body } = await import(`@/content/notas/${slug}.mdx`);

  return (
    <article className="container-x pb-24 pt-10 md:pt-14">
      <Link href="/notas/" className="label inline-flex items-center gap-2 text-ink transition-colors hover:text-signal">
        <ArrowLeft className="size-3.5" /> Notas
      </Link>
      <header className="mx-auto mt-10 max-w-3xl border-b border-line pb-10">
        <p className="label">{formatDate(n.date)} · {n.tags.join(", ")}</p>
        <h1 className="display intro mt-5 text-[clamp(2.75rem,7vw,5.25rem)] leading-[0.95]">{n.title}</h1>
        <p className="intro mt-6 font-serif text-2xl italic leading-snug text-ink-2" style={{ animationDelay: "100ms" }}>
          {n.summary}
        </p>
        <p className="mt-6 text-sm text-ink-2">por <span className="text-ink">{site.name}</span></p>
      </header>
      <div className="prose-note mx-auto mt-10 max-w-3xl">
        <Body />
      </div>
    </article>
  );
}
