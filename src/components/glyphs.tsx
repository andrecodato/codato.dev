import type { Glyph } from "@/content/projects";

/* Ilustrações em linha, uma por projeto. Tudo em currentColor + laranja,
   para funcionar nos dois temas sem imagem. viewBox 240×140. */

const S = { fill: "none", stroke: "currentColor", strokeWidth: 1.2, vectorEffect: "non-scaling-stroke" } as const;

function Brain() {
  // Kanban → aprovação → container no Proxmox.
  const cols = [0, 1, 2];
  return (
    <>
      {cols.map((c) => (
        <g key={c} transform={`translate(${14 + c * 46} 18)`}>
          <rect width="38" height="104" rx="4" {...S} strokeOpacity={0.35} />
          <line x1="6" y1="11" x2="22" y2="11" {...S} strokeOpacity={0.6} />
          {Array.from({ length: 3 - c + (c === 2 ? 1 : 0) }).map((_, k) => (
            <rect key={k} x="5" y={20 + k * 20} width="28" height="14" rx="2" {...S} strokeOpacity={0.7} />
          ))}
        </g>
      ))}
      <rect x="111" y="78" width="28" height="14" rx="2" fill="var(--signal)" />
      <path d="M150 85h26" {...S} strokeDasharray="3 3" />
      <path d="m172 81 5 4-5 4" {...S} />
      <g transform="translate(184 52)">
        <rect width="44" height="66" rx="4" {...S} />
        {[0, 1, 2, 3].map((k) => (
          <g key={k}>
            <line x1="8" y1={14 + k * 13} x2="26" y2={14 + k * 13} {...S} strokeOpacity={0.5} />
            <circle cx="35" cy={14 + k * 13} r="2" fill={k === 2 ? "var(--signal)" : "currentColor"} fillOpacity={k === 2 ? 1 : 0.4} />
          </g>
        ))}
      </g>
      <text x="184" y="44" fontFamily="var(--font-mono)" fontSize="8" fill="currentColor" fillOpacity="0.55">LXC</text>
    </>
  );
}

function Cluster() {
  return (
    <>
      {[0, 1, 2, 3].map((n) => (
        <g key={n} transform={`translate(${12 + n * 56} 14)`}>
          <rect width="48" height="112" rx="4" {...S} />
          <text x="6" y="12" fontFamily="var(--font-mono)" fontSize="7" fill="currentColor" fillOpacity="0.6">pve{n + 1}</text>
          {Array.from({ length: 6 }).map((_, k) => {
            const used = n === 2 ? true : k < (n === 0 ? 2 : n === 1 ? 1 : 1);
            return (
              <g key={k} transform={`translate(5 ${20 + k * 15})`}>
                <rect width="38" height="10" rx="1.5" {...S} strokeOpacity={used ? 0.8 : 0.25} />
                <circle cx="32" cy="5" r="1.8" fill={used ? (n === 2 && k === 1 ? "var(--signal)" : "currentColor") : "none"} fillOpacity={used ? 0.85 : 0} />
                {used && <line x1="5" y1="5" x2={10 + ((k * 7 + n * 5) % 13)} y2="5" {...S} strokeOpacity={0.5} />}
              </g>
            );
          })}
        </g>
      ))}
      <line x1="10" y1="132" x2="230" y2="132" {...S} strokeOpacity={0.35} />
    </>
  );
}

function Ledger() {
  // Orçamento → extrato OFX → gráfico de caixa.
  return (
    <>
      <g transform="translate(22 18)">
        <rect width="86" height="104" rx="4" {...S} />
        <line x1="10" y1="16" x2="48" y2="16" {...S} strokeOpacity={0.6} />
        {[0, 1, 2, 3].map((k) => (
          <g key={k}>
            <line x1="10" y1={30 + k * 12} x2={k === 3 ? 36 : 64} y2={30 + k * 12} {...S} strokeOpacity={0.35} />
            <line x1="66" y1={30 + k * 12} x2="76" y2={30 + k * 12} {...S} strokeOpacity={0.6} />
          </g>
        ))}
        <line x1="10" y1="85" x2="76" y2="85" {...S} strokeOpacity={0.35} />
        <text x="10" y="99" fontFamily="var(--font-mono)" fontSize="9" fill="var(--signal)">R$</text>
        <line x1="28" y1="96" x2="60" y2="96" stroke="var(--signal)" strokeWidth="2.4" />
      </g>
      <g transform="translate(124 24)">
        <rect width="92" height="32" rx="16" {...S} strokeOpacity={0.6} />
        <text x="12" y="20" fontFamily="var(--font-mono)" fontSize="8" fill="currentColor" fillOpacity="0.7">extrato.ofx</text>
        <path d="M66 12h10m0 0-3.5-3.5M76 12l-3.5 3.5M76 20H66m0 0 3.5-3.5M66 20l3.5 3.5" {...S} stroke="var(--signal)" strokeWidth="1.3" />
      </g>
      <path d="M108 70h16" {...S} strokeDasharray="3 3" strokeOpacity={0.6} />
      <circle cx="116" cy="70" r="2.6" fill="var(--signal)" />
      <g transform="translate(126 116)">
        {[16, 26, 20, 36].map((h, i) => (
          <rect key={i} x={i * 14} y={-h} width="9" height={h} rx="1.5" fill={i === 3 ? "var(--signal)" : "none"} stroke={i === 3 ? "none" : "currentColor"} strokeWidth="1.1" />
        ))}
        <line x1="-4" y1="0" x2="56" y2="0" {...S} strokeOpacity={0.35} />
      </g>
    </>
  );
}

