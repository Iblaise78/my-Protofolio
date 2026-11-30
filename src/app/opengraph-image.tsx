import { ImageResponse } from "next/og";
import { site } from "@/data/site";

export const alt = `${site.name}: ${site.brandLine}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          background: "#0a0c11",
          backgroundImage:
            "radial-gradient(circle at 15% 10%, rgba(143,140,255,0.28), transparent 45%), radial-gradient(circle at 90% 90%, rgba(69,211,223,0.2), transparent 45%)",
          color: "#eceef4",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 16,
              background: "linear-gradient(135deg,#8f8cff,#45d3df)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#0a0c11",
              fontSize: 28,
              fontWeight: 700,
            }}
          >
            BI
          </div>
          <div style={{ fontSize: 24, color: "#a1a8b8", letterSpacing: 4 }}>KIGALI, RWANDA</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 104, fontWeight: 800, letterSpacing: -4, lineHeight: 1 }}>BLAISE IMPOZE</div>
          <div style={{ marginTop: 24, fontSize: 26, color: "#a1a8b8", letterSpacing: 2 }}>
            SOFTWARE ENGINEER · FULL-STACK DEVELOPER · BDO · ICT PROFESSIONAL
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 30, gap: 14 }}>
          <span style={{ color: "#8f8cff" }}>Engineering Digital Solutions.</span>
          <span style={{ color: "#45d3df" }}>Supporting Business Growth.</span>
          <span>Driving Innovation.</span>
        </div>
      </div>
    ),
    size,
  );
}
