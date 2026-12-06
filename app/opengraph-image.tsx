import { ImageResponse } from "next/og";

/* Branded social-share image, generated at build time (no external assets). */
export const alt = "Zephra AI — AI performance marketing platform connecting campaigns to lead quality and sales outcomes";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  const chip = (label: string) => (
    <div style={{ display: "flex", padding: "10px 20px", borderRadius: 999, border: "1px solid rgba(255,255,255,.16)", color: "#dbe6ea", fontSize: 24 }}>{label}</div>
  );
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72,
          background: "radial-gradient(70% 90% at 85% 0%, rgba(0,196,161,.32), transparent 60%), #060b10", color: "#eef4f6",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div style={{ display: "flex", width: 64, height: 64, borderRadius: 18, alignItems: "center", justifyContent: "center", background: "linear-gradient(135deg,#2ee0c0,#007c69)", color: "#04231d", fontSize: 40, fontWeight: 800 }}>Z</div>
          <div style={{ display: "flex", fontSize: 44, fontWeight: 700, letterSpacing: -2 }}>zephra<span style={{ color: "#3ce0bf", fontSize: 28, marginLeft: 4 }}>AI</span></div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div style={{ display: "flex", fontSize: 26, color: "#3ce0bf", letterSpacing: 4, textTransform: "uppercase" }}>AI performance marketing platform</div>
          <div style={{ display: "flex", fontSize: 74, fontWeight: 700, lineHeight: 1.05, letterSpacing: -3, maxWidth: 980 }}>
            Marketing that connects every click to business growth.
          </div>
        </div>
        <div style={{ display: "flex", gap: 14 }}>{chip("Google Ads")}{chip("Meta Ads")}{chip("LinkedIn Ads")}{chip("Lead quality · Sales outcomes")}</div>
      </div>
    ),
    size,
  );
}
