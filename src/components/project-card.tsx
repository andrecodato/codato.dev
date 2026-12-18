import Link from "next/link";
import { ViewTransition } from "react";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/content/projects";
import { ProjectGlyph } from "./glyphs";
import { StatusPill } from "./ui";

export function ProjectCard({ project, index, wide = false }: { project: Project; index: number; wide?: boolean }) {
  const metric = project.metrics?.[0];
  return (
    <Link
      href={`/projetos/${project.slug}/`}
      className="reveal group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-paper-2 transition-[border-color,transform] duration-500 ease-[cubic-bezier(.2,.7,.2,1)] hover:-translate-y-1 hover:border-ink"
    >
      <div className="flex items-center justify-between px-5 pt-5">
        <span className="label">P-{String(index + 1).padStart(2, "0")} · {project.areas.join(" / ")}</span>
        <StatusPill status={project.status} />
      </div>

      <div className={`relative mx-5 mt-4 overflow-hidden rounded-xl border border-line-soft bg-paper text-ink ${wide ? "aspect-[16/7]" : "aspect-[16/9]"}`}>
        <div
          className="absolute inset-0 opacity-60"
          style={{
            backgroundImage:
              "linear-gradient(var(--line-soft) 1px, transparent 1px), linear-gradient(90deg, var(--line-soft) 1px, transparent 1px)",
            backgroundSize: "20px 20px",
          }}
        />
        {project.glyph && (
          <ProjectGlyph
            glyph={project.glyph}
            className="absolute inset-0 m-auto h-[86%] w-[86%] transition-transform duration-700 ease-[cubic-bezier(.2,.7,.2,1)] group-hover:scale-[1.04]"
          />
        )}
      </div>

      <div className="flex flex-1 flex-col px-5 pb-5 pt-5">
        <ViewTransition name={`project-title-${project.slug}`}>
          <h3 className="w-fit text-[1.75rem] font-semibold leading-none tracking-[-0.035em] md:text-[2rem]">{project.title}</h3>
        </ViewTransition>
        <p className="mt-2 font-serif text-lg italic leading-snug text-ink-2">{project.kicker}</p>
        <p className={`mt-3 text-[15px] leading-relaxed text-ink-2 ${wide ? "max-w-2xl" : "line-clamp-4"}`}>{project.summary}</p>

        <div className="mt-auto flex items-end justify-between gap-4 pt-6">
          {metric ? (
            <div>
              <p className="text-2xl font-semibold tracking-tight">{metric.value}</p>
              <p className="label normal-case tracking-normal">{metric.label}</p>
            </div>
          ) : (
            <p className="label normal-case tracking-normal">{project.stack.slice(0, 3).join(" · ")}</p>
          )}
          <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-line transition-all duration-300 group-hover:border-signal group-hover:bg-signal group-hover:text-white">
            <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:rotate-45" strokeWidth={1.75} />
          </span>
        </div>
      </div>
    </Link>
  );
}
