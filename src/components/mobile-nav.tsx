"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu as MenuIcon, Search, X } from "lucide-react";
import { nav, navSecondary, site, whatsappHref } from "@/content/site";
import { GitHubIcon, LinkedInIcon, WhatsAppIcon } from "./icons";

const FOCUSABLE = 'a[href], button:not([disabled])';

export function MobileNav() {
  const pathname = usePathname();
  // O menu fica "aberto nesta rota": se a rota mudar, ele fecha sem efeito extra.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const panel = panelRef.current;
    if (!panel) return;

    const focusables = () => Array.from(panel.querySelectorAll<HTMLElement>(FOCUSABLE));

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenOn(null);
        toggleRef.current?.focus();
        return;
      }
      if (e.key !== "Tab") return;
      const items = focusables();
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;
      if (e.shiftKey && (active === first || !panel.contains(active))) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && (active === last || !panel.contains(active))) {
        e.preventDefault();
        first.focus();
      }
    };

    const mq = window.matchMedia("(min-width: 64rem)");
    const onResize = () => {
      if (mq.matches) setOpenOn(null);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onResize);
    const raf = requestAnimationFrame(() => focusables()[0]?.focus());

    return () => {
      cancelAnimationFrame(raf);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onResize);
    };
  }, [open]);

  const openSearch = () => {
    setOpenOn(null);
    window.dispatchEvent(new Event("open-command-menu"));
  };

  const portalRoot = typeof document !== "undefined" ? document.getElementById("mobile-menu-root") ?? document.body : null;

  return (
    <>
      <button
        ref={toggleRef}
        type="button"
        onClick={() => setOpenOn(open ? null : pathname)}
        aria-expanded={open}
        aria-controls="menu-mobile"
        aria-label={open ? "Fechar menu" : "Abrir menu"}
        className="inline-flex size-9 items-center justify-center rounded-full border border-line text-ink transition-colors hover:border-ink lg:hidden"
      >
        {open ? <X className="size-4" strokeWidth={1.75} /> : <MenuIcon className="size-4" strokeWidth={1.75} />}
      </button>

      {open &&
        portalRoot &&
        createPortal(
          <div
            ref={panelRef}
            id="menu-mobile"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="fixed inset-x-0 bottom-0 top-16 z-30 overflow-y-auto border-t border-line bg-paper lg:hidden"
          >
            <div className="container-x flex min-h-full flex-col py-6">
              <nav aria-label="Principal">
                <ul className="border-t border-ink">
                  {nav.map((item) => (
                    <li key={item.href} className="border-b border-line">
                      <Link
                        href={item.href}
                        onClick={() => setOpenOn(null)}
                        className="flex items-center justify-between gap-4 py-4"
                      >
                        <span className="text-[1.7rem] font-semibold leading-none tracking-[-0.035em]">{item.label}</span>
                        <ArrowUpRight className="size-4 text-mute" strokeWidth={1.75} />
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>

              <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-[15px]">
                {navSecondary.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} onClick={() => setOpenOn(null)} className="link-u text-ink-2">
                      {item.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <button type="button" onClick={openSearch} className="link-u inline-flex items-center gap-1.5 text-ink-2">
                    <Search className="size-3.5" strokeWidth={2} /> Buscar
                  </button>
                </li>
              </ul>

              <div className="mt-auto pt-10">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpenOn(null)}
                  className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-ink text-[15px] font-medium text-paper transition-colors hover:bg-signal hover:text-white"
                >
                  Pedir orçamento no WhatsApp
                  <WhatsAppIcon className="size-[17px]" />
                </a>
                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 text-sm text-ink-2">
                  <div className="flex items-center gap-4">
                    <a
                      href={site.links.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setOpenOn(null)}
                      className="inline-flex items-center gap-2 transition-colors hover:text-ink"
                    >
                      <LinkedInIcon className="size-4" /> LinkedIn
                    </a>
                    <a
                      href={site.links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setOpenOn(null)}
                      className="inline-flex items-center gap-2 transition-colors hover:text-ink"
                    >
                      <GitHubIcon className="size-4" /> GitHub
                    </a>
                  </div>
                  <span className="label normal-case tracking-normal">Umuarama (PR) · remoto</span>
                </div>
              </div>
            </div>
          </div>,
          portalRoot,
        )}
    </>
  );
}
