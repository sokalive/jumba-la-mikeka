import { ImageResponse } from "next/og";

export const alt = "JUMBA LA MIKEKA — WhatsApp Channel";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background:
            "radial-gradient(ellipse at top, rgba(225,29,46,0.35), transparent 55%), linear-gradient(160deg, #111318 0%, #07080c 100%)",
          color: "#f4f4f5",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 28,
            letterSpacing: "0.28em",
            textTransform: "uppercase",
            color: "#a1a1aa",
            marginBottom: 28,
          }}
        >
          WhatsApp Channel
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 84,
            fontWeight: 700,
            letterSpacing: "-0.04em",
            textAlign: "center",
          }}
        >
          JUMBA LA MIKEKA
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 28,
            maxWidth: 780,
            fontSize: 32,
            lineHeight: 1.4,
            color: "#a1a1aa",
            textAlign: "center",
          }}
        >
          Jiunge na WhatsApp Channel yetu kupata mikeka ya uhakika kila siku.
        </div>
      </div>
    ),
    size,
  );
}
