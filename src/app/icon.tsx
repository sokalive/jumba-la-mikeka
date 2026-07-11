import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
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
          borderRadius: 8,
        }}
      >
        <div
          style={{
            width: 24,
            height: 24,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "#e11d2e",
            borderRadius: 6,
            color: "#fff",
            fontSize: 11,
            fontWeight: 700,
            fontFamily: "sans-serif",
          }}
        >
          JM
        </div>
      </div>
    ),
    size,
  );
}
