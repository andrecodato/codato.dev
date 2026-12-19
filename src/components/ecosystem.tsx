"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowUpRight } from "lucide-react";

type Kind = "core" | "hub" | "node";
type GNode = { id: string; label: string; kind: Kind; note: string; href?: string };

const NODES: GNode[] = [
  { id: "me", label: "André", kind: "core", note: "Dev, infraestrutura, software e educação.", href: "/sobre/" },
  { id: "lab", label: "InovaTECH", kind: "hub", note: "O laboratório de tecnologia da UNIPAR.", href: "/projetos/pve-inovatech/" },
  { id: "unipar", label: "UNIPAR", kind: "hub", note: "Graduação, extensão e o caminho para a docência.", href: "/ensino/" },
  { id: "casa", label: "Homelab", kind: "hub", note: "Ryzen + RX 6700 XT, PowerEdge T410, Raspberry Pi.", href: "/sobre/#fora-do-terminal" },
  { id: "tribo", label: "Comunidades", kind: "hub", note: "Umucraft, IdleCampinho e o grupo do Campinho.", href: "/sobre/#fora-do-terminal" },
  { id: "pve", label: "PVE-Inovatech", kind: "node", note: "Cluster Proxmox de quatro nós.", href: "/projetos/pve-inovatech/" },
  { id: "brain", label: "Inovabrain", kind: "node", note: "Portal do lab: projetos, Kanban e LXC sob demanda.", href: "/projetos/inovabrain/" },
  { id: "chrome", label: "ChromeCluster", kind: "node", note: "~100 Chromebooks num Docker Swarm.", href: "/projetos/chromecluster/" },
  { id: "site", label: "Site do lab", kind: "node", note: "inovatech.unipar.br, com intro em Three.js." },
  { id: "obs", label: "Grafana", kind: "node", note: "Observabilidade com login pela conta do Brain." },
  { id: "tunnel", label: "Túnel CF", kind: "node", note: "Um cloudflared para todos os *.codato.dev." },
  { id: "trofeu", label: "Troféu 3D", kind: "node", note: "OpenSCAD + Ender 3, PLA preto, branco e vermelho." },
  { id: "brand", label: "Brandbook", kind: "node", note: "Robô assimétrico nas cores da UNIPAR." },
  { id: "oficinas", label: "Oficinas", kind: "node", note: "Docker na Prática e Git & GitHub.", href: "/ensino/" },
  { id: "bolinha", label: "Bolinha Wars", kind: "node", note: "Multiplayer em Socket.io usado na oficina." },
  { id: "ads", label: "ADS", kind: "node", note: "Análise e Desenvolvimento de Sistemas, reta final." },
  { id: "pacex", label: "PACEX", kind: "node", note: "Extensão: segurança digital e lixo eletrônico." },
  { id: "risco", label: "Risco de IA", kind: "node", note: "Pesquisa a partir de Yampolskiy, rumo ao mestrado.", href: "/ensino/" },
  { id: "nota", label: "Nota100%", kind: "node", note: "Pipeline local de vídeos educativos.", href: "/projetos/nota100/" },
  { id: "gpu", label: "RX 6700 XT", kind: "node", note: "Modelos locais (ROCm) e render de vídeo." },
  { id: "tiri", label: "Tiriricatron", kind: "node", note: "Bot de IA desenhado contra prompt injection.", href: "/projetos/tiriricatron/" },
  { id: "umu", label: "Umucraft", kind: "node", note: "Rede Minecraft com ~80 jogadores.", href: "/projetos/umucraft/" },
  { id: "launcher", label: "Launcher", kind: "node", note: "Electron, mods sincronizados por manifest." },
  { id: "idle", label: "IdleCampinho", kind: "node", note: "Jogo autoral numa VPS própria." },
  { id: "porao", label: "O Porão", kind: "node", note: "Sócio da hamburgueria, 2022–2026.", href: "/sobre/#trajetoria" },
  { id: "rabisco", label: "RABISCO", kind: "node", note: "Grindcore experimental." },
];

