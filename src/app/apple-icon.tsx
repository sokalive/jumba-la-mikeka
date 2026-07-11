import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#07080c",
        }}
      >
        <div
          style={{
            width: 140,
            height: 140,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "#e11d2e",
            borderRadius: 32,
            color: "#fff",
            fontSize: 56,
            fontWeight: 700,
            fontFamily: "sans-serif",
            letterSpacing: "-0.04em",
          }}
        >
          JM
        </div>
      </div>
    ),
    size,
  );
}
