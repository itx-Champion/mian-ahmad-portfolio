import { ImageResponse } from "next/og";

export const alt = "Muhammad Ahmad, AI Engineer & Full-Stack Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "radial-gradient(ellipse at 70% 20%, #16224a 0%, #070910 55%, #05060a 100%)",
          color: "white",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", fontSize: 34, fontWeight: 700, fontFamily: "monospace" }}>
          mian<span style={{ color: "#22d3ee" }}>.</span>ai
          <span style={{ width: 16, height: 34, background: "#22d3ee", marginLeft: 8 }} />
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 84, fontWeight: 700, letterSpacing: -3, lineHeight: 1 }}>AI agents & SaaS products</div>
          <div style={{ fontSize: 84, fontWeight: 700, letterSpacing: -3, lineHeight: 1.05, color: "#a5b4fc" }}>that run your business.</div>
          <div style={{ marginTop: 28, fontSize: 30, color: "rgba(255,255,255,0.7)" }}>
            Muhammad Ahmad · AI Engineer & Full-Stack Developer
          </div>
        </div>
        <div style={{ display: "flex", gap: 14, fontSize: 22, color: "rgba(255,255,255,0.6)" }}>
          {["AI agents", "RAG", "MCP", "Voice AI", "Next.js · MERN"].map((t) => (
            <span key={t} style={{ border: "1px solid rgba(255,255,255,0.18)", borderRadius: 999, padding: "8px 18px" }}>
              {t}
            </span>
          ))}
        </div>
      </div>
    ),
    { ...size },
  );
}
