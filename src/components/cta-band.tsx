import { whatsappHref } from "@/content/site";
import { WhatsAppIcon } from "./icons";

export function CtaBand({
  label = "Próximo passo",
  title = "Tem algo para tirar do papel?",
  text = "Me chama no WhatsApp com duas linhas sobre o que você precisa. Eu digo se consigo ajudar e como seria.",
}: {
  label?: string;
  title?: string;
  text?: string;
} = {}) {
  return (
    <section className="container-x pb-20 pt-8 md:pb-28">
      <div className="reveal flex flex-col gap-8 rounded-3xl bg-ink p-8 text-paper md:flex-row md:items-end md:justify-between md:p-12">
        <div className="max-w-2xl">
          <p className="label text-paper/60">{label}</p>
          <p className="mt-4 text-[clamp(2rem,4.5vw,3.75rem)] font-semibold leading-[0.95] tracking-[-0.045em]">{title}</p>
          <p className="mt-4 text-[15px] leading-relaxed text-paper/70">{text}</p>
        </div>
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-12 w-fit shrink-0 items-center gap-2 rounded-full bg-paper pl-6 pr-5 text-[15px] font-medium text-ink transition-colors hover:bg-signal hover:text-white"
        >
          Pedir orçamento
          <WhatsAppIcon className="size-[17px]" />
        </a>
      </div>
    </section>
  );
}
