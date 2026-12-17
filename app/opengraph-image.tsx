import { ImageResponse } from "next/og";

export const alt = "Kafka Studio — We turn ideas into software";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#0A0A0A", color: "#FAFAF7", padding: 72, position: "relative" }}>
        <svg viewBox="0 0 100 100" width={620} height={620} style={{ position: "absolute", right: -60, bottom: -90 }}>
          <path d="M50 4 L94 96 L76 96 L66.4 76 L33.6 76 L24 96 L6 96 Z M50 41.6 L59.7 62 L40.3 62 Z" fill="#FF2E88" fillRule="evenodd" />
        </svg>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", height: "100%" }}>
          <div style={{ fontSize: 40, fontWeight: 800, letterSpacing: -2 }}>kafka studio</div>
          <div style={{ display: "flex", flexDirection: "column", fontSize: 108, fontWeight: 800, letterSpacing: -5, lineHeight: 0.95 }}>
            <span>We turn ideas</span>
            <span>into software.</span>
          </div>
        </div>
      </div>
    ),
    size,
  );
}
