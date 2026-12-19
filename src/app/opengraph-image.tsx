import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const alt = "André Codato: infraestrutura, DevOps e sistemas sob medida.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  const ink = "#0f0f0d";
  const paper = "#f2f0ea";
  const signal = "#ff4a12";
  const mute = "#75726a";
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: paper,
          color: ink,
          padding: "64px 72px",
          backgroundImage: `linear-gradient(rgba(15,15,13,.06) 1px, transparent 1px), linear-gradient(90deg, rgba(15,15,13,.06) 1px, transparent 1px)`,
          backgroundSize: "40px 40px",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 22, color: mute, letterSpacing: 2 }}>
          <span>CODATO.DEV</span>
          <span>UMUARAMA · PR</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 168, fontWeight: 700, letterSpacing: -9, lineHeight: 0.9 }}>André</div>
          <div style={{ display: "flex", alignItems: "flex-end", fontSize: 168, fontWeight: 700, letterSpacing: -9, lineHeight: 0.9 }}>
            Codato
            <div style={{ width: 26, height: 26, background: signal, marginLeft: 10, marginBottom: 22 }} />
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
          <div style={{ display: "flex", fontSize: 38, letterSpacing: -1 }}>
            Infraestrutura e sistemas <span style={{ color: signal }}>sob medida</span>.
          </div>
          <div style={{ display: "flex", fontSize: 22, color: mute }}>INFRA · DEVOPS · SOFTWARE</div>
        </div>
      </div>
    ),
    { ...size },
  );
}
