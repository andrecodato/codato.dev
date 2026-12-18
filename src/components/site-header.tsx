import Link from "next/link";
import { nav } from "@/content/site";
import { Mark } from "./icons";
import { CommandButton } from "./command-menu";
import { ThemeToggle } from "./theme-toggle";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/80 backdrop-blur-md supports-[backdrop-filter]:bg-paper/70">
      <div className="container-x flex h-16 items-center justify-between gap-6">
        <Link href="/" className="group flex items-center gap-2.5" aria-label="codato.dev, página inicial">
          <Mark className="size-7 transition-transform duration-500 group-hover:rotate-[-8deg]" />
          <span className="font-mono text-[13px] tracking-tight">
            codato<span className="text-signal">.</span>dev
          </span>
        </Link>

        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex items-center gap-7">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="group flex items-baseline gap-1.5 text-sm text-ink-2 transition-colors hover:text-ink">
                  <span className="font-mono text-[10px] text-mute transition-colors group-hover:text-signal">{item.n}</span>
                  <span className="link-u">{item.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <CommandButton />
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