const EDGES: [string, string][] = [
  ["me", "lab"], ["me", "unipar"], ["me", "casa"], ["me", "tribo"], ["me", "porao"], ["me", "rabisco"],
  ["lab", "pve"], ["lab", "brain"], ["lab", "chrome"], ["lab", "site"], ["lab", "trofeu"], ["lab", "brand"], ["lab", "oficinas"],
  ["pve", "brain"], ["pve", "site"], ["pve", "obs"], ["pve", "tunnel"], ["pve", "umu"], ["brain", "obs"],
  ["unipar", "lab"], ["unipar", "ads"], ["unipar", "pacex"], ["unipar", "risco"],
  ["oficinas", "bolinha"], ["oficinas", "nota"],
  ["casa", "gpu"], ["gpu", "nota"], ["casa", "tiri"],
  ["tribo", "umu"], ["tribo", "idle"], ["tribo", "tiri"], ["umu", "launcher"],
];

const W = 520;
const H = 470;

function mulberry32(a: number) {
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Layout de forças determinístico: roda no módulo, igual no servidor e no cliente. */
function computeLayout() {
  const rand = mulberry32(20261217);
  const idx = new Map(NODES.map((n, i) => [n.id, i]));
  const p = NODES.map((n, i) => {
    if (n.kind === "core") return { x: W / 2, y: H / 2, vx: 0, vy: 0 };
    const a = (i / NODES.length) * Math.PI * 2 + rand() * 0.6;
    const r = n.kind === "hub" ? 120 : 200 + rand() * 40;
    return { x: W / 2 + Math.cos(a) * r, y: H / 2 + Math.sin(a) * r * 0.8, vx: 0, vy: 0 };
  });
  const links = EDGES.map(([a, b]) => [idx.get(a)!, idx.get(b)!] as const);

  for (let it = 0; it < 700; it++) {
    const cool = 1 - it / 760;
    for (let i = 0; i < p.length; i++) {
      for (let j = i + 1; j < p.length; j++) {
        const dx = p[j].x - p[i].x;
        const dy = (p[j].y - p[i].y) * 1.25;
        const d2 = Math.max(dx * dx + dy * dy, 80);
        const f = 3400 / d2;
        const d = Math.sqrt(d2);
        p[i].vx -= (dx / d) * f; p[i].vy -= (dy / d) * f;
        p[j].vx += (dx / d) * f; p[j].vy += (dy / d) * f;
      }
    }
    for (const [a, b] of links) {
      const ka = NODES[a].kind, kb = NODES[b].kind;
      const L = ka === "core" || kb === "core" ? 118 : ka === "hub" || kb === "hub" ? 82 : 74;
      const dx = p[b].x - p[a].x, dy = p[b].y - p[a].y;
      const d = Math.max(Math.hypot(dx, dy), 1);
      const f = (d - L) * 0.045;
      p[a].vx += (dx / d) * f; p[a].vy += (dy / d) * f;
      p[b].vx -= (dx / d) * f; p[b].vy -= (dy / d) * f;
    }
    for (let i = 0; i < p.length; i++) {
      if (NODES[i].kind === "core") { p[i].x = W / 2; p[i].y = H / 2; p[i].vx = p[i].vy = 0; continue; }
      p[i].vx += (W / 2 - p[i].x) * 0.0025;
      p[i].vy += (H / 2 - p[i].y) * 0.004;
      p[i].vx *= 0.78; p[i].vy *= 0.78;
      p[i].x += p[i].vx * cool; p[i].y += p[i].vy * cool;
      p[i].x = Math.min(W - 56, Math.max(56, p[i].x));
      p[i].y = Math.min(H - 26, Math.max(26, p[i].y));
    }
  }
  // Normaliza para ocupar o quadro inteiro, com margem para os rótulos.
  const xs = p.map((q) => q.x), ys = p.map((q) => q.y);
  const [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
  const PX = 52, PT = 34, PB = 22;
  const fit = (v: number, a: number, b: number, lo: number, hi: number) => lo + ((v - a) / Math.max(b - a, 1)) * (hi - lo);
  return {
    pos: p.map(({ x, y }) => ({
      x: Math.round(fit(x, x0, x1, PX, W - PX) * 10) / 10,
      y: Math.round(fit(y, y0, y1, PT, H - PB) * 10) / 10,
    })),
    links,
  };
}

const LAYOUT = computeLayout();
const NEIGHBORS = (() => {
  const m = new Map<number, Set<number>>();
  NODES.forEach((_, i) => m.set(i, new Set([i])));
  for (const [a, b] of LAYOUT.links) { m.get(a)!.add(b); m.get(b)!.add(a); }
  return m;
})();

const R: Record<Kind, number> = { core: 8, hub: 5, node: 3.4 };

export function Ecosystem() {
  const router = useRouter();
  const svgRef = useRef<SVGSVGElement>(null);
  const nodeRefs = useRef<(SVGGElement | null)[]>([]);
  const edgeRefs = useRef<(SVGLineElement | null)[]>([]);
  const pointer = useRef<{ x: number; y: number } | null>(null);
  const [active, setActive] = useState<number | null>(null);

  const near = useMemo(() => (active == null ? null : NEIGHBORS.get(active)!), [active]);

  // Deriva suave + repulsão do cursor, direto no DOM (sem re-render por quadro).
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const svg = svgRef.current;
    if (!svg) return;
    const off = LAYOUT.pos.map(() => ({ x: 0, y: 0 }));
    const phase = LAYOUT.pos.map((_, i) => [i * 1.7, i * 2.3] as const);
    let raf = 0;
    let visible = true;
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !raf) raf = requestAnimationFrame(frame);
    });
    io.observe(svg);

    function frame(t: number) {
      raf = 0;
      if (!visible) return;
      const cur = LAYOUT.pos.map((p, i) => {
        if (NODES[i].kind === "core") return p;
        let tx = Math.sin(t * 0.00042 + phase[i][0]) * 4.5;
        let ty = Math.cos(t * 0.00037 + phase[i][1]) * 3.5;
        const ptr = pointer.current;
        if (ptr) {
          const dx = p.x - ptr.x, dy = p.y - ptr.y;
          const d = Math.hypot(dx, dy);
          if (d < 110 && d > 0.1) {
            const k = (1 - d / 110) ** 2 * 26;
            tx += (dx / d) * k; ty += (dy / d) * k;
          }
        }
        off[i].x += (tx - off[i].x) * 0.07;
        off[i].y += (ty - off[i].y) * 0.07;
        return { x: p.x + off[i].x, y: p.y + off[i].y };
      });
      cur.forEach((c, i) => nodeRefs.current[i]?.setAttribute("transform", `translate(${c.x.toFixed(2)} ${c.y.toFixed(2)})`));
      LAYOUT.links.forEach(([a, b], k) => {
        const el = edgeRefs.current[k];
        if (!el) return;
        el.setAttribute("x1", cur[a].x.toFixed(2)); el.setAttribute("y1", cur[a].y.toFixed(2));
        el.setAttribute("x2", cur[b].x.toFixed(2)); el.setAttribute("y2", cur[b].y.toFixed(2));
      });
      raf = requestAnimationFrame(frame);
    }
    raf = requestAnimationFrame(frame);
    return () => { cancelAnimationFrame(raf); io.disconnect(); };
  }, []);

  const toSvg = (e: React.PointerEvent) => {
    const svg = svgRef.current;
    const m = svg?.getScreenCTM();
    if (!svg || !m) return null;
    const pt = new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse());
    return { x: pt.x, y: pt.y };
  };

  const activate = (i: number) => {
    const n = NODES[i];
    if (n.href && active === i) router.push(n.href);
    else setActive(i);
  };

  const info = active != null ? NODES[active] : null;

  return (
    <figure className="relative">
      <svg
        ref={svgRef}
        viewBox={`0 0 ${W} ${H}`}
        className="h-auto w-full touch-pan-y select-none"
        role="group"
        aria-label="Mapa do ecossistema: projetos, lugares e comunidades ligados entre si"
        onPointerMove={(e) => { if (e.pointerType === "mouse") pointer.current = toSvg(e); }}
        onPointerLeave={() => { pointer.current = null; setActive(null); }}
      >
        <g>
          {LAYOUT.links.map(([a, b], k) => {
            const lit = near && near.has(a) && near.has(b) && (a === active || b === active);
            return (
              <line
                key={k}
                ref={(el) => { edgeRefs.current[k] = el; }}
                x1={LAYOUT.pos[a].x} y1={LAYOUT.pos[a].y} x2={LAYOUT.pos[b].x} y2={LAYOUT.pos[b].y}
                stroke={lit ? "var(--signal)" : "var(--ink)"}
                strokeOpacity={lit ? 0.9 : near ? 0.06 : 0.16}
                strokeWidth={lit ? 1.4 : 1}
                style={{ transition: "stroke-opacity .25s, stroke .25s" }}
              />
            );
          })}
        </g>
        {NODES.map((n, i) => {
          const p = LAYOUT.pos[i];
          const on = near?.has(i);
          const dim = near && !on;
          const isActive = active === i;
          const r = R[n.kind];
          const labelBelow = p.y < 48;
          // Perto das bordas, o rótulo alinha para dentro do quadro.
          const anchor = p.x < W * 0.2 ? "start" : p.x > W * 0.8 ? "end" : "middle";
          const lx = anchor === "start" ? -r - 2 : anchor === "end" ? r + 2 : 0;
          return (
            <g
              key={n.id}
              ref={(el) => { nodeRefs.current[i] = el; }}
              transform={`translate(${p.x} ${p.y})`}
              onPointerEnter={(e) => { if (e.pointerType === "mouse") setActive(i); }}
              onClick={() => activate(i)}
              onFocus={() => setActive(i)}
              onKeyDown={(e) => { if (e.key === "Enter" && n.href) router.push(n.href); }}
              tabIndex={n.href ? 0 : -1}
              role={n.href ? "link" : undefined}
              aria-label={n.href ? `${n.label}: ${n.note}` : undefined}
              className="cursor-pointer outline-none"
              style={{ opacity: dim ? 0.28 : 1, transition: "opacity .25s" }}
            >
              <circle r={18} fill="transparent" />
              {n.kind === "core" && (
                <circle r={17} fill="none" stroke="var(--signal)" strokeOpacity={0.35} className="origin-center" />
              )}
              <circle
                r={isActive ? r + 1.5 : r}
                fill={n.kind === "core" || isActive ? "var(--signal)" : n.kind === "hub" ? "var(--ink)" : "var(--paper-2)"}
                stroke={isActive ? "var(--signal)" : "var(--ink)"}
                strokeWidth={n.kind === "node" ? 1.3 : 0}
                style={{ transition: "r .2s, fill .2s" }}
              />
              <text
                x={lx}
                y={labelBelow ? r + 14 : -(r + 7)}
                textAnchor={anchor}
                className={`eco-label eco-${n.kind} ${n.kind === "node" ? "font-mono" : "font-sans"} ${n.kind === "node" && !n.href && !isActive ? "eco-minor" : ""}`}
                fontSize={n.kind === "core" ? 15 : n.kind === "hub" ? 12.5 : 10.5}
                fontWeight={n.kind === "node" ? 400 : 600}
                letterSpacing={n.kind === "node" ? "0" : "-0.01em"}
                fill={isActive ? "var(--signal)" : n.kind === "node" ? "var(--ink-2)" : "var(--ink)"}
                stroke="var(--paper-2)"
                strokeWidth={4}
                strokeLinejoin="round"
                paintOrder="stroke"
              >
                {n.label}
              </text>
            </g>
          );
        })}
      </svg>

      <figcaption className="flex min-h-16 items-start justify-between gap-4 border-t border-line px-5 py-4" aria-live="polite">
        {info ? (
          <>
            <div className="min-w-0">
              <p className="text-sm font-medium text-ink">{info.label}</p>
              <p className="truncate font-serif text-[15px] italic text-ink-2">{info.note}</p>
            </div>
            {info.href && (
              <button
                type="button"
                onClick={() => router.push(info.href!)}
                className="label inline-flex shrink-0 items-center gap-1 text-ink transition-colors hover:text-signal"
              >
                abrir <ArrowUpRight className="size-3.5" />
              </button>
            )}
          </>
        ) : (
          <>
            <p className="text-sm text-ink-2">
              <span className="label mr-2 text-ink">Fig. 1</span>O ecossistema. Passe o mouse ou toque num nó.
            </p>
            <p className="label hidden shrink-0 sm:block">{NODES.length} nós · {EDGES.length} ligações</p>
          </>
        )}
      </figcaption>
    </figure>
  );
}
