import Link from "next/link";
import { nav, whatsappHref } from "@/content/site";
import { Mark, WhatsAppIcon } from "./icons";
import { CommandButton } from "./command-menu";
import { ThemeToggle } from "./theme-toggle";
import { MobileNav } from "./mobile-nav";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/80 backdrop-blur-md supports-[backdrop-filter]:bg-paper/70">
      <div className="container-x flex h-16 items-center justify-between gap-4">
        <Link href="/" className="group flex shrink-0 items-center gap-2.5" aria-label="codato.dev, página inicial">
          <Mark className="size-7 transition-transform duration-500 group-hover:rotate-[-8deg]" />
          <span className="font-mono text-[13px] tracking-tight">
            codato<span className="text-signal">.</span>dev
          </span>
        </Link>

        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex items-center gap-5 xl:gap-7">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-sm text-ink-2 transition-colors hover:text-ink">
                  <span className="link-u">{item.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden items-center gap-2 lg:flex">
            <CommandButton />
            <ThemeToggle />
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-1 inline-flex h-9 items-center gap-2 rounded-full bg-ink pl-4 pr-3.5 text-sm font-medium text-paper transition-colors hover:bg-signal hover:text-white"
            >
              Pedir orçamento
              <WhatsAppIcon className="size-4" />
            </a>
          </div>

          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Pedir orçamento pelo WhatsApp"
            className="inline-flex size-9 items-center justify-center rounded-full bg-ink text-paper transition-colors hover:bg-signal hover:text-white lg:hidden"
          >
            <WhatsAppIcon className="size-4" />
          </a>
          <span className="lg:hidden">
            <ThemeToggle />
          </span>
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
