import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt =
  "Quorel: Stop finding out your agent hallucinated from a support ticket. Join the early-access waitlist.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const c = {
  bg: "#232025",
  surface: "#2d2a2e",
  terminal: "#1c1a1d",
  border: "#3a373c",
  text: "#f8f8f2",
  muted: "#a9a6ac",
  faint: "#7a777d",
  cyan: "#78dce8",
  yellow: "#ffd866",
  green: "#a9dc76",
  pink: "#ff6188",
};

const font = (file: string) => readFile(join(process.cwd(), "assets/fonts", file));

export default async function Image() {
  const [raleway900, raleway800, plex500, plex600] = await Promise.all([
    font("raleway-900.woff"),
    font("raleway-800.woff"),
    font("plex-mono-500.woff"),
    font("plex-mono-600.woff"),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: c.bg,
          backgroundImage:
            "radial-gradient(ellipse 900px 480px at 50% -120px, rgba(120,220,232,0.18), rgba(120,220,232,0) 70%)",
          color: c.text,
          fontFamily: "Plex Mono",
        }}
      >
        {/* Brand row */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <div
              style={{
                width: 56,
                height: 56,
                borderRadius: 28,
                border: `8px solid ${c.cyan}`,
                display: "flex",
              }}
            >
              <svg width="40" height="40" viewBox="0 0 100 100">
                <path
                  d="M 22,52 L 40,68 L 80,26"
                  fill="none"
                  stroke={c.yellow}
                  strokeWidth="14"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <div style={{ fontFamily: "Raleway", fontWeight: 800, fontSize: 38 }}>Quorel</div>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              fontSize: 18,
              fontWeight: 500,
              letterSpacing: "0.03em",
              color: c.cyan,
              background: "rgba(120,220,232,0.08)",
              border: "1px solid rgba(120,220,232,0.3)",
              padding: "10px 20px",
              borderRadius: 999,
            }}
          >
            <div style={{ width: 9, height: 9, borderRadius: 5, background: c.cyan }} />
            EARLY ACCESS · EVAL GATING
          </div>
        </div>

        {/* Headline */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontFamily: "Raleway",
            fontWeight: 900,
            fontSize: 66,
            lineHeight: 1.12,
            letterSpacing: "-0.01em",
          }}
        >
          <div>Stop finding out your agent hallucinated</div>
          <div style={{ color: c.cyan }}>from a support ticket.</div>
        </div>

        {/* Verdict strip */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", gap: 14 }}>
            <Verdict color={c.pink} tint="rgba(255,97,136,0.1)" label="BLOCK" note="hallucination" />
            <Verdict color={c.pink} tint="rgba(255,97,136,0.1)" label="BLOCK" note="PII leak" />
            <Verdict color={c.green} tint="rgba(169,220,118,0.1)" label="PASS" note="grounded" />
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 22,
              fontWeight: 600,
              color: "#1c2b2e",
              background: c.cyan,
              padding: "16px 28px",
              borderRadius: 12,
            }}
          >
            Join the waitlist
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Raleway", data: raleway900, weight: 900, style: "normal" },
        { name: "Raleway", data: raleway800, weight: 800, style: "normal" },
        { name: "Plex Mono", data: plex500, weight: 500, style: "normal" },
        { name: "Plex Mono", data: plex600, weight: 600, style: "normal" },
      ],
    },
  );
}

function Verdict({ color, tint, label, note }: { color: string; tint: string; label: string; note: string }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 10,
        fontSize: 18,
        background: tint,
        border: `1px solid ${color}55`,
        borderRadius: 10,
        padding: "12px 18px",
      }}
    >
      <span style={{ color, fontWeight: 600 }}>{label}</span>
      <span style={{ color: c.muted, fontWeight: 500 }}>{note}</span>
    </div>
  );
}
