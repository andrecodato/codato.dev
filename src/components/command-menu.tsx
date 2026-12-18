"use client";

import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowUpRight, CornerDownLeft, Search } from "lucide-react";
import { caseStudies } from "@/content/projects";
import { site, whatsappHref } from "@/content/site";
import { setTheme } from "./theme-toggle";

type Action =
  | { kind: "go"; href: string }
  | { kind: "open"; href: string }
  | { kind: "theme" }
  | { kind: "copy" };

type Item = {
  id: string;
  group: string;
  label: string;
  hint?: string;
  keywords?: string;
  action: Action;
};

// Itens são dados puros: nenhum ref ou callback no render.
const ITEMS: Item[] = [
  ...(
    [
      ["/#inicio", "Início"],
      ["/#cases", "Cases"],
      ["/#servicos", "Serviços"],
      ["/sobre/", "Sobre"],
      ["/ensino/", "Ensino e pesquisa"],
      ["/#contato", "Contato"],
      ["/projetos/", "Índice de projetos"],
      ["/notas/", "Notas"],
    ] as const
  ).map(([href, label]) => ({ id: href, group: "Ir para", label, action: { kind: "go", href } as Action })),
  ...caseStudies.map((p) => ({
    id: p.slug,
    group: "Projetos",
    label: p.title,
    hint: p.kicker,
    keywords: p.stack.join(" "),
    action: { kind: "go", href: `/projetos/${p.slug}/` } as Action,
  })),
  { id: "whatsapp", group: "Links", label: "Pedir orçamento no WhatsApp", hint: "wa.me", keywords: "contato orçamento proposta", action: { kind: "open", href: whatsappHref } },
  { id: "gh", group: "Links", label: "GitHub", hint: "github.com/andrecodato", action: { kind: "open", href: site.links.github } },
  { id: "in", group: "Links", label: "LinkedIn", hint: "in/andrecodato", action: { kind: "open", href: site.links.linkedin } },
  { id: "theme", group: "Ações", label: "Alternar tema", keywords: "claro escuro dark light", action: { kind: "theme" } },
  { id: "copy", group: "Ações", label: "Copiar link do site", action: { kind: "copy" } },
];

const norm = (s: string) =>
  s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

export function CommandMenu() {
  const router = useRouter();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listId = useId();
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);

  const close = useCallback(() => dialogRef.current?.close(), []);
  const open = useCallback(() => {
    const d = dialogRef.current;
    if (!d || d.open) return;
    setQuery("");
    setActive(0);
    d.showModal();
    requestAnimationFrame(() => inputRef.current?.focus());
  }, []);

  const run = useCallback(
    (item: Item) => {
      const act = item.action;
      dialogRef.current?.close();
      if (act.kind === "go") router.push(act.href);
      else if (act.kind === "open") window.open(act.href, "_blank", "noopener");
      else if (act.kind === "theme") setTheme();
      else navigator.clipboard?.writeText(site.url);
    },
    [router],
  );

  const filtered = useMemo(() => {
    const q = norm(query.trim());
    if (!q) return ITEMS;
    return ITEMS.filter((i) => norm(`${i.label} ${i.hint ?? ""} ${i.keywords ?? ""} ${i.group}`).includes(q));
  }, [query]);

  // Atalhos globais: Ctrl/⌘+K e "/" fora de campos de texto.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      const typing = t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable);
      if ((e.key === "k" || e.key === "K") && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        if (dialogRef.current?.open) close();
        else open();
      } else if (e.key === "/" && !typing) {
        e.preventDefault();
        open();
      }
    };
    const onOpen = () => open();
    window.addEventListener("keydown", onKey);
    window.addEventListener("open-command-menu", onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("open-command-menu", onOpen);
    };
  }, [open, close]);

  const onInputKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => Math.min(a + 1, filtered.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => Math.max(a - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      const it = filtered[active];
      if (it) run(it);
    }
  };

  useEffect(() => {
    document.getElementById(`${listId}-${active}`)?.scrollIntoView({ block: "nearest" });
  }, [active, listId]);


  return (
    <dialog
      ref={dialogRef}
      aria-label="Paleta de comandos"
      className="m-auto mt-[12vh] w-[min(36rem,calc(100vw-2rem))] overflow-hidden rounded-2xl border border-line bg-paper-2 p-0 text-ink shadow-[0_30px_80px_-20px_rgb(0_0_0/0.45)]"
      onClick={(e) => {
        if (e.target === dialogRef.current) close();
      }}
    >
      <div className="flex items-center gap-3 border-b border-line px-4">
        <Search className="size-4 text-mute" strokeWidth={1.75} />
        <input
          ref={inputRef}
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setActive(0);
          }}
          onKeyDown={onInputKey}
          placeholder="Para onde? Seções, cases, links…"
          className="h-14 w-full bg-transparent text-[15px] outline-none placeholder:text-mute"
          role="combobox"
          aria-expanded="true"
          aria-controls={listId}
          aria-activedescendant={filtered.length ? `${listId}-${active}` : undefined}
          autoComplete="off"
          spellCheck={false}
        />
        <kbd className="label rounded border border-line px-1.5 py-0.5 normal-case">esc</kbd>
      </div>

      <ul id={listId} role="listbox" className="max-h-[min(26rem,60vh)] overflow-y-auto p-2">
        {filtered.length === 0 && <li className="px-3 py-8 text-center text-sm text-mute">Nada por aqui.</li>}
        {filtered.map((item, i) => {
          const header = i === 0 || filtered[i - 1].group !== item.group ? item.group : null;
          const isActive = i === active;
          return (
            <li key={item.id} role="presentation">
              {header && <div className="label px-3 pb-1 pt-3">{header}</div>}
              <div
                id={`${listId}-${i}`}
                role="option"
                aria-selected={isActive}
                onMouseMove={() => setActive(i)}
                onClick={() => run(item)}
                className={`flex cursor-pointer items-center justify-between gap-4 rounded-lg px-3 py-2.5 text-sm ${
                  isActive ? "bg-ink text-paper" : "text-ink"
                }`}
              >
                <span className="truncate">
                  {item.label}
                  {item.hint && (
                    <span className={`ml-2 font-serif italic ${isActive ? "text-paper/70" : "text-mute"}`}>
                      {item.hint}
                    </span>
                  )}
                </span>
                {item.group === "Links" ? (
                  <ArrowUpRight className="size-4 shrink-0" strokeWidth={1.75} />
                ) : (
                  isActive && <CornerDownLeft className="size-4 shrink-0" strokeWidth={1.75} />
                )}
              </div>
            </li>
          );
        })}
      </ul>
      <div className="flex items-center justify-between border-t border-line px-4 py-2.5">
        <span className="label normal-case tracking-normal">↑↓ navegar · ↵ abrir</span>
        <span className="label">codato.dev</span>
      </div>
    </dialog>
  );
}

/** Botão que abre a paleta (o diálogo escuta o evento). */
export function CommandButton({ className = "" }: { className?: string }) {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event("open-command-menu"))}
      className={`group inline-flex h-9 items-center gap-2 rounded-full border border-line pl-3 pr-2 text-sm text-ink-2 transition-colors hover:border-ink hover:text-ink ${className}`}
      aria-label="Abrir paleta de comandos"
    >
      <Search className="size-3.5" strokeWidth={2} />
      <span>Buscar</span>
      <kbd className="label hidden rounded-full border border-line px-1.5 py-px normal-case tracking-normal group-hover:border-ink/30 xl:inline">
        Ctrl K
      </kbd>
    </button>
  );
}
