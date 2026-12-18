"use client";

import { useEffect, useState } from "react";
import { site } from "@/content/site";

const fmt = new Intl.DateTimeFormat("pt-BR", {
  timeZone: site.timezone,
  hour: "2-digit",
  minute: "2-digit",
});

/** Hora local de Umuarama. No HTML estático sai "--:--" e o cliente preenche. */
export function LiveClock({ className = "" }: { className?: string }) {
  const [now, setNow] = useState<string | null>(null);

  useEffect(() => {
    const tick = () => setNow(fmt.format(new Date()));
    tick();
    const id = window.setInterval(tick, 15_000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <span className={`tabular-nums ${className}`} suppressHydrationWarning>
      {now ?? "--:--"} <span className="text-mute">BRT</span>
    </span>
  );
}
