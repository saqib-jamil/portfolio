import { ImageResponse } from "next/og";

/** iOS/iPadOS home-screen and bookmark icon (Safari ignores SVG favicons). */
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
          background: "#14161b",
          color: "#f1f2ef",
          fontSize: 92,
          fontFamily: "Georgia, serif",
          position: "relative",
        }}
      >
        SJ
        <div
          style={{
            position: "absolute",
            right: 34,
            bottom: 40,
            width: 16,
            height: 16,
            borderRadius: 999,
            background: "#2343cf",
          }}
        />
      </div>
    ),
    size,
  );
}
