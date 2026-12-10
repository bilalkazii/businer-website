import { ImageResponse } from "next/og";
import fs from "node:fs";
import path from "node:path";

export const runtime = "nodejs";

export const alt =
  "Businer — Strategic legal counsel for businesses at every stage.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const logoDataUri = `data:image/png;base64,${fs
  .readFileSync(path.join(process.cwd(), "public", "brand", "logo.png"))
  .toString("base64")}`;

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#ffffff",
          padding: "64px 72px",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            backgroundImage:
              "linear-gradient(to right, rgba(10,27,46,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(10,27,46,0.05) 1px, transparent 1px)",
            backgroundSize: "72px 72px",
            opacity: 0.7,
          }}
        />
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center" }}>
            {/* Official Businer artwork, embedded at build time */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={logoDataUri}
              alt="Businer"
              width={205}
              height={58}
              style={{ width: 205, height: 58 }}
            />
          </div>
          <div
            style={{
              fontSize: 20,
              letterSpacing: 3,
              textTransform: "uppercase",
              color: "#58697c",
            }}
          >
            Corporate legal consultants
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 24,
            maxWidth: 920,
          }}
        >
          <div style={{ width: 64, height: 3, background: "#2156e8" }} />
          <div
            style={{
              fontSize: 72,
              lineHeight: 1.04,
              letterSpacing: -2,
              fontWeight: 600,
              color: "#0a1b2e",
            }}
          >
            Strategic legal counsel for businesses at every stage.
          </div>
          <div style={{ fontSize: 26, color: "#58697c" }}>
            Transactions, compliance and corporate advisory with a cross-border
            perspective.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid #e3e8ef",
            paddingTop: 20,
            fontSize: 20,
            color: "#58697c",
          }}
        >
          <div style={{ display: "flex", gap: 28 }}>
            <span>International M&amp;A</span>
            <span>Corporate Retainers</span>
            <span>Other Corporate Services</span>
          </div>
          <div style={{ color: "#2156e8", fontWeight: 600 }}>
            Cross-border perspective
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
