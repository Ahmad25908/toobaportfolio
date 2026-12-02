import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

export const alt = `${profile.name} | Computer Science Student`;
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
          background: "linear-gradient(135deg, #0a0e1f 0%, #1a1f4a 100%)",
          color: "#eef0fb",
        }}
      >
        <div style={{ fontSize: 96, fontWeight: 700 }}>{`${profile.name}.dev`}</div>
        <div style={{ fontSize: 36, marginTop: 24, color: "#a595ff" }}>
          {profile.headline}
        </div>
      </div>
    ),
    size,
  );
}
