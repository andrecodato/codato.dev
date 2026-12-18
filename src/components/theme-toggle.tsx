"use client";

import { Moon, Sun } from "lucide-react";

export function setTheme(next?: "light" | "dark") {
  const root = document.documentElement;
  const value = next ?? (root.dataset.theme === "dark" ? "light" : "dark");
  const apply = () => {
    root.dataset.theme = value;
    try {
      localStorage.setItem("theme", value);
    } catch {}
  };
  // Troca com crossfade quando o navegador tem View Transitions.
  const doc = document as Document & { startViewTransition?: (cb: () => void) => unknown };
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (doc.startViewTransition && !reduce) doc.startViewTransition(apply);
  else apply();
}

export function ThemeToggle({ className = "" }: { className?: string }) {
  return (
    <button
      type="button"
      onClick={() => setTheme()}
      className={`inline-flex size-9 items-center justify-center rounded-full border border-line text-ink transition-colors hover:border-ink ${className}`}
      aria-label="Alternar tema claro e escuro"
      title="Alternar tema"
    >
      {/* Os dois ícones vão no HTML; o CSS escolhe, sem descompasso de hidratação. */}
      <Moon className="size-4 dark:hidden" strokeWidth={1.75} />
      <Sun className="hidden size-4 dark:block" strokeWidth={1.75} />
    </button>
  );
}