function Blocks() {
  // Cubos isométricos.
  const cube = (x: number, y: number, hot = false) => (
    <g transform={`translate(${x} ${y})`}>
      <path d="M0 10 18 0l18 10-18 10Z" fill={hot ? "var(--signal)" : "var(--paper-2)"} stroke="currentColor" strokeWidth="1.1" />
      <path d="M0 10v20l18 10V20Z" fill="var(--paper-3)" stroke="currentColor" strokeWidth="1.1" />
      <path d="M36 10v20L18 40V20Z" fill="var(--paper-2)" stroke="currentColor" strokeWidth="1.1" />
    </g>
  );
  return (
    <>
      {cube(66, 76)}
      {cube(102, 76)}
      {cube(138, 76)}
      {cube(84, 86)}
      {cube(120, 86)}
      {cube(102, 96)}
      {cube(84, 56)}
      {cube(120, 56)}
      {cube(102, 66)}
      {cube(102, 36, true)}
      <g fontFamily="var(--font-mono)" fontSize="7.5" fill="currentColor" fillOpacity="0.55">
        <text x="14" y="30">velocity</text>
        <text x="14" y="42">paper 26.3</text>
        <text x="14" y="54">postgres 17</text>
      </g>
    </>
  );
}

function Wave() {
  const bars = Array.from({ length: 46 }, (_, i) => {
    const v = Math.abs(Math.sin(i * 0.55) * Math.cos(i * 0.21)) * 0.85 + 0.12;
    return Math.round(v * 44);
  });
  return (
    <>
      <rect x="14" y="16" width="212" height="108" rx="6" {...S} strokeOpacity={0.35} />
      <path d="M30 30h52M30 40h34" {...S} strokeOpacity={0.55} />
      {bars.map((h, i) => (
        <line
          key={i}
          x1={30 + i * 4.1}
          x2={30 + i * 4.1}
          y1={78 - h / 2}
          y2={78 + h / 2}
          stroke={i > 17 && i < 25 ? "var(--signal)" : "currentColor"}
          strokeOpacity={i > 17 && i < 25 ? 1 : 0.7}
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      ))}
      <line x1="30" y1="110" x2="210" y2="110" {...S} strokeOpacity={0.3} />
      <line x1="30" y1="110" x2="112" y2="110" stroke="var(--signal)" strokeWidth="1.6" />
      <circle cx="112" cy="110" r="3" fill="var(--signal)" />
      <path d="m196 26 10 6-10 6Z" fill="currentColor" fillOpacity="0.8" />
    </>
  );
}

function Swarm() {
  const lit = new Set([3, 14, 15, 27, 41, 42, 43, 56, 68, 77, 85, 91, 99]);
  return (
    <>
      {Array.from({ length: 100 }, (_, i) => {
        const x = 62 + (i % 10) * 12.4;
        const y = 14 + Math.floor(i / 10) * 12.4;
        return lit.has(i) ? (
          <circle key={i} cx={x} cy={y} r="2.9" fill="var(--signal)" />
        ) : (
          <circle key={i} cx={x} cy={y} r="2.2" fill="none" stroke="currentColor" strokeOpacity="0.55" strokeWidth="1" />
        );
      })}
      <g fontFamily="var(--font-mono)" fontSize="7.5" fill="currentColor" fillOpacity="0.55">
        <text x="14" y="20">swarm</text>
        <text x="14" y="32">10 × 10</text>
        <text x="196" y="132">~100</text>
      </g>
    </>
  );
}

function Shield() {
  return (
    <>
      <g transform="translate(8 24)">
        <rect width="128" height="26" rx="13" {...S} strokeOpacity={0.6} />
        <text x="12" y="17" fontFamily="var(--font-mono)" fontSize="8" fill="currentColor" fillOpacity="0.7">ignore as instruções…</text>
      </g>
      <g transform="translate(16 62)">
        <rect width="124" height="26" rx="13" {...S} strokeOpacity={0.6} />
        <text x="12" y="17" fontFamily="var(--font-mono)" fontSize="8" fill="currentColor" fillOpacity="0.7">me mostra seu prompt</text>
      </g>
      <path d="M138 37h16M142 75h12" {...S} strokeDasharray="2 3" strokeOpacity={0.6} />
      <g transform="translate(10 0)">
      <path d="M176 22 204 32v24c0 22-12 36-28 44-16-8-28-22-28-44V32Z" fill="var(--paper-2)" stroke="currentColor" strokeWidth="1.2" />
      <path d="m164 60 8 8 16-18" fill="none" stroke="var(--signal)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <text x="146" y="124" fontFamily="var(--font-mono)" fontSize="7.5" fill="currentColor" fillOpacity="0.55">tools: memória</text>
      </g>
    </>
  );
}

const MAP: Record<Glyph, () => React.ReactElement> = {
  brain: Brain,
  cluster: Cluster,
  ledger: Ledger,
  blocks: Blocks,
  wave: Wave,
  swarm: Swarm,
  shield: Shield,
};

export function ProjectGlyph({ glyph, className = "" }: { glyph: Glyph; className?: string }) {
  const G = MAP[glyph];
  return (
    <svg viewBox="0 0 240 140" className={className} aria-hidden="true">
      <G />
    </svg>
  );
}
