import { ImageResponse } from "next/og";

export const dynamic = "force-static";

/** Social sharing card with the official mark and Bold Engineering Authority promise. */
export function GET() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#0F0F10", color: "#FAFAFA", padding: "72px 80px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <svg width="64" height="64" viewBox="0 0 64 64" fill="#FAFAFA">
            <path d="M12 11H18V29H43V35H18V53H12Z" />
            <path d="M21 4H52V21H30V15H46V10H27V26H21Z" />
            <path d="M21 38H27V54H46V49H30V43H52V60H21Z" />
          </svg>
          <span style={{ fontSize: 40, fontWeight: 600, letterSpacing: 2 }}>ESTINAD</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <span style={{ fontSize: 68, fontWeight: 600, lineHeight: 1.06, letterSpacing: -2, maxWidth: 980 }}>
            Global-standard commerce software, engineered for real-world operations.
          </span>
          <span style={{ fontSize: 30, color: "#A1A1AA" }}>
            Unstoppable offline. Exact to the dinar. Ready for the cloud.
          </span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 24, color: "#A1A1AA" }}>
          <span style={{ width: 12, height: 12, borderRadius: 999, background: "#6B7CE6" }} />
          estinad.com
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
