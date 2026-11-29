import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "MIP-21: Large Contract Deployment Opcode";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const ROWS = [
  "CREATE2: 200 gas per byte",
  "CREATEBIG: 80 gas + MON",
  "up to 256 KiB",
];

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "#f8f6f3",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: "18px",
            fontWeight: 500,
            color: "#2a7d6a",
            fontFamily: "monospace",
            letterSpacing: "2px",
            marginBottom: "16px",
          }}
        >
          MIP-21
        </div>
        <div
          style={{
            fontSize: "48px",
            fontWeight: 300,
            color: "#1a1714",
            letterSpacing: "-1px",
            marginBottom: "40px",
          }}
        >
          Large Contract Deployment Opcode
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginBottom: "32px" }}>
          {ROWS.map((row, i) => (
            <div
              key={row}
              style={{
                display: "flex",
                width: "640px",
                padding: "14px 24px",
                borderRadius: "12px",
                fontFamily: "monospace",
                fontSize: "26px",
                border: i === 1 ? "2px solid #2a7d6a" : "2px solid #e2ddd6",
                background: i === 1 ? "#e6f2ee" : "#ffffff",
                color: i === 1 ? "#2a7d6a" : "#6b6259",
              }}
            >
              {row}
            </div>
          ))}
        </div>
        <div
          style={{
            display: "flex",
            fontFamily: "monospace",
            fontSize: "22px",
            color: "#6b6259",
          }}
        >
          0xAE 0x02 CREATEBIG · deposit partly in MON · draft
        </div>
      </div>
    ),
    { ...size }
  );
}
