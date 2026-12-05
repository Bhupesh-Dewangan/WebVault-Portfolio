import { readFileSync } from "node:fs";
import path from "node:path";
import { ImageResponse } from "next/og";

export const alt = "WebVault — Local Website Locker & Privacy Extension";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  const iconBuffer = readFileSync(
    path.join(process.cwd(), "public", "webvault-icon.png")
  );
  const iconSrc = `data:image/png;base64,${iconBuffer.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#0f172a",
          color: "#f8fafc",
          padding: "64px 72px",
          fontFamily: "sans-serif",
          borderTop: "8px solid #0f56f5",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center" }}>
            {/* ImageResponse requires native <img> elements inside Satori markup */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={iconSrc}
              alt="WebVault"
              width={56}
              height={56}
              style={{ borderRadius: "14px", marginRight: "18px" }}
            />
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span
                style={{
                  fontSize: "28px",
                  fontWeight: 700,
                  letterSpacing: "-0.02em",
                }}
              >
                WebVault
              </span>
              <span style={{ fontSize: "16px", color: "#94a3b8" }}>
                Browser Extension · v1.0.4
              </span>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              padding: "8px 18px",
              borderRadius: "999px",
              border: "1px solid #1e293b",
              backgroundColor: "#1e293b",
              color: "#60a5fa",
              fontSize: "16px",
              fontWeight: 600,
            }}
          >
            Local-First Manifest V3
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", maxWidth: "920px" }}>
          <h1
            style={{
              margin: 0,
              fontSize: "58px",
              fontWeight: 800,
              lineHeight: 1.12,
              letterSpacing: "-0.03em",
              color: "#ffffff",
            }}
          >
            Lock individual websites behind a local PIN.
          </h1>
          <p
            style={{
              margin: "24px 0 0",
              fontSize: "24px",
              lineHeight: 1.45,
              color: "#cbd5e1",
            }}
          >
            Protect personal tabs, apply frosted privacy blur, set focus schedules,
            and unlock with Windows Hello—zero cloud sync or tracking.
          </p>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid #1e293b",
            paddingTop: "24px",
            fontSize: "18px",
            color: "#94a3b8",
          }}
        >
          <span>Salted SHA-256 · Flexible Icons · Recovery Key</span>
          <span style={{ color: "#f8fafc", fontWeight: 600 }}>
            webvault-official.vercel.app
          </span>
        </div>
      </div>
    ),
    size
  );
}
