"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { areas, projects, statusLabel, type Area, type Status } from "@/content/projects";

const tone: Record<Status, string> = {
  ativo: "bg-ok",
  "no-ar": "bg-ok",
  pausado: "bg-warn",
  planejado: "bg-idle",
  concluido: "bg-idle",
};

export function ProjectIndex({ limit }: { limit?: number }) {
  const [filter, setFilter] = useState<Area | "Todos">("Todos");

  const counts = useMemo(() => {
    const c = new Map<Area, number>();
    for (const p of projects) for (const a of p.areas) c.set(a, (c.get(a) ?? 0) + 1);
    return c;
  }, []);

  const list = useMemo(() => {
    const l = filter === "Todos" ? projects : projects.filter((p) => p.areas.includes(filter));
    return limit ? l.slice(0, limit) : l;
  }, [filter, limit]);

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="toolbar" aria-label="Filtrar por área">
        {(["Todos", ...areas] as const).map((a) => {
          const on = filter === a;
          const n = a === "Todos" ? projects.length : counts.get(a) ?? 0;
          return (
            <button
              key={a}
              type="button"
              aria-pressed={on}
              onClick={() => setFilter(a)}
              className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-sm transition-colors ${
                on ? "border-ink bg-ink text-paper" : "border-line text-ink-2 hover:border-ink hover:text-ink"
              }`}
            >
              {a}
              <span className={`font-mono text-[10px] ${on ? "text-paper/60" : "text-mute"}`}>{n}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-8 border-t border-ink" role="table" aria-label="Índice de projetos">
        <div role="row" className="label hidden grid-cols-12 gap-4 border-b border-line py-3 md:grid">
          <span role="columnheader" className="col-span-1">Nº</span>
          <span role="columnheader" className="col-span-4">Projeto</span>
          <span role="columnheader" className="col-span-2">Área</span>
          <span role="columnheader" className="col-span-3">Stack</span>
          <span role="columnheader" className="col-span-1">Status</span>
          <span role="columnheader" className="col-span-1 text-right">Ano</span>
        </div>
        {list.map((p) => {
          const n = projects.indexOf(p) + 1;
          const href = p.featured ? `/projetos/${p.slug}/` : p.links?.[0]?.href;
          const external = !p.featured && !!href;
          const Row = (
            <>
              <span className="col-span-1 hidden font-mono text-xs text-mute md:block">{String(n).padStart(2, "0")}</span>
              <span className="col-span-12 md:col-span-4">
                <span className="flex items-center gap-2 text-[17px] font-medium tracking-tight text-ink">
                  {p.title}
                  {href && (
                    <ArrowUpRight className="size-3.5 text-mute transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-signal" />
                  )}
                </span>
                <span className="mt-0.5 block text-sm text-ink-2">{p.summary}</span>
              </span>
              <span className="col-span-6 font-mono text-xs text-ink-2 md:col-span-2">{p.areas.join(" · ")}</span>
              <span className="col-span-12 hidden text-sm text-ink-2 md:col-span-3 md:block">{p.stack.slice(0, 4).join(", ")}</span>
              <span className="col-span-4 flex items-center gap-1.5 text-xs text-ink-2 md:col-span-1">
                <span className={`size-1.5 rounded-full ${tone[p.status]}`} />
                {statusLabel[p.status]}
              </span>
              <span className="col-span-2 text-right font-mono text-xs text-mute md:col-span-1">{p.year ?? "—"}</span>
            </>
          );
          const cls = "group grid grid-cols-12 items-baseline gap-x-4 gap-y-2 border-b border-line py-5 transition-colors";
          if (!href) return <div key={p.slug} role="row" className={cls}>{Row}</div>;
          return external ? (
            <a key={p.slug} role="row" href={href} target="_blank" rel="noopener noreferrer" className={`${cls} hover:bg-paper-2`}>
              {Row}
            </a>
          ) : (
            <Link key={p.slug} role="row" href={href} className={`${cls} hover:bg-paper-2`}>
              {Row}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
