import { ImageResponse } from "next/og";

export const alt =
  "Arnav Bhat — Intelligence in Motion | AI & ML Engineering Portfolio";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "64px 72px",
        background:
          "radial-gradient(circle at 78% 42%, rgba(34, 211, 238, 0.16), transparent 46%), radial-gradient(circle at 20% 80%, rgba(99, 102, 241, 0.14), transparent 42%), #05070B",
        color: "#F8FAFC",
        fontFamily: "sans-serif",
        border: "1px solid #263449",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
          <svg width="56" height="56" viewBox="0 0 64 64" fill="none">
            <polygon
              points="16,4 48,4 60,16 60,48 48,60 16,60 4,48 4,16"
              fill="#080D16"
              stroke="#263449"
              strokeWidth="2.5"
            />
            <path
              d="M14 47L26.5 17H31V47"
              stroke="#F8FAFC"
              strokeWidth="3.4"
              strokeLinecap="square"
            />
            <line
              x1="18.5"
              y1="36.5"
              x2="31"
              y2="36.5"
              stroke="#67E8F9"
              strokeWidth="3"
            />
            <path
              d="M35 17H44.5C48.5 17 51 19.5 51 23.2C51 26.8 48.5 29.5 44.5 29.5H35V17Z"
              stroke="#CBD5E1"
              strokeWidth="3.2"
            />
            <path
              d="M35 32.5H45.5C49.6 32.5 52 35.3 52 39.5C52 43.7 49.4 47 45 47H35V32.5Z"
              stroke="#F8FAFC"
              strokeWidth="3.2"
            />
            <rect x="29.5" y="29.5" width="5" height="5" fill="#22D3EE" />
          </svg>
          <span
            style={{
              fontSize: "18px",
              letterSpacing: "0.22em",
              color: "#67E8F9",
              textTransform: "uppercase",
            }}
          >
            INTELLIGENCE IN MOTION
          </span>
        </div>
        <span style={{ fontSize: "16px", color: "#94A3B8" }}>
          TCET · MUMBAI
        </span>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
        <div
          style={{
            fontSize: "74px",
            fontWeight: 700,
            letterSpacing: "-0.035em",
            lineHeight: 1.02,
          }}
        >
          Arnav Bhat
        </div>
        <div
          style={{
            fontSize: "30px",
            color: "#CBD5E1",
            maxWidth: "820px",
            lineHeight: 1.32,
          }}
        >
          AI &amp; ML Engineering Undergraduate · Applied AI, Agentic Systems
          &amp; End-to-End Intelligent Applications
        </div>
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderTop: "1px solid #263449",
          paddingTop: "24px",
          fontSize: "18px",
          color: "#94A3B8",
        }}
      >
        <span>KIP v2.0.0 · Housing Intelligence · DeskPilot</span>
        <span style={{ color: "#67E8F9" }}>github.com/Arnav-Bhat</span>
      </div>
    </div>,
    { ...size },
  );
}
