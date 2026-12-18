import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="container-x flex min-h-[70vh] flex-col justify-center py-24">
      <p className="label text-signal">Erro 404</p>
      <h1 className="display mt-6 text-[clamp(4rem,16vw,13rem)]">
        Sem<span className="font-serif font-normal italic tracking-[-0.03em] text-ink-2"> rota.</span>
      </h1>
      <p className="mt-6 max-w-lg text-[17px] leading-relaxed text-ink-2">
        Esse endereço não existe por aqui. Pode ter mudado de lugar, ou nunca ter saído do papel.
        Aperte <kbd className="rounded border border-line px-1.5 font-mono text-sm">/</kbd> para buscar.
      </p>
      <Link
        href="/"
        className="mt-10 inline-flex h-12 w-fit items-center gap-2 rounded-full bg-ink px-6 text-[15px] font-medium text-paper transition-colors hover:bg-signal hover:text-white"
      >
        <ArrowLeft className="size-4" /> Voltar ao início
      </Link>
    </div>
  );
}
