import Link from "next/link";
import { site, whatsappHref } from "@/content/site";
import { Mark } from "./icons";
import { LiveClock } from "./live-clock";

export function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <div className="container-x grid gap-10 py-12 md:grid-cols-12">
        <div className="md:col-span-5">
          <div className="flex items-center gap-2.5">
            <Mark className="size-7" />
            <span className="font-mono text-[13px]">
              codato<span className="text-signal">.</span>dev
            </span>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink-2">
            Infraestrutura que funciona. Software que resolve. Feito em Umuarama com Next.js 16, React 19 e Tailwind 4
            — estático, sem rastreador e sem cookie.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-8 text-sm md:col-span-7 md:grid-cols-3">
          <div>
            <p className="label mb-3">Site</p>
            <ul className="space-y-2">
              <li><Link className="link-u" href="/#servicos">Serviços</Link></li>
              <li><Link className="link-u" href="/#cases">Cases</Link></li>
              <li><Link className="link-u" href="/sobre/">Sobre</Link></li>
              <li><Link className="link-u" href="/ensino/">Ensino &amp; pesquisa</Link></li>
              <li><Link className="link-u" href="/projetos/">Índice de projetos</Link></li>
              <li><Link className="link-u" href="/notas/">Notas</Link></li>
              <li><Link className="link-u" href="/notas/colofao/">Colofão</Link></li>
            </ul>
          </div>
          <div>
            <p className="label mb-3">Contato</p>
            <ul className="space-y-2">
              <li>
                <a className="link-u" href={whatsappHref} target="_blank" rel="noopener noreferrer">
                  WhatsApp
                </a>
              </li>
              <li><a className="link-u" href={site.links.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
              <li><a className="link-u" href={site.links.github} target="_blank" rel="noopener noreferrer">GitHub</a></li>
              <li><a className="link-u" href="/notas/feed.xml">RSS das notas</a></li>
            </ul>
          </div>
          <div>
            <p className="label mb-3">Agora em Umuarama</p>
            <p className="font-mono text-sm"><LiveClock /></p>
            <p className="mt-2 text-xs text-mute">{site.coords}</p>
          </div>
        </div>
      </div>
      <div className="container-x flex flex-wrap items-center justify-between gap-3 border-t border-line-soft py-5">
        <p className="label normal-case tracking-normal">© 2026 {site.fullName}</p>
        <p className="label normal-case tracking-normal">Atualizado em {site.updated}</p>
      </div>
    </footer>
  );
}
