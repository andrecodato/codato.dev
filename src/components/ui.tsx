import type { ReactNode } from "react";
import { statusLabel, type Status } from "@/content/projects";

const statusTone: Record<Status, string> = {
  ativo: "text-ok",
  "no-ar": "text-ok",
  pausado: "text-warn",
  planejado: "text-mute",
  concluido: "text-mute",
};

export function StatusPill({ status, className = "" }: { status: Status; className?: string }) {
  const live = status === "ativo" || status === "no-ar";
  return (
    <span className={`label inline-flex items-center gap-1.5 normal-case tracking-normal ${className}`}>
      <span className={`relative inline-block size-1.5 rounded-full bg-current ${statusTone[status]} ${live ? "pulse" : ""}`} />
      <span className="text-ink-2">{statusLabel[status]}</span>
    </span>
  );
}

export function Chip({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <span className={`inline-flex items-center rounded-full border border-line px-2.5 py-0.5 font-mono text-[11px] text-ink-2 ${className}`}>
      {children}
    </span>
  );
}

export function SectionHead({
  id,
  n,
  title,
  accent,
  children,
}: {
  id: string;
  n: string;
  title: string;
  accent?: string;
  children?: ReactNode;
}) {
  return (
    <header className="reveal grid grid-cols-12 gap-x-6 gap-y-5 border-t border-ink pt-5">
      <p className="label col-span-12 flex items-center gap-3 self-start text-ink md:col-span-2 md:pt-3">
        <span className="text-signal">§</span>
        {n}
      </p>
      <h2 id={id} className="display col-span-12 text-[clamp(2.75rem,7vw,6.5rem)] md:col-span-6">
        {title}
        {accent && <span className="font-serif font-normal italic tracking-[-0.02em] text-ink-2"> {accent}</span>}
      </h2>
      {children && <div className="col-span-12 self-end text-[15px] leading-relaxed text-ink-2 md:col-span-4">{children}</div>}
    </header>
  );
}
