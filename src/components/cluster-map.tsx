import { cluster, roleLabel, storage, type GuestRole } from "@/content/lab";

const dot: Record<GuestRole, string> = {
  lab: "bg-signal",
  infra: "bg-ink",
  games: "bg-ok",
  sandbox: "bg-idle",
};

const kindLabel = { vm: "VM", ct: "CT", template: "TPL" } as const;

export function ClusterMap() {
  const total = cluster.reduce((n, node) => n + node.guests.length, 0);
  const max = Math.max(...cluster.map((n) => n.guests.length));

  return (
    <div className="rounded-2xl border border-line bg-paper-2">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-5 py-4">
        <p className="label text-ink">
          <span className="text-signal">●</span> PVE-Inovatech · cluster
        </p>
        <p className="label">{cluster.length} nós · {total} guests</p>
      </div>

      <div className="grid gap-px bg-line md:grid-cols-3">
        {cluster.map((node) => (
          <div key={node.name} className="bg-paper-2 p-5">
            <div className="flex items-baseline justify-between">
              <p className="font-mono text-2xl font-medium tracking-tight">{node.name}</p>
              <p className="label">{node.guests.length} {node.guests.length === 1 ? "guest" : "guests"}</p>
            </div>
            <p className="mt-1 font-serif text-[15px] italic text-ink-2">{node.note}</p>

            {/* Barra de ocupação relativa ao nó mais cheio, um segmento por guest. */}
            <div className="mt-4 flex h-2 gap-0.5" aria-hidden="true">
              {Array.from({ length: max }).map((_, i) => {
                const g = node.guests[i];
                return <span key={i} className={`flex-1 rounded-[1px] ${g ? dot[g.role] : "bg-line-soft"}`} />;
              })}
            </div>

            <ul className="mt-5 space-y-1.5">
              {node.guests.map((g) => (
                <li key={g.id} className="flex items-center gap-3 font-mono text-[12.5px]">
                  <span className="w-8 text-mute tabular-nums">{g.id}</span>
                  <span className={`size-1.5 shrink-0 rounded-full ${dot[g.role]}`} />
                  <span className="truncate text-ink">{g.name}</span>
                  <span className="ml-auto rounded border border-line px-1 text-[10px] text-mute">{kindLabel[g.kind]}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="flex flex-col gap-4 border-t border-line px-5 py-4 md:flex-row md:items-center md:justify-between">
        <ul className="flex flex-wrap gap-x-5 gap-y-2">
          {(Object.keys(roleLabel) as GuestRole[]).map((r) => (
            <li key={r} className="flex items-center gap-2 text-xs text-ink-2">
              <span className={`size-2 rounded-full ${dot[r]}`} />
              {roleLabel[r]}
            </li>
          ))}
        </ul>
        <p className="font-mono text-[11px] text-mute">storage: {storage.join(" · ")}</p>
      </div>
    </div>
  );
}
