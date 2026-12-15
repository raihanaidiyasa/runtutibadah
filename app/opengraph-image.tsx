import { ImageResponse } from "next/og";
import { SITE } from "@/lib/site";

export const alt = SITE.name;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 80,
          background: "#14532d",
          color: "#faf6ec",
        }}
      >
        <div style={{ fontSize: 96, fontWeight: 700 }}>{SITE.name}</div>
        <div style={{ fontSize: 40, marginTop: 24, color: "#e0b862" }}>{SITE.tagline}</div>
      </div>
    ),
    size,
  );
}
