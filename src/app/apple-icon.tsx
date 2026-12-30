import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};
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
          borderRadius: 42,
          background:
            "linear-gradient(135deg, #FF75A0 0%, #E879F9 52%, #8B5CF6 100%)",
        }}
      >
        <div
          style={{
            width: 118,
            height: 82,
            borderRadius: 18,
            background: "#FFFFFF",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 10px 24px rgba(107, 33, 168, 0.25)",
            fontSize: 44,
          }}
        >
          💌
        </div>
      </div>
    ),
    { ...size }
  );
}
