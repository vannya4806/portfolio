import { ImageResponse } from "next/og";
import { getProfile } from "@/lib/content";

export const alt = "Portfolio preview";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OgImage() {
  const profile = await getProfile();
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
          background: "#fafaf9",
          color: "#18181b",
          fontFamily: "monospace",
        }}
      >
        <div style={{ display: "flex", fontSize: 30 }}>
          {profile.logo || profile.name}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          {profile.status ? (
            <div style={{ display: "flex", fontSize: 26, color: "#15803d" }}>{profile.status}</div>
          ) : null}
          <div
            style={{
              display: "flex",
              fontSize: 68,
              fontWeight: 700,
              lineHeight: 1.1,
              fontFamily: "sans-serif",
              letterSpacing: "-0.03em",
            }}
          >
            {profile.headline}
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 26, color: "#52525b" }}>{profile.name}</div>
      </div>
    ),
    size
  );
}
