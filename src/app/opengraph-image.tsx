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
          justifyContent: "center",
          padding: "88px",
          background: "#f5efe4",
          color: "#1b2a4a",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 96, fontWeight: 700, lineHeight: 1 }}>{site.name}</div>
        <div style={{ marginTop: 28, fontSize: 32, color: "#3d4a66" }}>{site.titles.join(", ")}</div>
        <div style={{ marginTop: 56, fontSize: 30, color: "#8f5d00" }}>{site.brandLine}</div>
        <div style={{ marginTop: 16, fontSize: 26, color: "#56617a" }}>{site.location}</div>
      </div>
    ),
    size,
  );
}
