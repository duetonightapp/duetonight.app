import { ImageResponse } from "next/og";

export const alt = "DueTonight — Never Miss Another Assignment";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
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
          backgroundColor: "#07080d",
          backgroundImage:
            "radial-gradient(ellipse 70% 60% at 50% 35%, rgba(255,180,84,0.18), transparent 70%)",
          color: "#edeff7",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 20,
          }}
        >
          {/* moon-check mark */}
          <svg width="88" height="88" viewBox="0 0 32 32" fill="none">
            <rect width="32" height="32" rx="9" fill="#ffb454" />
            <path
              d="M22.5 18.5A8 8 0 0 1 12.4 8.6a8 8 0 1 0 10.1 9.9Z"
              fill="#1a1204"
            />
            <path
              d="M17 13.5l2.2 2.2 4.3-4.4"
              stroke="#1a1204"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <div style={{ fontSize: 56, fontWeight: 700 }}>DueTonight</div>
        </div>
        <div
          style={{
            marginTop: 44,
            fontSize: 76,
            fontWeight: 800,
            letterSpacing: -2,
            textAlign: "center",
            lineHeight: 1.1,
            maxWidth: 980,
          }}
        >
          Never miss another assignment.
        </div>
        <div
          style={{
            marginTop: 28,
            fontSize: 30,
            color: "#9ba1b4",
            textAlign: "center",
            maxWidth: 860,
          }}
        >
          Assignments, deadlines, notices &amp; resources — one place for your
          whole classroom.
        </div>
        <div
          style={{
            marginTop: 48,
            display: "flex",
            alignItems: "center",
            gap: 12,
            background: "rgba(255,180,84,0.14)",
            border: "1px solid rgba(255,180,84,0.4)",
            borderRadius: 999,
            padding: "14px 32px",
            fontSize: 26,
            color: "#ffb454",
          }}
        >
          ⏳ 11:59 PM is coming — be ready
        </div>
      </div>
    ),
    { ...size }
  );
}
