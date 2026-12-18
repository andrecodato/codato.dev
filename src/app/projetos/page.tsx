import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { projects } from "@/content/projects";
import { ProjectIndex } from "@/components/project-index";

export const metadata: Metadata = {
  title: "Índice de projetos",
  description: "Cases e projetos de André Codato: infraestrutura, sistemas sob medida, web, IA, games, ensino e maker.",
  alternates: { canonical: "/projetos/" },
};

export default function ProjetosPage() {
  return (
    <div className="container-x pb-24 pt-10 md:pt-14">
      <Link href="/" className="label inline-flex items-center gap-2 text-ink transition-colors hover:text-signal">
        <ArrowLeft className="size-3.5" /> Início
      </Link>
      <h1 className="display intro mt-8 text-[clamp(3.5rem,11vw,9rem)]">
        Índice<span className="font-serif font-normal italic tracking-[-0.03em] text-ink-2"> de projetos</span>
      </h1>
      <p className="intro mt-6 max-w-2xl text-[17px] leading-relaxed text-ink-2" style={{ animationDelay: "120ms" }}>
        {projects.length} projetos, dos grandes aos de bancada. Os marcados como case abrem com contexto,
        arquitetura e as decisões por trás.
      </p>
      <div className="mt-12">
        <ProjectIndex />
      </div>
    </div>
  );
}
