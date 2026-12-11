import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "SeeZenji - Find your place in Zanzibar";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "linear-gradient(135deg, #163f2d 0%, #1f6a4a 45%, #d8c7a0 100%)",
          color: "#faf7f2",
          padding: "64px",
          fontFamily: "Georgia, serif",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -120,
            right: -80,
            width: 420,
            height: 420,
            borderRadius: 999,
            background: "rgba(250,247,242,0.08)",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: -100,
            left: 120,
            width: 320,
            height: 320,
            borderRadius: 999,
            background: "rgba(250,247,242,0.06)",
          }}
        />
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 18,
              height: 18,
              borderRadius: 999,
              background: "#f2c98a",
            }}
          />
          <div style={{ fontSize: 30, letterSpacing: 2, fontWeight: 700 }}>
            SEEZENJI
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18, maxWidth: 860 }}>
          <div
            style={{
              fontSize: 78,
              lineHeight: 1.02,
              fontWeight: 700,
              letterSpacing: -2,
            }}
          >
            Find your place in Zanzibar.
          </div>
          <div
            style={{
              fontSize: 30,
              lineHeight: 1.4,
              color: "rgba(250,247,242,0.88)",
              fontFamily: "Arial, sans-serif",
              maxWidth: 760,
            }}
          >
            Beautiful apartments and stays — from Stone Town to the beach.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 24,
            color: "rgba(250,247,242,0.86)",
            fontFamily: "Arial, sans-serif",
          }}
        >
          <span>seezenji.com</span>
          <span>Stay • Apply • Belong</span>
        </div>
      </div>
    ),
    size
  );
}
